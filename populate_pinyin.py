#!/usr/bin/env python3
"""
populate_pinyin.py
==================
Reads each article JS file, generates per-character diacritic pinyin
for every article whose `pinyin` field is null, and writes the updated
files to the output directory.

Usage:
    python3 populate_pinyin.py [--input-dir DIR] [--output-dir DIR]

Defaults:
    --input-dir   ./input   (place your .js files here)
    --output-dir  ./output  (populated files written here)

Requirements:
    pip install pypinyin
"""

import re
import os
import sys
import json
import argparse
from pathlib import Path

try:
    from pypinyin import lazy_pinyin, Style
except ImportError:
    print("ERROR: pypinyin not installed. Run: pip install pypinyin")
    sys.exit(1)


# ─── Config ──────────────────────────────────────────────────────────────────

# Only these Unicode blocks are treated as Chinese characters that get pinyin
def is_chinese(ch: str) -> bool:
    cp = ord(ch)
    return (
        0x4E00 <= cp <= 0x9FFF   # CJK Unified Ideographs (main block)
        or 0x3400 <= cp <= 0x4DBF  # CJK Extension A
        or 0x20000 <= cp <= 0x2A6DF  # CJK Extension B
        or 0xF900 <= cp <= 0xFAFF  # CJK Compatibility Ideographs
    )


def get_pinyin_for_content(text: str) -> list:
    """
    Return a flat list of pinyin syllables, one per Chinese character
    in the text (non-Chinese chars are skipped entirely).
    Uses diacritic tone marks (e.g. 'nǐ', 'hǎo').
    """
    chinese_only = "".join(ch for ch in text if is_chinese(ch))
    if not chinese_only:
        return []
    return lazy_pinyin(chinese_only, style=Style.TONE)


# ─── JS parsing ──────────────────────────────────────────────────────────────

# Matches:   pinyin: null
PINYIN_NULL_RE = re.compile(r'(\bpinyin:\s*)null')

# Matches the content field value (single-line, possibly very long)
# Handles both double-quoted and backtick strings
CONTENT_RE = re.compile(
    r'\bcontent:\s*'          # key
    r'(?:"((?:[^"\\]|\\.)*)"|`((?:[^`\\]|\\.)*)`)'  # value: "..." or `...`
)


def process_file(src_path: Path, dst_path: Path) -> tuple[int, int]:
    """
    Process one JS file. Returns (articles_found, articles_populated).
    """
    source = src_path.read_text(encoding="utf-8")
    lines = source.split("\n")

    # We'll work line-by-line so we can precisely target `pinyin: null`
    # and pair each one with the content from its enclosing article block.

    # ── Step 1: parse article blocks to build a map of
    #    article_index → pinyin_array
    # We detect articles by scanning for "content:" lines.
    article_pinyin_map: dict[int, list] = {}  # line_index of `pinyin: null` → pinyin list

    # Find all content lines first
    content_lines: list[tuple[int, str]] = []  # (line_index, raw_text)
    for i, line in enumerate(lines):
        m = CONTENT_RE.search(line)
        if m:
            raw = m.group(1) if m.group(1) is not None else m.group(2)
            # Unescape JS escape sequences
            raw = raw.replace("\\n", "\n").replace("\\t", "\t").replace('\\"', '"').replace("\\'", "'").replace("\\\\", "\\")
            content_lines.append((i, raw))

    # Find all `pinyin: null` lines
    null_lines: list[int] = [i for i, ln in enumerate(lines) if PINYIN_NULL_RE.search(ln)]

    articles_found = len(null_lines)
    articles_populated = 0

    if not null_lines:
        # Nothing to do — copy as-is
        dst_path.parent.mkdir(parents=True, exist_ok=True)
        dst_path.write_text(source, encoding="utf-8")
        return articles_found, articles_populated

    # Pair each `pinyin: null` with its nearest preceding `content:` line
    for null_line_idx in null_lines:
        # Find the content line that came just before this pinyin line
        # (within the same article block, so within ~5 lines typically)
        best_content = None
        for (cl_idx, cl_text) in reversed(content_lines):
            if cl_idx < null_line_idx:
                best_content = cl_text
                break

        if best_content is None:
            print(f"  WARNING: No content found for pinyin: null on line {null_line_idx + 1}")
            continue

        py = get_pinyin_for_content(best_content)
        article_pinyin_map[null_line_idx] = py
        articles_populated += 1

    # ── Step 2: rewrite the file, substituting `pinyin: null`
    new_lines = []
    for i, line in enumerate(lines):
        if i in article_pinyin_map:
            py = article_pinyin_map[i]
            # Build the JSON array string
            py_json = json.dumps(py, ensure_ascii=False)
            # Preserve leading whitespace
            leading = len(line) - len(line.lstrip())
            indent = line[:leading]
            new_line = PINYIN_NULL_RE.sub(
                lambda m: m.group(1) + py_json,
                line
            )
            new_lines.append(new_line)
        else:
            new_lines.append(line)

    dst_path.parent.mkdir(parents=True, exist_ok=True)
    dst_path.write_text("\n".join(new_lines), encoding="utf-8")
    return articles_found, articles_populated


# ─── Main ─────────────────────────────────────────────────────────────────────

def main():
    parser = argparse.ArgumentParser(description="Populate pinyin fields in article JS files.")
    parser.add_argument("--input-dir",  default="./input",  help="Directory containing source .js files")
    parser.add_argument("--output-dir", default="./output", help="Directory to write populated .js files")
    args = parser.parse_args()

    input_dir  = Path(args.input_dir)
    output_dir = Path(args.output_dir)

    if not input_dir.exists():
        print(f"ERROR: Input directory '{input_dir}' does not exist.")
        sys.exit(1)

    js_files = sorted(input_dir.glob("*.js"))
    if not js_files:
        print(f"No .js files found in '{input_dir}'.")
        sys.exit(0)

    output_dir.mkdir(parents=True, exist_ok=True)
    print(f"Input:  {input_dir.resolve()}")
    print(f"Output: {output_dir.resolve()}")
    print(f"Files:  {len(js_files)}\n")

    total_found = 0
    total_populated = 0

    for src in js_files:
        dst = output_dir / src.name
        print(f"  Processing {src.name} ...", end=" ", flush=True)
        found, populated = process_file(src, dst)
        total_found     += found
        total_populated += populated
        print(f"{populated}/{found} articles populated  →  {dst.name}")

    print(f"\nDone. {total_populated}/{total_found} articles had pinyin populated across {len(js_files)} files.")
    if total_populated < total_found:
        print(f"  ({total_found - total_populated} articles had no `pinyin: null` to replace — likely already populated.)")


if __name__ == "__main__":
    main()
