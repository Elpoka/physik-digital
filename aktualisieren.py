#!/usr/bin/env python3
"""Liest alle HTML-Dateien im Ordner "simulationen" und aktualisiert katalog.js.

Aufruf:  python aktualisieren.py     (Python 3, keine zusätzlichen Pakete nötig)

- Neue Dateien werden automatisch aufgenommen.
- Titel, Kategorie, Klasse und Beschreibung kommen aus dem Kopf der HTML-Datei:
    <title>Mein Titel</title>
    <meta name="kategorie" content="Wärmelehre">
    <meta name="klasse" content="10">
    <meta name="beschreibung" content="Ein Satz, worum es geht.">
  Ohne meta-Angabe wird der Name des Unterordners als Kategorie verwendet.
- Bereits vorhandene Einträge bleiben unverändert (auch von Hand ergänzte
  Arbeitsaufträge). Zum Ändern einfach katalog.js bearbeiten.
- Einträge, deren Datei nicht mehr existiert, werden entfernt.
"""
import html
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SIM = ROOT / "simulationen"
OUT = ROOT / "katalog.js"
STANDARD = {"titel": "Physik digital", "untertitel": "Simulationen zum Selbstentdecken", "eintraege": []}


def meta(text, name):
    m = re.search(r'<meta\s+name=["\']%s["\']\s+content=(["\'])(.*?)\1' % re.escape(name), text, re.I | re.S)
    return html.unescape(m.group(2)).strip() if m else ""


def titel_von(text):
    m = re.search(r"<title>(.*?)</title>", text, re.I | re.S)
    return html.unescape(re.sub(r"\s+", " ", m.group(1))).strip() if m else ""


def slug(s):
    s = s.lower().replace("ä", "ae").replace("ö", "oe").replace("ü", "ue").replace("ß", "ss")
    return re.sub(r"[^a-z0-9]+", "-", s).strip("-") or "sim"


def laden():
    if not OUT.exists():
        return dict(STANDARD)
    t = OUT.read_text(encoding="utf-8")
    return json.loads(t[t.index("{"): t.rindex("}") + 1])


def main():
    SIM.mkdir(exist_ok=True)
    daten = laden()
    alt = {e["datei"]: e for e in daten.get("eintraege", [])}
    ids = {e["id"] for e in alt.values()}
    neu, dateien = [], sorted(SIM.rglob("*.html"))
    for f in dateien:
        rel = f.relative_to(ROOT).as_posix()
        if rel in alt:
            neu.append(alt[rel])
            continue
        text = f.read_text(encoding="utf-8", errors="replace")
        ordner = f.relative_to(SIM).parts[0] if len(f.relative_to(SIM).parts) > 1 else "Weitere"
        i = base = slug(f.stem)
        n = 2
        while i in ids:
            i, n = "%s-%d" % (base, n), n + 1
        ids.add(i)
        neu.append({
            "id": i,
            "titel": titel_von(text) or f.stem,
            "kategorie": meta(text, "kategorie") or ordner.replace("_", " ").replace("-", " ").title(),
            "klasse": meta(text, "klasse"),
            "beschreibung": meta(text, "beschreibung"),
            "datei": rel,
            "aufgaben": [],
        })
        print("Neu aufgenommen:", rel)
    for rel in alt:
        if not (ROOT / rel).exists():
            print("Entfernt (Datei fehlt):", rel)
    neu.sort(key=lambda e: (e["kategorie"].lower(), e["titel"].lower()))
    daten["eintraege"] = neu
    OUT.write_text(
        "// Wird von aktualisieren.py erzeugt. Von Hand bearbeiten ist erlaubt.\n"
        "window.KATALOG = " + json.dumps(daten, indent=2, ensure_ascii=False) + ";\n",
        encoding="utf-8",
    )
    ein = ROOT / "einstellungen.js"
    if not ein.exists():
        ein.write_text('// Klassenzuordnung (wird mit der Seite "Einstellungen" erzeugt).\nwindow.EINSTELLUNGEN = {"klassen": {}};\n', encoding="utf-8")
        print("einstellungen.js neu angelegt")
    print("Fertig: %d Simulationen in katalog.js" % len(neu))


if __name__ == "__main__":
    main()
