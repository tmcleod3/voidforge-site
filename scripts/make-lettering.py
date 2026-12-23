#!/usr/bin/env python3
"""Draws the arched, three-dimensional titles in public/images/comic/ from the Bangers font.

Run by hand after adding a title:
  python3 -m venv /tmp/lettering && /tmp/lettering/bin/pip install fonttools brotli shapely
  /tmp/lettering/bin/python scripts/make-lettering.py [name ...]
Then put the printed size in LETTERING in src/components/comic.tsx.
"""
import sys
from math import inf
from pathlib import Path

from fontTools.pens.recordingPen import DecomposingRecordingPen
from fontTools.ttLib import TTFont
from shapely.geometry import Polygon
from shapely.ops import unary_union

ROOT = Path(__file__).resolve().parent.parent
FONT = TTFont(ROOT / "src/fonts/bangers-400.woff2")
FIRE = [(0, "#ff6b35"), (0.42, "#ffd700"), (0.62, "#ffd700"), (1, "#00d4ff")]
SUN = [(0, "#fff3b0"), (0.35, "#ffd700"), (1, "#ff6b35")]
ICE = [(0, "#ffffff"), (0.4, "#8cecff"), (1, "#00d4ff")]
LIME = [(0, "#f4ffc2"), (0.4, "#b9ff5c"), (1, "#39d32a")]
ROSE = [(0, "#ffe3f1"), (0.45, "#ff9ccb"), (1, "#ff2d55")]
RED, VIOLET, NAVY = ("#e6203f", "#7a0a22"), ("#7b2ff7", "#2a0c66"), ("#1c4fd6", "#0a1c5c")

bump = lambda u: 1 - abs(2 * u - 1) ** 1.6
# The top and bottom edge of the word at u, from 0 on the left to 1 on the right.
ARCH_UNDER = lambda u: (0.06 * bump(u), 1 - 0.34 * (1 - abs(2 * u - 1) ** 1.7))
ARCH_OVER = lambda u: (0.36 * (1 - bump(u)), 1 - 0.02 * bump(u))
RISE = lambda u: (0.3 * (1 - u), 1 - 0.12 * u)

# name: text, width (0 for the font's own), shape, colours, sideways gradient, side and shade
TITLES = {
    "voidforge": ("VOIDFORGE", 1000, ARCH_UNDER, FIRE, True, RED),
    "the-crew": ("THE CREW", 1000, ARCH_OVER, SUN, False, VIOLET),
    "title-lessons": ("THE LESSONS", 0, ARCH_OVER, SUN, False, RED),
    "title-how": ("HOW IT WORKS", 0, ARCH_OVER, ICE, False, NAVY),
    "title-install": ("INSTALL", 0, RISE, LIME, False, VIOLET),
    "title-upgrade": ("UPGRADE", 0, RISE, SUN, False, NAVY),
    "title-changelog": ("CHANGELOG", 0, ARCH_UNDER, ROSE, False, VIOLET),
    "title-lost": ("LOST IN SPACE!", 0, ARCH_OVER, ICE, False, VIOLET),
}


def contours(text, track=20):
    """Each letter as a list of closed outlines, with the curves cut into short lines."""
    glyphs, cmap, x, letters = FONT.getGlyphSet(), FONT.getBestCmap(), 0, []
    for ch in text:
        pen, done, cur = DecomposingRecordingPen(glyphs), [], []
        glyphs[cmap[ord(ch)]].draw(pen)
        for op, a in pen.value:
            if op == "moveTo":
                cur = [a[0]]
            elif op == "lineTo":
                p = cur[-1]
                cur += [tuple(p[j] + (a[0][j] - p[j]) * i / 6 for j in (0, 1)) for i in range(1, 7)]
            elif op == "qCurveTo":
                start, pts = cur[-1], list(a)
                for i in range(len(pts) - 1):
                    c = pts[i]
                    end = pts[i + 1] if i == len(pts) - 2 else tuple((c[j] + pts[i + 1][j]) / 2 for j in (0, 1))
                    for t in (k / 6 for k in range(1, 7)):
                        cur.append(tuple((1 - t) ** 2 * start[j] + 2 * (1 - t) * t * c[j] + t * t * end[j] for j in (0, 1)))
                    start = end
            elif op in ("closePath", "endPath") and len(cur) > 2:
                done.append([(px + x, py) for px, py in cur])
        letters.append(done)
        x += glyphs[cmap[ord(ch)]].width + track
    return letters


