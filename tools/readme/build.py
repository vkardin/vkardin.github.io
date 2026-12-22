#!/usr/bin/env python3
"""One look for the README of every repository: banner, buttons, sections in one order, tiles of the other programs.

    pip install fonttools brotli
    python3 tools/readme/build.py images ../vkardin        buttons and tiles, drawn with the fonts of the site
    python3 tools/readme/build.py readme ../video-glow     header, support, license and footer of its README files

The texts between the header and the footer stay in the repositories; names, colours and links are in programs.json.
"""
import json, re, sys, tempfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
FONTS = HERE.parent.parent / "fonts"
DATA = json.loads((HERE / "programs.json").read_text("utf-8"))
P, W, ORDER = DATA["programs"], DATA["words"], DATA["order"]
IMAGES = "https://raw.githubusercontent.com/vkardin/vkardin/main/assets/readme"
LANGS = ("en", "ru", "uk")


class Face:
    """Text as outlines: GitHub shows images without web fonts."""

    def __init__(self, family: str, weight: int) -> None:
        from fontTools.ttLib import TTFont
        from fontTools.varLib.instancer import instantiateVariableFont

        self.fonts = [instantiateVariableFont(TTFont(FONTS / f"{family}-{part}-wght-normal.woff2"), {"wght": weight})
                      for part in ("latin", "cyrillic")]
        self.sets = [(f.getBestCmap(), f.getGlyphSet(), f["head"].unitsPerEm) for f in self.fonts]

    def _glyph(self, ch: str):
        for cmap, glyphs, upm in self.sets:
            if ord(ch) in cmap:
                return glyphs[cmap[ord(ch)]], glyphs, upm
        raise SystemExit(f"no glyph for {ch!r}")

    def width(self, text: str, size: float, track: float = 0) -> float:
        return sum(g.width / upm * size + track * size for g, _, upm in map(self._glyph, text))

    def path(self, text: str, x: float, y: float, size: float, track: float = 0) -> str:
        from fontTools.pens.svgPathPen import SVGPathPen
        from fontTools.pens.transformPen import TransformPen

        out = []
        for ch in text:
            g, glyphs, upm = self._glyph(ch)
            k = size / upm
            pen = SVGPathPen(glyphs, ntos=lambda v: f"{v:.1f}".rstrip("0").rstrip("."))
            g.draw(TransformPen(pen, (k, 0, 0, -k, x, y)))
            out.append(pen.getCommands())
            x += g.width * k + track * size
        return "".join(out)


def wrap(face: Face, text: str, size: float, width: float) -> list[str]:
    lines = [""]
    for word in text.split(" "):
        longer = (lines[-1] + " " + word).strip()
        if face.width(longer, size) <= width:
            lines[-1] = longer
        else:
            lines.append(word)
    return lines


def images(repo: Path) -> None:
    title, body, label = Face("geologica", 750), Face("onest", 450), Face("onest", 600)
    out = repo / "assets" / "readme"
    out.mkdir(parents=True, exist_ok=True)
    for pid, p in P.items():
        for lang, tag in p["tag"].items():
            w, h = 480, 176
            lines = wrap(body, tag, 21, w - 56)
            assert len(lines) <= 2, (pid, lang, lines)
            text = "".join(body.path(line, 28, 104 + 28 * i, 21) for i, line in enumerate(lines))
            (out / f"tile-{pid}-{lang}.svg").write_text(
                f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}">'
                f'<path fill="{p["bg"]}" d="M0 0h{w}v{h}H0z"/><path fill="{p["fg"]}" d="{title.path(p["name"], 27, 64, 36, -.035)}"/>'
                f'<path fill="{p["fg"]}" opacity=".86" d="{text}"/></svg>\n', "utf-8")
        for lang in p["runs"]:
            for i, (key, _) in enumerate(p["buttons"]):
                bg, fg = (p["hi"], p["hif"]) if i == 0 else (p["bg"], p["fg"])
                word = W[lang][key]
                w = round(label.width(word, 17) + 40)
                # A thin line keeps the dark buttons visible on a dark page.
                (out / f"button-{pid}-{key}-{lang}.svg").write_text(
                    f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="46" viewBox="0 0 {w} 46">'
                    f'<rect x=".5" y=".5" width="{w - 1}" height="45" rx="8" fill="{bg}" stroke="#8b8b94" stroke-opacity="{0 if i == 0 else .45}"/>'
                    f'<path fill="{fg}" d="{label.path(word, 20, 29, 17)}"/></svg>\n', "utf-8")


def site(pid: str, lang: str) -> str:
    if not P[pid]["site"]:
        return f"https://github.com/vkardin/{pid}"
    return f"https://vkardin.github.io/{pid}/" + ("" if lang == "en" else f"{lang}/")


def tiles(lang: str, skip: str = "", columns: int = 3) -> str:
    """Program tiles edge to edge, like the coloured blocks of the site."""
    ids = [i for i in ORDER if i != skip]
    width = {2: "50%", 3: "33.33%"}[columns]
    links = [f'<a href="{site(i, lang)}"><img align="top" width="{width}" src="{IMAGES}/tile-{i}-{lang}.svg" alt="{P[i]["name"]}: {P[i]["tag"][lang]}"></a>' for i in ids]
    return "<p>" + "".join(links) + "</p>"


