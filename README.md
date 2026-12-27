# Physik digital

Sammlung interaktiver Physik-Simulationen für Tablets und PCs. Jede Simulation ist eine einzelne, eigenständige HTML-Datei ohne Internetverbindung und ohne Fremdbibliotheken.

## Aufbau

- `index.html`: Startseite mit Suche, Klassen- und Kategoriefilter, Arbeitsaufträgen und QR-Codes
- `einstellungen.html`: Klassenzuordnung der Simulationen (Seite für Lehrkräfte)
- `einstellungen.js`: gespeicherte Klassenzuordnung (wird über die Einstellungsseite erzeugt)
- `katalog.js`: Liste aller Simulationen (wird von `aktualisieren.py` erzeugt)
- `simulationen/<Kategorie>/<name>.html`: die Simulationen
- `aktualisieren.py`: liest alle Simulationen ein und aktualisiert `katalog.js`

## Neue Simulation hinzufügen

1. HTML-Datei in einen Unterordner von `simulationen/` legen.
2. `python aktualisieren.py` ausführen und `katalog.js` mit hochladen.

Details stehen in `ANLEITUNG.txt`.

## Klassenzuordnung ändern

Auf der Startseite unten auf „Einstellungen“ klicken, Klassenstufen antippen, Arbeitsaufträge ein- oder ausblenden, `einstellungen.js` herunterladen und im Repository ersetzen.

## Hinweis zum Hosting

Die Seite muss für Schüler öffentlich erreichbar sein, zum Beispiel über einen Webspace mit eigener Domain oder über GitHub Pages. Für GitHub Pages unter *Settings → Pages* die Option *Deploy from a branch* wählen, dann `main` und `/ (root)` einstellen.

## KI-Hinweis

**Dieses Projekt wurde mit KI generiert.**

## Kaffee spendieren

Gefallen dir die Simulationen? Dann freue ich mich über einen Kaffee: **[ko-fi.com/elpoka](https://ko-fi.com/elpoka)**
