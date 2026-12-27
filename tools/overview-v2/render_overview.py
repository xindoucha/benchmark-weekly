#!/usr/bin/env python3
"""Benchmark 精选周刊 V2.0.1: render PNG and Markdown from the same verified data."""
import argparse
import datetime as dt
import hashlib
import json
import math
import re
from pathlib import Path
from urllib.parse import urlparse

from PIL import Image, ImageDraw, ImageFont

VERSION = "2.0.1"
W, M = 1600, 44
PADDING_X, PADDING_Y = 12, 16
COL_RATIOS = (5, 23, 12, 38, 9, 13)
COLS = [M] + [M + round((W - 2 * M) * sum(COL_RATIOS[:i]) / 100) for i in range(1, 7)]
HEADERS = ("排名", "Benchmark / Dataset", "方向", "简要介绍", "发布时间", "发布机构")
BG, INK, GREEN, MID, MUTED = "#FCFDFC", "#193B2E", "#24674B", "#307351", "#557164"
HEAD_BG, TOP_BG, STRIPE, RULE = "#DCEFE4", "#ECF7F0", "#F6FAF7", "#CADDD1"
INTRO_CN = "每周精选新发布的 benchmark 和数据集"
INTRO_EN = "Weekly picks of newly released benchmarks and datasets"
TREND_TITLE, WATERMARK = "本周 Benchmark 变化趋势", "来源：心豆茶"
FORBIDDEN = ("详见文字版", "详细内容见文字版", "详情见文字版")
FONT_DIR = Path("/usr/share/fonts/opentype/noto")
PUNCT_CLOSE = "，。；：！？、）】》」』％…,.!?;:%)]}"
PUNCT_OPEN = "（【《「『([{"
# Numbers with their classifier are inseparable; Latin words may wrap at actual hyphens.
TOKEN = re.compile(r"\d[\d,]*(?:\.\d+)?(?:\s*(?:%|％|\+|万|亿|个|项|条|类|组|次|套|种|份|段|张|小时|分钟|秒|回合|场景|任务|样本))?|[A-Za-z0-9_]+(?:[.'’][A-Za-z0-9_]+)*(?:[-‐‑–—])?|\s+|.", re.UNICODE)


def assert_valid(data):
    week = data.get("week", "")
    if not isinstance(week, str) or not re.fullmatch(r"\d{4}-W\d{2}", week):
        raise ValueError("week must be YYYY-WXX")
    dt.date.fromisocalendar(int(week[:4]), int(week[-2:]), 1)
    rows = data.get("items", [])
    if len(rows) != 9 or [r.get("rank") for r in rows] != list(range(1, 10)):
        raise ValueError("Exactly nine verified rows in rank order are required; never fabricate a missing entry.")
    if len({r.get("name", "").casefold() for r in rows}) != 9:
        raise ValueError("Duplicate project names")
    def required(obj, keys):
        for key in keys:
            value = obj.get(key)
            if not isinstance(value, str) or not value.strip() or "\n" in value or "\r" in value:
                raise ValueError(f"Missing/invalid one-line field {key}: {obj}")
            if any(phrase in value for phrase in FORBIDDEN):
                raise ValueError(f"Forbidden footer/cross-reference: {value}")
    def valid_url(url):
        p = urlparse(url)
        if p.scheme not in ("https", "http") or not p.netloc or any(c.isspace() for c in url):
            raise ValueError(f"Invalid full URL: {url}")
    for row in rows:
        required(row, ("name", "author", "url", "direction", "summary", "date", "release_type", "org", "attention"))
        if row.get("metric"):
            required(row, ("metric",))
        dt.date.fromisoformat(row["date"])
        valid_url(row["url"])
        links = row.get("links", [])
        for link in links:
            required(link, ("label", "url"))
            valid_url(link["url"])
        if links and row["url"] not in {link["url"] for link in links}:
            raise ValueError("Primary image URL must also appear in the text overview links")
    trends = data.get("trends", [])
    if not 3 <= len(trends) <= 5:
        raise ValueError("Require 3–5 actual cross-benchmark trends")
    for trend in trends:
        required(trend, ("keyword", "view"))
    if len({t["keyword"] for t in trends}) != len(trends):
        raise ValueError("Duplicate trend keywords")


