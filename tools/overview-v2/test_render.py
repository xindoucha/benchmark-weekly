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
