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

### Kurzlinks (YOURLS, optional)

Unter „Einstellungen“ → „Kurzlinks (YOURLS)“ die Adresse der `yourls-api.php` und die Signatur eintragen und „Alle fehlenden Kurzlinks anlegen“ wählen. Die Signatur bleibt nur im Browser dieses Geräts, die fertigen Kurzlinks stehen nach dem Herunterladen in `einstellungen.js` (Abschnitt `kurzlinks`, ohne Signatur). Im QR-Dialog lässt sich dann zwischen normalem Link und Kurzlink umschalten. Optional lassen sich Kurzlinks befristen („Gültig für … Tage“, braucht das YOURLS-Plugin Expiry); nach Ablauf leitet der Kurzlink auf den normalen Link um.

## Hinweis zum Hosting

Die Seite muss für Schüler öffentlich erreichbar sein, zum Beispiel über einen Webspace mit eigener Domain oder über GitHub Pages. Für GitHub Pages unter *Settings → Pages* die Option *Deploy from a branch* wählen, dann `main` und `/ (root)` einstellen.

## Lizenz

© 2026 [Elpoka](https://github.com/Elpoka), lizenziert unter [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/deed.de) (vollständiger Text in [`LICENSE`](LICENSE)).

- **Erlaubt:** nutzen, kopieren, verändern und weitergeben, solange es nicht kommerziell ist.
- **Bedingung:** Nenne den Ausgangsautor, verlinke Original und Lizenz und gib an, ob du etwas verändert hast.

Vorschlag für die Nennung: „Physik digital“ von Elpoka, https://github.com/Elpoka/physik-digital, CC BY-NC 4.0

Ausgenommen ist der QR-Code-Generator `lib/qrcode.js` von Kazuhiko Arase. Er steht unter der MIT-Lizenz, siehe [`lib/QRCODE-LIZENZ.txt`](lib/QRCODE-LIZENZ.txt).

## KI-Hinweis

**Dieses Projekt wurde mit KI generiert.**

## Kaffee spendieren

Gefallen dir die Simulationen? Dann freue ich mich über einen Kaffee: **[ko-fi.com/elpoka](https://ko-fi.com/elpoka)**

## Quellenhinweis

Die Simulation „Atomkern bauen“ ist von der Idee „Build a Nucleus“ der PhET Interactive Simulations (University of Colorado Boulder, https://phet.colorado.edu, CC BY-NC 4.0) angeregt. Der Code ist eigenständig geschrieben und enthält keinen PhET-Code.
