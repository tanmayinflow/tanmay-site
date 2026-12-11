#!/usr/bin/env python3
"""Build the five web typography faces (Alegreya, Alegreya Sans) for public/fonts.

Usage:
    python3 scripts/build-fonts.py SOURCE_DIR [OUT_DIR]

SOURCE_DIR holds the upstream files from github.com/google/fonts
(ofl/alegreya and ofl/alegreyasans), unmodified:
    Alegreya[wght].ttf, Alegreya-Italic[wght].ttf,
    AlegreyaSans-Regular.ttf, AlegreyaSans-Medium.ttf, AlegreyaSans-Bold.ttf
OUT_DIR defaults to public/fonts next to this script.

Needs fontTools and brotli (pip install fonttools brotli).

One deliberate difference from upstream: the digits 0 to 9 map to the
lining numerals. Upstream defaults to old-style numerals and offers the
lining set through the "lnum" feature. The site was drawn with lining
numerals, and the CSS font shorthand resets font-feature-settings, so the
default lives in the file. font-variant-numeric still switches to
old-style or tabular numerals.

The nine Brand V2 files already in public/fonts are not rebuilt here.
Tests guard them byte for byte.
"""
import hashlib
import sys
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

# Same coverage as the nine Brand V2 files: Latin-1, Latin Extended-A and
# the punctuation the brand sets. Keep in step with tanmay-fonts.css.
UNICODE_RANGE = (
    "U+0000-00FF,U+0100-017F,U+0192,U+02C6,U+02DA,U+02DC,U+2010-2015,"
    "U+2018-201E,U+2020-2022,U+2026,U+2030,U+2039-203A,U+2044,U+20AC,"
    "U+2122,U+2190-2193,U+2212,U+2215,U+00A0,U+00B7,U+FEFF,U+FFFD"
)
# Kerning, standard ligatures, localized forms and the four numeral sets.
FEATURES = ["kern", "liga", "locl", "ccmp", "lnum", "onum", "pnum", "tnum"]
# Copyright, names, version, designer, vendor and licence stay in the file.
NAME_IDS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14, 16, 17]

FACES = [
    # output file, source file, variable axis location or None for a static source
    ("alegreya-400-normal.woff2", "Alegreya[wght].ttf", {"wght": 400}),
    ("alegreya-400-italic.woff2", "Alegreya-Italic[wght].ttf", {"wght": 400}),
    ("alegreya-sans-400-normal.woff2", "AlegreyaSans-Regular.ttf", None),
    ("alegreya-sans-500-normal.woff2", "AlegreyaSans-Medium.ttf", None),
    ("alegreya-sans-700-normal.woff2", "AlegreyaSans-Bold.ttf", None),
]


def codepoints(unicode_range):
    values = []
    for part in unicode_range.split(","):
        first, _, last = part.strip()[2:].partition("-")
        values.extend(range(int(first, 16), int(last or first, 16) + 1))
    return values


def single_substitutions(font, feature):
    table = font["GSUB"].table
    lookups = {i for record in table.FeatureList.FeatureRecord if record.FeatureTag == feature
               for i in record.Feature.LookupListIndex}
    mapping = {}
    for index in sorted(lookups):
        for subtable in table.LookupList.Lookup[index].SubTable:
            if subtable.LookupType == 7:
                subtable = subtable.ExtSubTable
            if subtable.LookupType == 1:
                mapping.update(subtable.mapping)
    return mapping


def default_to_lining_numerals(font):
    lining = single_substitutions(font, "lnum")
    targets = set(lining.values())
    for table in font["cmap"].tables:
        for codepoint in range(0x30, 0x3A):
            glyph = table.cmap.get(codepoint)
            if glyph is None or glyph in targets:
                continue  # cmap subtables can share one mapping
            if glyph not in lining:
                raise SystemExit(f"No lining form for {glyph}")
            table.cmap[codepoint] = lining[glyph]


def build(source, location, target):
    font = TTFont(source, recalcTimestamp=False)
    if location:
        font = instancer.instantiateVariableFont(font, location)
    default_to_lining_numerals(font)
    options = subset.Options()
    options.layout_features = FEATURES
    options.name_IDs = NAME_IDS
    options.notdef_outline = True
    options.recalc_timestamp = False
    options.flavor = "woff2"
    subsetter = subset.Subsetter(options)
    subsetter.populate(unicodes=codepoints(UNICODE_RANGE))
    subsetter.subset(font)
    font.flavor = "woff2"
    font.save(target)


def main(argv):
    if len(argv) < 2:
        sys.exit(__doc__)
    source_dir = Path(argv[1])
    out_dir = Path(argv[2]) if len(argv) > 2 else Path(__file__).resolve().parent.parent / "public" / "fonts"
    for name, source, location in FACES:
        target = out_dir / name
        build(source_dir / source, location, target)
        data = target.read_bytes()
        print(f"{name}  {len(data)} bytes  sha256 {hashlib.sha256(data).hexdigest()}")


if __name__ == "__main__":
    main(sys.argv)
