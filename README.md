# Adventskalender „S.S. Albatros“

Ein digitaler Adventskrimi in 24 Szenen: ein 3D-Dampfboot im Eismeer mit 24 Türchen.
Türchen *n* öffnet sich am *n*. Dezember (deutsche Zeit). Am 24. schickt sie ihre
Theorie ab. Außerdem erscheint oben eine Navigationsleiste: Kalender, Auflösung (mit Teaserbild)
und ganzes Buch (mit Hörbuch). Die letzten beiden öffnen sich erst mit dem Passwort in der Leiste.
Die Seite ist rein statisch und läuft auf GitHub Pages.

## Dateien

| Datei | Inhalt |
|---|---|
| `szenen.js` | **Die einzige Datei, die du bearbeitest** (siehe unten) |
| `kalender.js` | Gemeinsame Logik: Datumssperre, geöffnete Türchen, Szenen-Dialog, Tag-24-Formular |
| `index.html` | Die Seite. Wird aus `quelle/eismeer.html` erzeugt, nicht von Hand bearbeiten |
| `quelle/eismeer.html` | Quelle der Seite (HTML-Fragment ohne `<head>`/`<body>`) |
| `werkzeuge/build.py` | Erzeugt `index.html` aus der Quelle |
| `.nojekyll` | Sagt GitHub Pages, dass die Dateien unverändert ausgeliefert werden |

## szenen.js bearbeiten

- **Die 24 Szenen**: Text der einzelnen Türchen.
  Optional `audio: "szenen/audio/01-frank.mp3"`: Dann zeigt die Szene einen Player zum Anhören (MP3 in `szenen/audio/` legen).
- **`schiff`**: Name des Dampfboots (Überschrift).
- **`vorschau`**: `true` = Testmodus: unten erscheint eine Testleiste, alle Türchen
  lassen sich öffnen und ein Datum lässt sich simulieren.
  **Auf der Live-Seite muss `vorschau: false` stehen**, sonst kann sie alles sofort lesen.
- **`papierBleibt`**: `true` = geöffnete Türchen bleiben als Papier mit Zahl stehen;
  `false` = das Papier verblasst nach dem Schließen, nur eine feine Linie bleibt.
- **`codewortHash`**: SHA-256-Hash des Passworts für die Navigationsleiste, klein geschrieben eingeben:
  ```
  echo -n "wort" | sha256sum
  ```
  Die lange Zeichenfolge (ohne das `-` am Ende) bei `codewortHash` eintragen.
- **`teaserBild`**: Bilddatei ins Repo legen (z. B. `teaser.jpg`) und den Dateinamen
  bei `teaserBild` eintragen.
- **`formularAdresse`** (optional): kostenloses Formular bei formspree.io anlegen und die
  Adresse (z. B. `https://formspree.io/f/xxxx`) eintragen, dann kommt ihre Theorie per
  E-Mail bei dir an. Leer = die Antwort wird nur in ihrem Browser gespeichert.

## Lokal testen

Im Repo-Ordner:

```
python3 -m http.server
```

Dann http://localhost:8000 öffnen. Nicht einfach die Datei doppelklicken: Die
Passwort-Prüfung funktioniert nur über https oder localhost.
Zum Ausprobieren `vorschau: true` setzen, **vor dem Hochladen wieder auf `false`**.

## index.html neu erzeugen

Wenn sich die Seite selbst (`eismeer.html`) ändert: neue Fassung nach
`quelle/eismeer.html` kopieren und im Repo-Ordner ausführen:

```
python3 werkzeuge/build.py
```

Für Änderungen an `szenen.js` ist das nicht nötig.

## Datenschutz

Das Repo ist öffentlich. Wer die Adresse des Repos (oder von `szenen.js` auf der Seite)
kennt, kann alle Szenentexte schon vorher lesen. Die Datumssperre schützt nur die
Oberfläche. Also die Repo-Adresse nicht herumzeigen.
