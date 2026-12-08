# Bober – Polnisch lernen

Eine Lern-App für Polnisch (für Deutschsprachige), die im Browser läuft – ohne Installation, ohne Konto. Der Fortschritt wird lokal im Browser gespeichert.

## Starten

Im Ordner einen lokalen Server starten und im Browser öffnen:

```powershell
python -m http.server 8321
```

Dann http://localhost:8321 öffnen (am besten in **Microsoft Edge** – dort sind polnische Stimmen schon dabei).

Auf dem Handy: Rechner und Handy im selben WLAN, dann `http://<IP-des-PCs>:8321` öffnen und „Zum Startbildschirm hinzufügen".

## Inhalt

- 4 Abschnitte, 27 Einheiten, 371 Vokabeln, 264 Beispielsätze
- Je Einheit 5 Stufen × 3 Lektionen, mit Grammatik-Tipps
- Übungstypen: neues Wort, Auswahl (mit Bildern), Paare finden, Satzbau (DE↔PL), Lückentext, Schreiben mit polnischer Tastatur, Hören & Diktat, Sprechen (Spracherkennung in Chrome/Edge)
- Verteilte Wiederholung (Spaced Repetition), Fehler-Training, Hörtraining, Sprechtraining, Blitzrunde
- XP, Level, Tagesziel, Serie, Herzen, 16 Erfolge, Wochenstatistik
- Aussprache-Seite mit allen polnischen Lauten und Zungenbrechern
- Hell-/Dunkelmodus, Export/Import des Fortschritts, offline nutzbar (PWA)

## Dateien

| Datei | Inhalt |
|---|---|
| `index.html` | Seitengerüst |
| `css/style.css` | Design |
| `js/data.js` | **Kursinhalte** – hier neue Einheiten, Wörter und Sätze ergänzen |
| `js/app.js` | Übungs-Engine, Fortschritt, Ansichten |
| `sw.js`, `manifest.webmanifest` | Offline-Modus / App-Installation |

Neue Einheit hinzufügen: in `js/data.js` in einem Abschnitt ein Objekt mit `id`, `title`, `icon`, `words` (`[polnisch, deutsch, emoji]`), `sentences` (`[polnisch, deutsch]`) und optional `tip` (HTML) anlegen. Die Übungen werden automatisch daraus erzeugt.