def fonts(regular, bold, index):
    def f(size, heavy=False):
        return ImageFont.truetype(str(bold if heavy else regular), size, index=index)
    return {"title": f(60, True), "section": f(36, True), "intro": f(26), "english": f(22),
            "header": f(23, True), "rank": f(32, True), "name": f(28, True), "meta": f(18),
            "body": f(24), "metric": f(24, True), "date": f(20), "status": f(18),
            "org": f(23), "trendnum": f(30, True), "trendkey": f(27, True), "trendbody": f(26),
            "watermark": f(20)}


def width(text, font):
    bounds = font.getbbox(text, anchor="lt")
    return max(font.getlength(text), bounds[2]) - min(bounds[0], 0)


def tokens(text):
    raw = TOKEN.findall(text)
    out = []
    for token in raw:
        if out and token[0] in PUNCT_CLOSE:
            out[-1] += token
        elif out and out[-1][-1] in PUNCT_OPEN:
            out[-1] += token
        else:
            out.append(token)
    # A real single-letter English word belongs with its adjoining word, not on a line alone.
    i = 0
    while i + 2 < len(out):
        if re.fullmatch(r"[A-Za-z]", out[i]) and out[i + 1].isspace():
            out[i:i + 3] = ["".join(out[i:i + 3])]
        else:
            i += 1
    return out


