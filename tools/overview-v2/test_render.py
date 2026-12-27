"""Regression checks: run `python tools/overview-v2/test_render.py`."""
import copy
import json
from pathlib import Path
import unittest

import render_overview as r


class RenderTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.data = json.loads(Path(__file__).with_name("example-w51.json").read_text())
        cls.fonts = r.fonts(r.FONT_DIR / "NotoSansCJK-Regular.ttc", r.FONT_DIR / "NotoSansCJK-Bold.ttc", 2)

    def test_reference(self):
        r.assert_valid(self.data)
        layout = r.Layout(self.fonts)
        height, audit = layout.layout(self.data)
        self.assertGreater(height, r.W)
        self.assertEqual(audit["row_count"], 9)
        self.assertEqual(audit["trend_count"], 5)
        self.assertEqual(layout.image(height).size, (r.W, height))
        for row in self.data["items"]:
            for key in ("name", "author", "url", "metric", "summary", "org", "date"):
                self.assertIn(row[key], r.markdown(self.data))

    def test_long_url_and_no_metric(self):
        data = copy.deepcopy(self.data)
        row = data["items"][0]
        url = "https://example.org/very-long-segment-that-must-be-kept-entirely/benchmark-dataset-version-v2?sample=123456789abcdefghijklmnopqrstuvwxyz"
        row["url"], row["links"], row["metric"] = url, [{"label": "原文", "url": url}], ""
        r.assert_valid(data)
        layout = r.Layout(self.fonts)
        _, audit = layout.layout(data)
        lines = r.wrap(url, self.fonts["meta"], 320, url=True)
        self.assertGreater(len(lines), 1)
        self.assertEqual("".join(lines), url)
        self.assertEqual(audit["row_count"], 9)

    def test_inline_trends(self):
        data = copy.deepcopy(self.data)
        data["trends"] = [
            {"keyword": "完整交付", "view": "从局部单元测试转向真实工作流；可运行的软件、可用的职业文件和可编辑的 3D 资产需要同时满足多个验收条件。"},
            {"keyword": "物理与机制真值", "view": "规则合规、预测正确并不等于可靠；版图应通过物理压力测试，科研发现应有独立分析与机制证据。"},
            {"keyword": "规模分母与可复现", "view": "区分完整资产、派生任务、正式评分子集和开源资源；公开样例或论文声明不代表全量评测已可执行。"},
        ]
        layout = r.Layout(self.fonts)
        height, audit = layout.layout(data)
        self.assertEqual(audit["trend_layout"], "inline")
        self.assertEqual(audit["trend_line_counts"], [1, 1, 1])
        for i, trend in enumerate(data["trends"], 1):
            number = next(op for op in layout.ops if op[0] == "text" and op[3] == "trendnum" and op[2] == f"{i:02d}")
            keyword = next(op for op in layout.ops if op[0] == "text" and op[3] == "trendkey" and op[2] == trend["keyword"] + "：")
            body = next(op for op in layout.ops if op[0] == "text" and op[3] == "trendbody" and op[2] == trend["view"])
            self.assertEqual(keyword[1][1], number[1][1] + 2)
            self.assertEqual(body[1][1], keyword[1][1])
            self.assertLessEqual(8, body[1][0] - keyword[-1][2])
            self.assertLessEqual(body[1][0] - keyword[-1][2], 12)

    def test_inline_trend_long_view_wraps_without_loss(self):
        data = copy.deepcopy(self.data)
        view = "对照真实环境中的可执行性和完整交付结果，辨别局部成功与完整任务成功的差距。" * 4
        data["trends"][0]["view"] = view
        layout = r.Layout(self.fonts)
        _, audit = layout.layout(data)
        self.assertGreater(audit["trend_line_counts"][0], 1)
        body = [op for op in layout.ops if op[0] == "text" and op[3] == "trendbody"][:audit["trend_line_counts"][0]]
        self.assertEqual("".join(op[2] for op in body), view)
        self.assertEqual(len({op[1][0] for op in body}), 1)

    def test_reject_missing_duplicate_and_wrong_week(self):
        for change in ("missing", "duplicate", "bad_week", "bad_trend"):
            data = copy.deepcopy(self.data)
            if change == "missing":
                data["items"].pop()
            elif change == "duplicate":
                data["items"][1]["name"] = data["items"][0]["name"]
            elif change == "bad_week":
                data["week"] = "2026-W99"
            else:
                data["trends"] = []
            with self.assertRaises(ValueError):
                r.assert_valid(data)


if __name__ == "__main__":
    unittest.main()