def header(pid: str, lang: str, files: dict[str, str]) -> str:
    p, w = P[pid], W[lang]
    rows = [f'<p align="center"><img src=".github/assets/banner-{lang}.png" alt="{p["name"]}: {p["tag"][lang]}" width="100%"></p>']
    if p["buttons"]:
        rows.append('<p align="center">\n' + "\n".join(
            f'<a href="{(url or "SITE").replace("SITE", site(pid, lang))}"><img src="{IMAGES}/button-{pid}-{key}-{lang}.svg" height="46" alt="{w[key]}"></a>'
            for key, url in p["buttons"]) + "\n</p>")
    facts = [p["runs"][lang], w["free"]] + ([w["open"]] if pid != "perfora" else [])
    names = {"en": "English", "ru": "Русский", "uk": "Українська"}
    langs = " · ".join(f"<b>{names[x]}</b>" if x == lang else f'<a href="{files[x]}">{names[x]}</a>' for x in LANGS if x in files)
    rows.append('<p align="center">' + " · ".join(facts) + (f"<br>\n{langs}" if len(files) > 1 else "") + "</p>")
    return "<!-- header:start -->\n" + "\n\n".join(rows) + "\n<!-- header:end -->"


def support(pid: str, lang: str) -> str:
    p, w = P[pid], W[lang]
    page = f' {w["or"]} [{w["page"]}]({site(pid, lang)}support.html)' if p.get("feedback") else ""
    out = f'## {w["support"]}\n\n- {w["bugs"]}: [GitHub Issues](https://github.com/vkardin/{pid}/issues){page}\n'
    if pid != "perfora":
        crypto = f' {w["or"]} [{w["crypto"]}]({site(pid, lang)}#donate)' if p.get("donate") else ""
        joint = ", " if crypto else f' {w["or"]} '
        out += f'- {w["help"]} [Ko-fi](https://ko-fi.com/vkardin){joint}[Donatello](https://donatello.to/vkardin){crypto}. {w["star"]}\n'
    return out


def footer(pid: str, lang: str) -> str:
    home = "https://vkardin.github.io/" + ("" if lang == "en" else f"{lang}/")
    return (f'<!-- project-family:start -->\n## {W[lang]["more"]}\n\n{tiles(lang, pid, 2 if pid == "perfora" else 3)}\n\n'
            f'<p align="center"><a href="{home}">{W[lang]["all"]}</a> · <a href="https://github.com/vkardin">github.com/vkardin</a></p>\n<!-- project-family:end -->\n')


# Sections come in one order everywhere; what is not named here keeps its place after "install".
GROUPS = [
    ("install", r"Install|Download|Установка|Скачать|Встановлення|Завантажити"),
    ("other", None),
    ("news", r"New in .*|Version .*|Новое в .*|Версия .*|Нове в .*|Версія .*"),
    ("how", r"How it works|Как это работает|Руководство|Guide|Посібник|Як це працює|Як влаштовано"),
    ("build", r"Build|Building from source|Сборка|Збирання|Из исходников"),
    ("repo", r"Repository|Репозиторий|Репозиторій|Что в репозитории|Що в репозиторії"),
    ("checks", r"Development checks"),
    ("contributing", r"Contributing|Участие|Долучитися"),
    ("privacy", r"Privacy|Приватность|Приватність|Конфиденциальность|Конфіденційність"),
    ("support", r"Feedback and support|Support|Обратная связь и поддержка|Поддержка|Зворотний зв.язок і підтримка|Підтримка"),
    ("license", r"License|Лицензия|Ліцензія"),
]


def sections(text: str) -> tuple[str, list[tuple[str, str]]]:
    """The text before the first section, and the sections; "#" inside code is not a heading."""
    lead, out, fence = [], [], False
    for line in text.splitlines():
        if line.startswith("```"):
            fence = not fence
        if not fence and line.startswith("## "):
            out.append([line[3:].strip(), []])
        else:
            (out[-1][1] if out else lead).append(line)
    return "\n".join(lead).strip(), [(t, "\n".join(b).strip()) for t, b in out]


def group(title: str) -> str:
    return next((k for k, rx in GROUPS if rx and re.fullmatch(rx, title)), "other")


def readme(repo: Path, pid: str) -> None:
    files = {}
    for lang in LANGS:
        name = f"README.{lang}.md"
        if (repo / name).exists():
            files[lang] = name
    first = next(l for l in LANGS if l in P[pid]["runs"] and l not in files)
    files[first] = "README.md"
    for lang, name in files.items():
        text = (repo / name).read_text("utf-8")
        text = re.sub(r"<!-- project-family:start -->.*?<!-- project-family:end -->\n?", "", text, flags=re.S)
        text = re.sub(r"<!-- header:start -->.*?<!-- header:end -->\n?", "", text, flags=re.S)
        lead, secs = sections(text)
        parts = [header(pid, lang, files), lead]
        for key, _ in GROUPS:
            if key == "support":
                parts.append(support(pid, lang).strip())
                continue
            for title, body in secs:
                if group(title) == key:
                    parts.append(f"## {title}\n\n{re.sub(r'(?:^|\n)---\s*$', '', body).strip()}")
        (repo / name).write_text("\n\n".join(parts) + "\n\n" + footer(pid, lang), "utf-8")
        print(repo.name, name, [t for t, _ in secs])


if __name__ == "__main__":
    what, *where = sys.argv[1:]
    for path in map(Path, where):
        images(path) if what == "images" else readme(path, path.resolve().name)