def shape(outlines):
    parts = sorted((Polygon(c).buffer(0) for c in outlines), key=lambda p: -p.area)
    whole = Polygon()
    for p in parts:
        whole = whole.difference(p) if whole.contains(p.representative_point()) else whole.union(p)
    return whole


def path(geometry):
    d = ""
    for p in getattr(geometry.simplify(0.35), "geoms", [geometry.simplify(0.35)]):
        if p.area >= 2:
            for ring in (p.exterior, *p.interiors):
                d += "M" + "L".join(f"{round(x, 1):g} {round(y, 1):g}" for x, y in list(ring.coords)[:-1]) + "Z"
    return d


def draw(name, text, width, edges, stops, sideways, inks, height=300, depth=0.13):
    letters = contours(text)
    x0 = y0 = inf
    x1 = y1 = -inf
    for x, y in (p for g in letters for c in g for p in c):
        x0, x1, y0, y1 = min(x0, x), max(x1, x), min(y0, y), max(y1, y)
    width = width or round((x1 - x0) / (y1 - y0) * height)

    def warp(p):
        u, v = (p[0] - x0) / (x1 - x0), 1 - (p[1] - y0) / (y1 - y0)
        top, bottom = edges(u)
        return u * width, height * (top + (bottom - top) * v)

    def back(p):
        return p[0] + (width / 2 - p[0]) * depth, p[1] + (height * 2.4 - p[1]) * depth

    faces, light, dark = [shape([[warp(p) for p in c] for c in g]) for g in letters], [], []
    for face in faces:
        for part in getattr(face, "geoms", [face]):
            if part.is_empty:
                continue
            for ring in (part.exterior, *part.interiors):
                pts = list(ring.coords)
                for a, b in zip(pts, pts[1:]):
                    side = Polygon([a, b, back(b), back(a)])
                    if side.is_valid and side.area >= 0.05:
                        (dark if abs(b[0] - a[0]) > abs(b[1] - a[1]) * 0.9 else light).append(side.buffer(0.25))
    front, shade = unary_union(faces), unary_union(dark)
    solid = unary_union([front, shade, *light])
    l, t, r, b = solid.bounds
    box = round(l - 9), round(t - 9), round(r - l + 18), round(b - t + 18)
    gradient = "".join(f'<stop offset="{o}" stop-color="{c}"/>' for o, c in stops)
    x2, y2 = (1, 0.25) if sideways else (0, 1)
    (ROOT / f"public/images/comic/{name}.svg").write_text(
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{box[0]} {box[1]} {box[2]} {box[3]}"><defs>'
        f'<linearGradient id="g" x1="0" y1="0" x2="{x2}" y2="{y2}">{gradient}</linearGradient>'
        '<linearGradient id="k" x1="0" y1="0" x2="0" y2="1"><stop offset=".35" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff"/></linearGradient>'
        '<pattern id="d" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(20)"><circle cx="4.5" cy="4.5" r="2.6" fill="#ff2d55" fill-opacity=".8"/></pattern>'
        f'<mask id="m"><rect x="-20" y="-20" width="{width + 40}" height="{height + 40}" fill="url(#k)"/></mask></defs>'
        f'<path d="{path(solid)}" fill="{inks[0]}" stroke="#000" stroke-width="13" stroke-linejoin="round"/><path d="{path(shade)}" fill="{inks[1]}"/>'
        f'<path d="{path(front)}" fill="url(#g)" stroke="#000" stroke-width="5" stroke-linejoin="round"/><path d="{path(front)}" fill="url(#d)" mask="url(#m)"/></svg>'
    )
    print(f'"{name}": [{box[2]}, {box[3]}]')


for name, spec in TITLES.items():
    if len(sys.argv) == 1 or name in sys.argv[1:]:
        draw(name, *spec)
