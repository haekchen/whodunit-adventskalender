#!/usr/bin/env python3
"""Erzeugt index.html aus quelle/eismeer.html.

eismeer.html ist ein HTML-Fragment (ohne doctype/html/head/body). Dieses Skript
verschiebt die Kopf-Elemente am Anfang (title, meta, link, style) in <head>,
den Rest (Markup und Skripte) unverändert in <body>, und ergänzt die Angaben,
die eine eigenständige Seite auf GitHub Pages braucht.

Aufruf (im Repo-Ordner):  python3 werkzeuge/build.py [pfad/zu/eismeer.html]
"""
import pathlib
import re
import sys

REPO = pathlib.Path(__file__).resolve().parent.parent
QUELLE = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else REPO / "quelle" / "eismeer.html"
ZIEL = REPO / "index.html"

# Kopf-Elemente, die am Anfang des Fragments stehen dürfen.
KOPF = re.compile(
    r"\s*(?:<!--.*?-->|<title\b[^>]*>.*?</title>|<style\b[^>]*>.*?</style>|<(?:meta|link|base)\b[^>]*>)",
    re.S | re.I,
)

# Schneeflocke in den Farben der Seite (--nacht, --eis, --laterne).
FAVICON = (
    "data:image/svg+xml,"
    "%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E"
    "%3Crect width='64' height='64' rx='14' fill='%230b1823'/%3E"
    "%3Cg stroke='%23e4eff5' stroke-width='4' stroke-linecap='round' fill='none'%3E"
    "%3Cpath d='M32 10v44M13 21l38 22M13 43l38-22'/%3E"
    "%3Cpath d='M25 13l7 6 7-6M25 51l7-6 7 6M12 29l9-2-3-8M52 35l-9 2 3 8M12 35l9 2-3 8M52 29l-9-2 3-8'/%3E"
    "%3C/g%3E%3Ccircle cx='32' cy='32' r='4' fill='%23f3b862'/%3E%3C/svg%3E"
)

# Ersatz für das, was der Artifact-Viewer vorher selbst mitgebracht hat und die
# Seite nicht schon selbst regelt ([hidden] und html,body{height:100%} hat sie):
#  - body{margin:0}: sonst 8px Browser-Rand, die Bühne rutscht nach unten/rechts
#  - Safe-Area oben/unten auf :root; border-box, damit html trotz Padding genau
#    Bildschirmhöhe bleibt (die Seite setzt html,body{height:100%}).
RESET = (
    "<style>\n"
    "  /* Basis wie in der Artifact-Vorschau (siehe werkzeuge/build.py) */\n"
    "  :root { box-sizing: border-box; padding-top: env(safe-area-inset-top, 0px); "
    "padding-bottom: env(safe-area-inset-bottom, 0px); }\n"
    "  body { margin: 0; }\n"
    "</style>"
)


def main() -> None:
    text = QUELLE.read_text(encoding="utf-8")
    if re.search(r"<!doctype|<html\b|<body\b", text, re.I):
        sys.exit(f"{QUELLE} sieht nicht wie ein Fragment aus (enthält doctype/html/body).")

    pos = 0
    kopf = []
    while (m := KOPF.match(text, pos)):
        kopf.append(m.group(0).strip())
        pos = m.end()
    rumpf = text[pos:].strip("\n")
    if not any(k.lower().startswith("<title") for k in kopf):
        sys.exit("Kein <title> am Anfang des Fragments gefunden.")

    # Der Reset kommt direkt vor das erste eigene <style> der Seite.
    i = next((n for n, k in enumerate(kopf) if k.lower().startswith("<style")), len(kopf))
    kopf.insert(i, RESET)

    head = "\n".join(
        [
            '<meta charset="utf-8">',
            '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">',
            '<meta name="theme-color" content="#0b1823">',
            '<meta name="robots" content="noindex">',
            f'<link rel="icon" href="{FAVICON}">',
        ]
        + kopf
    )
    html = (
        "<!doctype html>\n"
        '<html lang="de">\n'
        "<head>\n"
        "<!-- Automatisch erzeugt aus quelle/eismeer.html mit werkzeuge/build.py. Nicht von Hand bearbeiten. -->\n"
        f"{head}\n"
        "</head>\n"
        "<body>\n"
        f"{rumpf}\n"
        "</body>\n"
        "</html>\n"
    )
    ZIEL.write_text(html, encoding="utf-8")
    print(f"{ZIEL.relative_to(REPO)} geschrieben ({len(html)} Zeichen, {len(kopf) - 1} Kopf-Elemente übernommen).")


if __name__ == "__main__":
    main()
