# Ursulas Computer Schule 8.0+

> Lern-App für ältere Menschen: Grundlagen der Nutzung von PCs mit **Windows 11** und dem **Umgang mit dem Internet** — interaktiv, kognitiv einfach, mit kuratierten Lernvideos und interaktiven Übungen.

## Funktionsumfang (MVP)

- 📚 **Lernmodule** mit klaren Lerneinheiten (Video → Merksatz → Übung → Erfolg)
- 🎥 **Lernvideos** eingebettet (YouTube-IFrame mit Kapiteln/Untertiteln, kuratiert nach Redaktions-Checkliste)
- 🖱️ **Interaktive Übungen** auf einer risikofreien Windows-11-Nachbildung (Sandbox):
  - Quiz / Multiple Choice
  - Klick-Simulation (Startmenü, Taskleiste …)
  - Reihenfolge-Übung (z. B. E-Mail schreiben)
  - Zuordnungs-Übung (Drag & Drop)
  - Phishing-Fehler-Suche
- 📈 **Fortschritt** lokal im Browser gespeichert (DSGVO-freundlich, kein Konto nötig)
- 🔊 **Barrierefreiheit**: große Schrift, hohe Kontraste, Vorlesen-Funktion, WCAG-orientiert

## Struktur

```
Ursulas-Computer-Schule/
├── index.html          # App-Einstieg (Startbildschirm)
├── css/styles.css      # Design-System (Senior-freundlich)
├── js/
│   ├── app.js          # Router & Zustand
│   ├── progress.js     # Fortschritt (localStorage)
│   ├── video.js        # Video-Integration (YouTube IFrame)
│   ├── speech.js       # Vorlesen (SpeechSynthesis)
│   └── exercises/      # Übungs-Engines
├── content/modules.json # Lerninhalte: Module, Lektionen, Videos, Übungen
├── tests/              # Automated checks (Node + Playwright)
└── docs/KONZEPT.md     # Vollständiges Konzept
```

## Lokal starten

```bash
npm start        # startet einen statischen Server auf Port 8080
npm test         # Validierung der Lerninhalte + Interaktionstests
```

## Rechtliches

- Videos werden über den offiziellen YouTube-Player **eingebettet** (nicht heruntergeladen).
- Quellen werden pro Lektion in der „Quellenkarte" ausgewiesen.
- Keine Konten, keine Werbung, keine Tracker.

## Status

| Baustein | Status |
|---|---|
| Konzept (`docs/KONZEPT.md`) | ✅ |
| Lerninhalte: 3 Module, 7 Lektionen, geprüfte Videos | ✅ |
| 5 Übungs-Engines (Quiz, Klick-Sim, Reihenfolge, Zuordnung, Phishing) | ✅ |
| Content-Validierung (13 Tests) | ✅ grün |
| E2E-Tests (13 Tests, jede Lektion durchklickbar) | ✅ grün |
| CI (GitHub Actions) | ✅ |
| Weitere Module (D–F aus Konzept) | 🚧 geplant |

## Testbericht (2026-12-24)

```
Content-Tests:  13/13 bestanden
E2E-Tests:      13/13 bestanden (Playwright, Chromium)
Videoquellen:   4/4 per oEmbed verifiziert (Dauer + Transkript-Kapitel geprüft)
```