def wrap(text, font, limit, url=False):
    if width(text, font) <= limit:
        return [text]
    if url:
        # Preserve every byte of the original URL; prefer slashes and URL delimiters.
        result, remaining = [], text
        while width(remaining, font) > limit:
            n = 1
            while n < len(remaining) and width(remaining[:n + 1], font) <= limit:
                n += 1
            choices = [j + 1 for j, c in enumerate(remaining[:n]) if c in "/-_.?&=#"]
            cut = max((j for j in choices if j >= max(2, n // 2)), default=n)
            if len(remaining) - cut == 1:
                cut -= 1
            if cut < 2:
                raise ValueError(f"URL cannot fit: {text}")
            result.append(remaining[:cut])
            remaining = remaining[cut:]
        result.append(remaining)
        assert "".join(result) == text
        return result
    result, line = [], ""
    for token in tokens(text):
        if width((line + token).rstrip(), font) <= limit:
            line += token if line or not token.isspace() else ""
            continue
        if line.strip():
            result.append(line.rstrip())
        line = token.lstrip()
        if width(line, font) > limit:
            raise ValueError(f"Unbreakable token too wide ({line!r}); use an accurate semantic break, not smaller type or truncation.")
    if line.strip():
        result.append(line.rstrip())
    # Avoid a lonely final Chinese character plus punctuation if a prior token can move.
    if len(result) >= 2 and re.fullmatch(r"[\u3400-\u9fff][，。；：！？、）】》」』]*", result[-1]):
        previous = tokens(result[-2])
        if len(previous) > 1:
            tail = previous.pop()
            while previous and previous[-1].isspace():
                tail = previous.pop() + tail
            combined = (tail + result[-1]).lstrip()
            prior_line = "".join(previous).rstrip()
            if prior_line and width(combined, font) <= limit:
                result[-2:] = [prior_line, combined]
    if any(re.fullmatch(r"[A-Za-z]", part) for part in result):
        raise ValueError(f"Isolated single letter: {text}")
    return result


def wrap_direction(text, font, limit):
    if width(text, font) <= limit or " / " not in text:
        return wrap(text, font, limit)
    result, pending = [], ""
    for i, part in enumerate(text.split(" / ")):
        if i:
            if width(result[-1] + " /", font) <= limit:
                result[-1] += " /"
            else:
                pending = "/ "
        result.extend(wrap(pending + part, font, limit))
        pending = ""
    return result


class Layout:
    def __init__(self, f):
        self.f, self.ops, self.rows = f, [], []

    def rect(self, box, fill):
        self.ops.append(("rect", box, fill))

    def rule(self, y):
        self.ops.append(("line", (M, y, W - M, y), RULE))

    def block(self, text, x, y, limit, role, color, *, url=False, center=False, direction=False):
        font = self.f[role]
        lines = wrap_direction(text, font, limit) if direction else wrap(text, font, limit, url)
        for line in lines:
            if width(line, font) > limit + .1:
                raise ValueError(f"Text overflow: {line}")
            bounds = font.getbbox(line, anchor="lt")
            xx = (round(x + (limit - width(line, font)) / 2) if center else x) - min(bounds[0], 0)
            if xx + bounds[0] < x or xx + bounds[2] > x + limit + 1:
                raise ValueError(f"Text escaped column: {line}")
            self.ops.append(("text", (xx, y), line, role, color, (xx + bounds[0], y + bounds[1], xx + bounds[2], y + bounds[3])))
            y += max(round(font.size * 1.4), bounds[3] + 5)
        return y

    def cell(self, col, y, parts):
        x = COLS[col] + (8 if col == 0 else PADDING_X)
        limit = COLS[col + 1] - x - (8 if col == 0 else PADDING_X)
        for i, (text, role, color, is_url) in enumerate(parts):
            if i:
                y += 4
            y = self.block(text, x, y, limit, role, color, url=is_url, center=col == 0, direction=col == 2 and role == "body")
        return y

    def layout(self, data):
        y = 36
        y = self.block(f"Benchmark 精选周刊 · {data['week']}", M, y, W - 2*M, "title", INK) + 7
        y = self.block("本周 Benchmark Top 9", M, y, W - 2*M, "section", GREEN) + 3
        y = self.block(INTRO_CN, M, y, W - 2*M, "intro", MUTED)
        y = self.block(INTRO_EN, M, y, W - 2*M, "english", MUTED) + 18
        start = y
        self.rect((M, y, W-M, y+52), HEAD_BG)
        for col, header in enumerate(HEADERS):
            self.cell(col, y+13, [(header, "header", INK, False)])
        y += 52
        for row in data["items"]:
            index = len(self.ops)
            top = y + PADDING_Y
            parts = [
                [(str(row["rank"]), "rank", GREEN, False)],
                [(row["name"], "name", INK, False), ("作者：" + row["author"], "meta", MUTED, False), (row["url"], "meta", GREEN, True)],
                [(row["direction"], "body", INK, False)],
                ([(row["metric"], "metric", GREEN, False)] if row.get("metric") else []) + [(row["summary"], "body" if row.get("metric") else "metric", INK, False)],
                [(row["date"], "date", INK, False), (row["release_type"], "status", MUTED, False)],
                [(row["org"], "org", INK, False)],
            ]
            end = max(self.cell(col, top, part) for col, part in enumerate(parts))
            height = max(124, end + PADDING_Y - y)
            self.ops.insert(index, ("rect", (M, y, W-M, y+height), TOP_BG if row["rank"] <= 3 else ("#FFFFFF" if row["rank"] % 2 == 0 else STRIPE)))
            self.rule(y)
            cells = [op[-1] for op in self.ops[index+1:] if op[0] == "text"]
            if any(b[1] < y or b[3] > y+height for b in cells):
                raise ValueError(f"Row {row['rank']} has overflow")
            self.rows.append({"rank": row["rank"], "top": y, "height": height, "text_boxes": cells})
            y += height
        self.rule(y)
        # Light horizontal rules only: no heavy Excel-style vertical grid.
        table_end = y
        y += 28
        y = self.block(TREND_TITLE, M, y, W-2*M, "section", GREEN) + 10
        # Inline trends: align the numbers, then use the actual keyword width.
        # No fixed-width keyword column or unnecessary wrap. If a viewpoint
        # exceeds the available line width, its remaining text wraps normally.
        num_width = math.ceil(max(width(f"{i:02d}", self.f["trendnum"])
                                  for i in range(1, len(data["trends"]) + 1)))
        key_x = M + num_width + 12
        trend_line_counts = []
        for index, trend in enumerate(data["trends"], 1):
            keyword = trend["keyword"] + "："
            key_width = math.ceil(width(keyword, self.f["trendkey"]))
            view_x = key_x + key_width + 8
            view_limit = W - M - view_x
            if view_limit < 200:
                raise ValueError(f"Trend keyword too long for inline layout: {keyword!r}; use a concise, accurate keyword.")
            trend_line_counts.append(len(wrap(trend["view"], self.f["trendbody"], view_limit)))
            num_end = self.block(f"{index:02d}", M, y, num_width, "trendnum", MID)
            key_end = self.block(keyword, key_x, y+2, key_width, "trendkey", INK)
            view_end = self.block(trend["view"], view_x, y+2, view_limit, "trendbody", INK)
            y = max(num_end, key_end, view_end) + 10
        y += 3
        y = max(y, W - 50)  # portrait invariant; move no content if natural height is already taller.
        watermark_x = W - M - round(width(WATERMARK, self.f["watermark"]))
        y = self.block(WATERMARK, watermark_x, y, W-M-watermark_x+1, "watermark", MUTED) + 30
        height = y
        if height <= W:
            raise ValueError("Portrait invariant failed")
        boxes = [op[-1] for op in self.ops if op[0] == "text"]
        for i, a in enumerate(boxes):
            if not (0 <= a[0] <= a[2] <= W and 0 <= a[1] <= a[3] <= height):
                raise ValueError(f"Out-of-canvas text {a}")
            for b in boxes[i+1:]:
                if min(a[2], b[2]) > max(a[0], b[0]) and min(a[3], b[3]) > max(a[1], b[1]):
                    raise ValueError(f"Overlapping text: {a}, {b}")
        return height, {"template_version": VERSION, "width": W, "height": height, "table_top": start,
                        "table_bottom": table_end, "row_count": len(self.rows), "trend_count": len(data["trends"]),
                        "trend_layout": "inline", "trend_line_counts": trend_line_counts,
                        "row_heights": [r["height"] for r in self.rows], "text_boxes": len(boxes),
                        "bounds_and_overlap_check": "PASS", "manual_visual_check_required": True}

    def image(self, height):
        image = Image.new("RGB", (W, height), BG)
        draw = ImageDraw.Draw(image)
        for op in self.ops:
            if op[0] == "rect":
                draw.rectangle(op[1], fill=op[2])
            elif op[0] == "line":
                draw.line(op[1], fill=op[2], width=1)
            else:
                _, xy, text, role, color, _ = op
                draw.text(xy, text, font=self.f[role], fill=color, anchor="lt")
        return image


def markdown(data):
    def md(s):
        return s.replace("|", "\\|")
    result = [f"# Benchmark 精选周刊 · {data['week']}", "", INTRO_CN, "", INTRO_EN, "", "## 本周 Benchmark Top 9", "",
              "| 排名 | Benchmark/Dataset | 方向 | 简要介绍 | 发布时间 | 发布机构 | 超链接 | 关注度 |",
              "|---:|---|---|---|---|---|---|---|"]
    for row in data["items"]:
        intro = (f"**{md(row['metric'])}**；" if row.get("metric") else "") + md(row["summary"])
        links = row.get("links") or [{"label": "原文", "url": row["url"]}]
        result.append("| " + " | ".join([str(row["rank"]), md(row["name"]), md(row["direction"]), intro,
                      md(row["date"] + "（" + row["release_type"] + "）"), md(row["org"]),
                      " · ".join(f"[{md(link['label'])}]({link['url']})" for link in links), md(row["attention"])]) + " |")
    result += ["", "## 作者核对清单（从同一数据生成，详细正文保留第一作者）", ""]
    result += [f"- {r['rank']}. {r['name']} — {r['author']} — {r['url']}" for r in data["items"]]
    result += ["", "## " + TREND_TITLE, ""]
    result += [f"{i}. **{t['keyword']}**：{t['view']}" for i, t in enumerate(data["trends"], 1)]
    return "\n".join(result) + "\n"


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("data", type=Path)
    p.add_argument("--output", type=Path, required=True, help="output PNG")
    p.add_argument("--regular", type=Path, default=FONT_DIR / "NotoSansCJK-Regular.ttc")
    p.add_argument("--bold", type=Path, default=FONT_DIR / "NotoSansCJK-Bold.ttc")
    p.add_argument("--font-index", type=int, default=2, help="SC face in NotoSansCJK TTC; use 0 for a standalone SC font")
    args = p.parse_args()
    raw = args.data.read_bytes()
    data = json.loads(raw)
    assert_valid(data)
    layout = Layout(fonts(args.regular, args.bold, args.font_index))
    height, audit = layout.layout(data)
    args.output.parent.mkdir(parents=True, exist_ok=True)
    layout.image(height).save(args.output, optimize=True)
    args.output.with_suffix(".md").write_text(markdown(data), encoding="utf-8")
    audit["data_sha256"] = hashlib.sha256(raw).hexdigest()
    audit["png_sha256"] = hashlib.sha256(args.output.read_bytes()).hexdigest()
    args.output.with_suffix(".qa.json").write_text(json.dumps(audit, ensure_ascii=False, indent=2)+"\n", encoding="utf-8")
    print(json.dumps(audit, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
