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

| 5 Übungs-Engines (Quiz, Klick-Sim, Reihenfolge, Zuordnung, Phishing) | ✅ |
| Lerninhalte A–C: 3 Module, 7 Lektionen, geprüfte Videos | ✅ |
| Module D–F: 3 Module, 4 Lektionen (geprüfte deutsche Videos) | 🟡 teilweise, siehe unten |
| Content-Validierung (15 Tests) | ✅ grün |
| E2E-Tests (18 Tests, jede Lektion durchklickbar) | ✅ grün |


| CI (GitHub Actions) | ✅ |


## Testbericht (2026-12-24)

```
Content-Tests:  15/15 bestanden
E2E-Tests:      18/18 bestanden (Playwright, Chromium)
Videoquellen:   4/4 per oEmbed verifiziert (Dauer + Transkript-Kapitel geprüft)
```

## Module D–F: Stand und offene Lektionen

Konzept (`docs/KONZEPT.md`) sieht je Modul mehr Lektionen vor. Eine Lektion geht nur live, wenn es ein **geprüftes deutschsprachiges YouTube-Video** gibt (Embed, kein Download). Dafür gilt die Redaktions-Checkliste aus dem Konzept.

| Modul | Lektion | Status |
|---|---|---|
| D Sicher & vertrauensvoll | D1 Starke Passwörter | ✅ live |
| D | Pop-ups & gefälschte Warnungen | ⏳ kein geprüftes deutsches Video gefunden |
| D | Updates zulassen | ⏳ kein geprüftes deutsches Video gefunden |
| E Kommunikation | E1 E-Mails mit Anhang weiterleiten | ✅ live |
| E | E2 Foto per WhatsApp senden | ✅ live (Video nur 1:39 lang) |
| E | **Videoanruf mit WhatsApp** | ⏳ kein geprüftes deutsches Video gefunden |
| F Online-Alltag | F1 Online-Banking: sicher mit der Bank-App | ✅ live (Video nur 2:09 lang, Beispiel einer Sparkasse) |
| F | Formulare ausfüllen · Preise vergleichen | ⏳ kein geprüftes deutsches Video gefunden |

**Abweichungen vom Konzept:** E2 und F1 liegen unter den vorgesehenen 3–6 Minuten Videolänge; die Lektion selbst (Video + Merksatz + Übung) bleibt in 6–7 Minuten.

