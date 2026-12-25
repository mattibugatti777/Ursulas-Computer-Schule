# Konzept: Lern-App „LeichtKlick" — PC- & Internet-Grundlagen mit Windows 11 für ältere Menschen

**Version 1.0 · 24. Dezember 2026 · Status: Entwurf zur Diskussion**

---

## 1. Zusammenfassung

„LeichtKlick" ist eine Lern-App, die älteren Menschen (Zielgruppe: ca. 60–80 Jahre) den Einstieg in die Arbeit mit einem Windows-11-PC und in den Alltag im Internet Schritt für Schritt ermöglicht. Sie verbindet zwei Bausteine:

1. **Kuratierte Kurzvideos** (3–6 Minuten), die per automatisierter Recherche aus dem gesamten Internet (YouTube, Mediatheken, Bildungskanäle) gefunden, nach strengen Kriterien ausgewählt und zu einem durchgängigen Lernpfad **zusammengeschnitten und verbunden** werden — inklusive eigener Überleitungs-Clips, Untertiteln und Merksätzen.
2. **Interaktive Übungen**, in denen die Lernenden das Gelernte sofort auf einer **risikofreien Nachbildung des Windows-11-Desktops** anwenden — ohne Angst, etwas „kaputt zu machen".

Das Ergebnis: kleine, machbare Lerneinheiten von 5–8 Minuten, die Selbstvertrauen aufbauen und den direkten Transfer an den echten PC ermöglichen.

---

## 2. Ausgangslage & Zielgruppe

### 2.1 Wer ist die Zielgruppe?

- Menschen ab ca. 60 Jahren, die wenig oder keine Erfahrung mit PCs haben („digital Ausschluss" oder „digitaler Rückstand").
- Oft Geräte-Nutzer:innen von Smartphone/Tablet, die beim **Desktop-PC mit Maus, Tastatur und Fensterlogik** scheitern.
- Häufige Motive: Enkel per Video sehen, E-Mails von Behörden, Online-Banking, Fotos verwalten, selbstständig bleiben.
- Typische Hürden: **Technik-Angst**, schlechte bisherige Erfahrungen, Scham vor „dummen Fragen", Fachjargon, zu schnelle oder zu lange Erklärungen.

### 2.2 Was das Altern mit sich bringt — und was das fürs Design bedeutet

| Gegebenheit | Konsequenz für App-Design & Didaktik |
|---|---|
| Langsamere Verarbeitungsgeschwindigkeit | Keine Zeitlimits, Pausier- und Wiederholbarkeit jeder Einheit |
| Eingeschränktes Arbeitsgedächtnis | **Eine Aufgabe pro Bildschirm**, alles Wichtige gleichzeitig sichtbar |
| Geteilte Aufmerksamkeit (Screen-Parallelverarbeitung wird schwerer) | Nichts blinkt oder bewegt sich ohne Grund; keine Werbung, keine Pop-ups |
| Sehschwäche (Presbyopie, Katarakt) | Schrift ab 20 px, skalierbar bis 300 %, hohe Kontraste (WCAG AA+) |
| Feinmotorik / tremor | Klickziele ≥ 60 px, großzügige Abstände, „Fehler-Toleranz" beim Anklicken |
| Hörminderung | Untertitel immer sichtbar, Audio optional, visuelles Feedback bei jeder Aktion |
| Eingeschränkere digitale Vorerfahrung | Klartext statt Fachbegriff („die Leiste unten" statt „Taskleiste" — Begriff wird neu gelernt) |

**Grundhaltung:** Der Fehler ist kein Versagen, sondern der Normalfall des Lernens. Jede Übung ist beliebig oft wiederholbar, es gibt kein „Falsch-Zählen", keine Rangliste, keine Zeit.

---

## 3. Lernziele (nach Modul)

Nach Abschluss aller Module kann die Person am echten PC:

1. PC an-/abmelden, Desktop und Fenster verstehen, mit Maus und Tastatur sicher umgehen.
2. Programme öffnen/schließen, Dateien und Ordner finden, Downloads wiederfinden.
3. Den Browser öffnen, eine Adresse eingeben, gezielt suchen, Links und Tabs bedienen.
4. Passwörter schützen, Phishing-Mails und unseriöse Webseiten erkennen, Updates zulassen.
5. E-Mails schreiben und Anhänge verschicken, WhatsApp-/Zoom-Videoanrufe führen.
6. Typische Online-Alltagsaufgaben selbstständig erledigen — und Hilfe holen, wenn etwas nicht klappt.

---

## 4. Didaktisches Konzept

### 4.1 Sechs Grundsätze

1. **Microlearning:** Eine Lektion = ein Video (3–6 Min.) + eine Übung (2–3 Min.) + ein Merksatz. Nie mehr.
2. **Scaffolding (Stufenweise Hilfestellung):** Erst vorführen lassen („Schau her"), dann gemeinsam tun („Mach mit"), dann selbst tun („Du bist dran").
3. **Multi-Modalität:** Sehen (Video) → Tun (Übung) → Benennen (Merksatz mit Audio). Wissen wird dreifach verankert.
4. **Spaced Repetition:** Bereits Gelerntes taucht nach 1, 3 und 7 Tagen als kurze „Erinnerungs-Übung" wieder auf (max. 2 Min.).
5. **Sofortiges, positives Feedback:** Jede richtige Handlung wird unmittelbar bestätigt („Genau richtig!"), jede falsche mit ruhiger Erklärung — nie mit rotem X und Pfeifen.
4. **Transfer zuerst:** Jede Lektion endet mit der Brücke „Und so geht's an deinem echten PC" (Kurzcheckliste zum Ausdrucken oder Ansehen).

### 4.2 Der Lernzyklus jeder Lektion

```
┌─────────────┐   ┌──────────────┐   ┌──────────────┐   ┌──────────────┐
│ 1. MERKEN    │ → │ 2. SEHEN     │ → │ 3. TUN       │ → │ 4. SICHERN   │
│ Vorwissen /  │   │ Kurzvideo +  │   │ Interaktive  │   │ Merksatz +   │
│ Kurzfrage    │   │ Untertitel   │   │ Übung (Sandbox) │ Wiederholung │
└─────────────┘   └──────────────┘   └──────────────┘   └──────────────┘
        ↑                                                        │
        └────────────── Wiederholung nach 1 / 3 / 7 Tagen ───────┘
```

### 4.3 Motivation & Gamification (bewusst zurückhaltend)

- Sichtbarer **Fortschrittsbalken** pro Modul („Du hast 3 von 8 Lektionen geschafft").
- **Wochenziel:** „Diese Woche: eine Lektion" — entlastet statt zu stressen.
- Sanfte **Erinnerung** (opt-in): „Zeit für eine kleine Übung?" — maximal 1× pro Woche.
- Nach jedem Modul: **Urkunde / Erfolgsseite** mit dem neuen Können in Klartext („Ich kann jetzt E-Mails schreiben").
- Kein Punkte-Druck, kein Verlust-System, keine Werbung, keine In-App-Käufe für Lernfortschritt.

---

## 5. Inhaltsstruktur: 6 Module

| Modul | Thema | Beispiel-Lektionen | Umfang |
|---|---|---|---|
| **A** | PC-Grundlagen & Maus | An-/abmelden · Maus: klicken, doppeltklicken, ziehen · Tastatur & Leertaste · Fenster öffnen/schließen/verschieben | 8 Lektionen |
| **B** | Windows 11 | Startmenü & Taskleiste · Einstellungen (Bildschirmgröße, Lautstärke) · Dateien & Ordner · Downloads wiederfinden · Programme & Store | 10 Lektionen |
| **C** | Internet & Browser | Was ist das Internet? · Browser öffnen · Adresseleiste vs. Suchfeld · Google-Suchen · Links & neue Tabs · Lesezeichen | 8 Lektionen |
| **D** | Sicher & vertrauensvoll | Starke Passwörter · Phishing erkennen (Mail & Web) · Werbung/Pop-ups ignorieren · Updates zulassen · Virenschutz | 8 Lektionen |
| **E** | Kommunikation | E-Mail schreiben · Anhänge · E-Mail-empfangen & antworten · Videoanruf mit der Familie (WhatsApp/Zoom) · Fotos teilen | 9 Lektionen |
| **F** | Online-Alltag | Formulare ausfüllen · Behörden-Postfach · Online-Banking-Sicherheitsregeln · Suchen & Vergleichen (Preise, Termine) · Hilfe holen | 7 Lektionen |

**Reihenfolge:** Module sind in sich sequenziell, aber offen — jede:r kann bei C oder E einsteigen (Einstufungs-Check empfiehlt einen Startpunkt).

---

## 6. Das Video-Konzept: Suchen, Kuratieren, Zusammenfügen

### 6.1 Quellenlandschaft

| Quellentyp | Beispiele | Einsatz |
|---|---|---|
| YouTube — Senioren-/Einsteiger-Kanäle | z. B. *DigiGentle* (Windows 11, Browser, E-Mail, Sicherheit — ausdrücklich für Senioren) [2](https://www.youtube.com/channel/UC2l61ETiw_Jk_83oRxFQqNQ/about), *Windows Einfach Erklärt* [4](https://www.youtube.com/channel/UCGbcKebBOKvoFHyJzgLc3sA) | Hauptquelle für Erklärvideos |
| YouTube — Einsteiger-Tutorials | z. B. „Grundlagen für Pc Anfänger — Windows 11" [1](https://www.youtube.com/watch?v=XE_F-k8elZM), „Windows 11 für Senioren & Einsteiger" [5](https://www.youtube.com/watch?v=FyAcCA17fzg) | Grundlagen-Clips |
| Öffentliche Mediatheken | ARD, ZDF, Wikimedia Commons, Bundes-Verbraucherzentrale (z. B. Phishing-Erklärvideos) | Sicherheitsmodule, Bildungsformate |
| Offizielle Anbieter | Microsoft-Support-Videos, Google-Hilfe | Aktuelle Windows-11-Oberfläche |
| Eigene Produktion | 30–60-Sekunden-Overlays, Merksatz-Screens, Überleitungen | „Klebstoff" zwischen den Clips |

### 6.2 Auswahlkriterien (Redaktions-Checkliste)

Ein Video wird nur übernommen, wenn es **alle** Kriterien erfüllt:

- [ ] **Deutsch** (oder mit deutschen Untertiteln), ruhige, deutliche Sprechweise
- [ ] **Kürzer als 8 Minuten** oder in Kapitel unterteilbar
- [ ] Zeigt **aktuelles Windows 11** (kein Windows 7/10-Look)
- [ ] **Große, lesbare Bildschirmdarstellung** (Zoom auf die relevante Stelle möglich)
- [ ] Kein Werbe-Intro, keine Kanal-Selbstbewerbung im Lerninhalt, keine Ablenkung
- [ ] Inhaltlich korrekt und **keine Sicherheitsrisiken** (z. B. keine „kostenlosen Tools"-Empfehlungen aus zweifelhaften Quellen)
- [ ] Urheberrechtlich einbettbar (YouTube-Embedding / Drittlizenz)

### 6.3 Die Kuratierungs-Pipeline (KI-gestützt)

```
[1] RECHERCHE          [2] SIEB            [3] SCHNEIDEN         [4] VERBINDEN         [5] PRÜFEN
Automatisierte      Transkript- &       Ausraster auf         Eigene Intro-/        Redaktion + Test
Suche nach         Qualitäts-          die relevanten        Überleitungs-        mit Zielgruppe:
Thema + Keywords   bewertung der       Sequenzen (Kapitel    Clips, Merksatz-     „War das in 5 Min.
(Deutsch,          Kandidaten nach     0:00–2:40 statt        Einblendungen,       verstehen?")
Windows 11,        Checkliste 6.2      14 Min. Ganzvideo)    Untertitel (DE)
Senioren-tauglich)
        ↓                ↓                    ↓                    ↓                  ↓
   Kandidatenliste → Shortlist →         Schnittliste →     „Lernvideo" =       Freigabe &
   (10–20 Treffer)  (2–4 Treffer)       (YouTube-Timestamps  Playlist + Kapitel   Live-Schaltung
                                         statt Downloads!)
```

**Wichtig beim „Zusammenfügen":** Es wird **nicht heruntergeladen oder neu hochgeladen** (siehe 6.5). Zusammenfügen heißt:

- **Kapitel-Playlist:** Ein Lernvideo besteht aus mehreren kurzen Clips, die als kapitelmarkierte YouTube-Playlist oder über den IFrame-Player mit `start`/`end`-Zeiten abgespielt werden — die Lernenden sehen ein „einziges" Video mit Abschnitten „1/3 Grundlagen", „2/3 Startmenü", „3/3 Üben".
- **Eigene Überleitungs-Clips:** 20–60 Sekunden eigenes Material (Sprecherin/Sprecher oder ruhiger Bildschirm-Text): „Das haben wir gesehen. Jetzt machen wir es zusammen."
- **Untertitel & Transkript:** Jedes Video bekommt geprüfte deutsche Untertitel (automatisch erzeugt, manuell korrigiert) — damit ist das Video auch ohne Ton nutzbar und per Textsuche erschlossen.
- **Merksatz-Overlay:** Nach jedem Clip ein großflächiger Merksatz („Die Leiste unten heißt Taskleiste. Dort bleiben alle Programme").

### 6.4 Rechtliche Leitplanken

- **Einbettung ist der Standardweg:** YouTube-Videos werden über den offiziellen IFrame-Player eingebettet (vertraglich von den YouTube-Bedingungen gedeckt). Downloads, Schnitt und Re-Upload fremder Videos sind **nicht** vorgesehen.
- **Kurze Ausschnitte** nur im Rahmen des Zitatrechts (§ 51 UrhG) und nur mit klarer Quellenangabe — in der Praxis bevorzugt: vollständige Clips einbetten, statt zu schneiden.
- **Lizenzfreundliche Quellen priorisieren:** Creative-Commons-, Bundes- und Mediatheken-Material (oft klar für die Weiterverwendung freigegeben) sowie eigene Produktionen.
- **DSGVO:** Einbettung über die „nocookie"-Domänen, keine Drittanbieter-Cookies ohne Einwilligung, keine Nutzerprofile beim Videoanbieter.
- **Redaktionelle Verantwortung:** Jede Lektion wird freigegeben wie ein Beitrag — Quelle, Datum der Prüfung und Lizenzstatus werden mitgeführt („Quellenkarte" in der App aufrufbar).

### 6.5 Beispiel-Lektion mit echten Videos (Recherche-Stand 24.12.2026)

**Lektion A3 „Der Desktop und das Startmenü" (ca. 7 Min. gesamt)**

| Teil | Quelle | Einsatz |
|---|---|---|
| Clip 1 · Grundlagen | „Grundlagen für Pc Anfänger — Lerne mit Windows 11 & dem Computer wichtige Funktionen" [1](https://www.youtube.com/watch?v=XE_F-k8elZM) | Ausschnitt: Desktop & erste Bedienung |
| Clip 2 · Startmenü | „Windows 11 endlich kapieren — Schritt für Schritt" (Windows 11 für Senioren & Einsteiger) [5](https://www.youtube.com/watch?v=FyAcCA17fzg) | Ausschnitt: Startmenü & Navigation |
| Überleitung | Eigener 30-Sekunden-Clip (Produktion) | „Jetzt üben wir das zusammen." |
| Übung | Sandbox: „Öffnen Sie das Startmenü und finden Sie den Rechner." | Interaktive Anwendung |
| Merksatz | Eigene Grafik + Audio | „Startmenü = die Mitte unten. Dort finde ich alles." |

**Lektion E1 „Meine erste E-Mail"**

| Teil | Quelle | Einsatz |
|---|---|---|
| Clip 1 | Gmail-Erstellung & Schreiben (Video aus dem SENIOR-SURFER-Kontext) [1](https://www.youtube.com/watch?v=D00joaYVTOc) | Schritt-für-Schritt Anlegen & Schreiben |
| Clip 2 | „E-Mail für Einsteiger — einfach erklärt für Senioren" (Begleittext/Transkript als Vertextung) [3](https://senioren-tablet.com/in-kontakt-bleiben/email/) | Merksätze & Brief-Analogie |
| Übung | Sandbox-Mailclient: Empfänger, Betreff, Text, Anhang | Interaktive Anwendung |

**Lektion C2 „Suchen im Internet"**

| Teil | Quelle | Einsatz |
|---|---|---|
| Clip 1 | „Google Tutorial — die Anleitung zum besseren Suchen" [2](https://www.youtube.com/watch?v=omWDUq3-S48) | Basis: Suchbegriffe eingeben |
| Clip 2 | Suchergebnisse lesen & erkennen (nach Checkliste 6.2 neu kuratiert) | Auswahl sicherer Ergebnisse |
| Übung | Sandbox-Browser: Suche zu „Öffnungszeiten Apotheke Dortmund" durchführen | Interaktive Anwendung |

> Die Recherche hat zudem Kanäle mit ausdrücklich seniorengerechter Didaktik ergeben — z. B. *DigiGentle* („clear, step-by-step… no confusing jargon, no rushing") [2](https://www.youtube.com/channel/UC2l61ETiw_Jk_83oRxFQqNQ/about). Diese Kanäle sind für die Kuratierungspipeline bevorzugt vorzusehen.

---

## 7. Interaktive Übungen

### 7.1 Übungstypen

| Typ | Beispiel | Lernziel |
|---|---|---|
| **Klick-Simulation (Sandbox-Desktop)** | „Klicken Sie unten in der Mitte auf das Windows-Symbol." | Motorisches Grundmuster: klicken, doppeltklicken, ziehen |
| **Zuordnung (Drag & Drop)** | Begriffe dem Bild zuordnen: „Taskleiste" → Leiste unten | Begriffe & Oberflächen verstehen |
| **Reihenfolge** | Schritte in die richtige Reihenfolge legen: E-Mail schreiben (An → Betreff → Text → Senden) | Abläufe verinnerlichen |
| **Fehler-Suche** | „Welche dieser drei E-Mails ist gefährlich? Klicken Sie sie an." | Phishing-Sicherheit |
| **Eingabe-Übung** | Adresse in die Adresszeile tippen (mit Hilfe beim Tippen) | Browser-Bedienung |
| **Entscheidungs-Check** | „Was tust du, wenn jemand nach deinem Passwort fragt?" (3 große Antwortkarten) | Sicherheitsregeln |
| **Nachbau-Formular** | E-Mail verfassen, Termin im Kalender eintragen | Transfer |

### 7.2 Die Windows-11-Sandbox (Herzstück)

- **Treue Nachbildung** von Windows 11 (Desktop, Taskleiste, Startmenü, Explorer, Browser, Mail-App) als interaktive HTML5-Oberfläche — visuell fast identisch, aber **vollkommen risikofrei**: Nichts wird gelöscht, nichts installiert, keine echten Daten.
- Die Übung kennt einen **Zielzustand** („Startmenü ist offen") und bewertet nur diesen — Umwege sind erlaubt.
- **Hilfe-System mit drei Stufen:**
  1. Nach 20 s ohne Aktion: freundlicher Hinweispuls („Brauchst du einen Tipp?")
  2. Nach Fehlversuch: Pfeil + Kurz-Erklärung direkt am Bildschirm
  3. Auf Wunsch: Mini-Clip (5 s) mit der gesuchten Handlung
- Nach der Übung: **Brücke zum echten PC** — „An deinem Computer siehst du das Symbol genauso aus" + Foto/Screenshot des echten Systems.

### 7.3 Adaptive Unterstützung

- Wer bei einer Übung dreigetut hat, bekommt automatisch eine **vereinfachte Variante** (weniger Ablenker, größere Ziele, mehr Vorführung).
- Wer zweimal fehlerfrei ist, bekommt optional die **„Können ich schon"-Variante** (nur ein Schritt, schneller Erfolg).
- Textmenge, Sprachgeschwindigkeit und Schriftgröße sind pro Person einstellbar.

---

## 8. UX/UI-Design für die Zielgruppe

### 8.1 Design-Prinzipien

1. **Ein Bildschirm = eine Aufgabe.** Keine Overlays, keine Werbung, keine Chat-Blasen.
2. **Groß, ruhig, kontrastreich.** Warme, ruhige Farbwelt; Akzentfarbe nur für „hier weitermachen".
3. **Klartext + Symbol.** Jedes Icon hat einen Text („Weiter" statt nur ▶).
4. **Immer sichtbare Orientierung:** großer Zurück-Button, Fortschritt „3 von 8", Titel der aktuellen Lektion.
5. **Hilfe immer griffbereit:** persistenter „Hilfe"-Button (öffnet Kurzvideo/Audio-Erklärung und auf Wunsch eine Telefonnummer der Vertrauensperson).
6. **Tablet-First & PC-fähig** (Responsive PWA) — viele Zielgruppen-Mitglieder lernen am Tablet, mit Maus am PC.
7. **Barrierefreiheit als Standard:** WCAG 2.2 AA, Screenreader-kompatibel, Vorlesen-Funktion für jeden Text, Bedienung per Touch, Maus **und** Tastatur.

### 8.2 Konkrete Spezifikationen

| Element | Spezifikation |
|---|---|
| Grundschrift | 20–24 px, Zeilenhöhe 1.6, skalierbar bis 300 % |
| Kontrast | ≥ 7:1 (AAA-Aspiration) für Fließtext, ≥ 4.5:1 für große Elemente |
| Klickziele | ≥ 60 × 60 px, Abstand ≥ 12 px zwischen Zielen |
| Primäraktion | Pro Bildschirm genau **eine** große Schaltfläche („Weiter", „Los geht's") |
| Rückkehr | „Zurück" immer oben links, zusätzlich „Abbrechen" nie versteckt |
| Audio | Vorlesen-Schaltfläche neben jedem Text; Untertitel im Video immer an |
| Fehlermeldung | Nie rot/alarmierend; Formulierung: „Fast! Schau noch mal genau hin…" |

### 8.3 Screen-Konzept (siehe beigefügter Mockup)

- **Startbildschirm:** Begrüßung mit Namen, Wochenziel, 3 große Modul-Karten, Hilfe-Button.
- **Lektionsbildschirm:** Video oben (groß), Untertitel darunter, Merksatz-Karte, eine Schaltfläche „Jetzt üben".
- **Übungsbildschirm:** Aufgabenkarte groß oben, Sandbox darunter, Feedback-Zeile, „Nochmal" / „Weiter".

---

## 9. Technische Umsetzung

### 9.1 Architektur (Empfehlung)

- **PWA (Progressive Web App):** Läuft im Browser auf Tablet und PC, kein App-Store nötig, Updates automatisch, offline-fähige Übungen.
- **Frontend:** Responsive Web-Technik (z. B. React/Vue) mit großzügigem Design-System; Übungs-Sandbox als HTML5-Module.
- **Video-Layer:** YouTube IFrame API mit Kapiteln (`start`/`end`), Untertiteln (`cc_load_policy`) und Playlist-Steuerung; Quellen-Metadaten in einer kleinen Redaktions-Datenbank (CMS).
- **Lernfortschritt:** lokal gespeichert (DSGVO-freundlich, kein Konto nötig); optionaler **Familien-Code** zum Synchronisieren auf mehreren Geräten.
- **KI-Pipeline (Redaktion):** Such-Automatisierung (YouTube Data API, Mediatheken-Feeds), Transkript-Analyse (Qualitäts-/Tempo-Bewertung), Untertitel-Erzeugung & Korrektur, Vorschlag von Schnittstellen — **Freigabe immer durch Menschen**.

### 9.2 Datenschutz & Sicherheit

- Keine Kontopflicht, keine Werbung, keine Tracker von Dritten.
- Videoeinbettung nur über datenschutzfreundliche Embeds (nocookie), Einwilligung bei Bedarf.
- Übungen laufen vollständig im Browser — keine Daten kommen vom echten PC des Lernenden.

---

## 10. Betrieb & Redaktion (Content-Operations)

- **Redaktionsteam:** 1–2 Personen Kuratierung + Didaktik, gezielte Nutzer-Tests mit Senioren alle 2 Wochen.
- **Aktualisierung:** Windows-11-Änderungen (z. B. neues Startmenü) lösen einen „Revisions-Check" aller betroffenen Lektionen aus — Checkliste + Neu-Abnahme.
- **Quellenkarte pro Lektion:** zeigt Herkunft, Prüfdatum, Lizenzstatus — schafft Vertrauen und dient der Rechtssicherheit.
- **Community-Meldung:** „Dieses Video ist nicht mehr verfügbar / veraltet" — Meldung an die Redaktion, automatische Recherche neuer Kandidaten.

---

## 11. Roadmap

| Phase | Inhalt | Dauer |
|---|---|---|
| **0 · Discovery** | 10–15 Interviews mit Zielgruppe & Angehörigen, Validierung der Annahmen, Nennung von „größten Ängsten" | 4 Wochen |
| **1 · MVP** | 2 vollständige Lektionen (A3 Desktop/Startmenü, C2 Suchen) mit Sandbox-Übungen, First-User-Test | 8–10 Wochen |
| **2 · Kern** | Module A–C vollständig (26 Lektionen), Kuratierungs-Pipeline produktiv, Untertitel-Prozess | 3 Monate |
| **3 · Alltag** | Module D–F, Spaced-Repetition-System, Familien-Code, Urkunden/Export | 3 Monate |

---

## 12. Erfolgsmessung (KPIs)

| Dimension | Kennzahl |
|---|---|
| Lernen | Abschlussquote je Lektion · Erfolgsquote 1. Versuch in Übungen · Wiederholungsquote nach 7 Tagen |
| Nutzen | Selbsteinschätzung „Ich kann jetzt ___" vorher/nachher · Transfer-Check am echten PC (Foto-Checkliste) |
| Bindung | Wiedernutzung nach 7/30 Tagen · Abbruchpunkt-Analyse (welche Lektion wird abgebrochen?) |
| Zufriedenheit | Kurze „Verständlich?-Bewertung" pro Lektion (Daumen hoch/runter + Freitextoption) |

---

## 13. Risiken & offene Fragen

| Risiko / Frage | Gegenmaßnahme / Nächster Schritt |
|---|---|
| Videos verändern sich oder fallen aus (Link-Tod) | Redaktions-Monitoring, Puffer-Quellen, eigene Mini-Produktion als Backup |
| Rechtliche Unsicherheit beim „Zusammenfügen" | Rechtsberatung vor Go-live; Prinzip „Einbetten statt herunterladen" verbindlich machen |
| Zielgruppe misstraut KI-kuratierten Inhalten | Quellenkarte & menschliche Freigabe sichtbar machen; Transparenz: „Ausgewählt von [Name]" |
| Unterschiedliche Vorkenntnisse (Tablet-proficient vs. PC-Neuling) | Einstufungs-Check + zwei Einstiegspfade |
| Zu wenig Motivation ohne Begleitung | Optionale „Lern-Patenschaft" mit Angehörigen (gemeinsamer Fortschritts-Code) |

---

## 14. Nächste Schritte (Empfehlung)

1. **Zielgruppen-Interviews** durchführen (auch: Welche 3 Ängste haben alle?).
2. **1 Lektion als Klickdummy** produzieren (Video + Sandbox-Übung) und mit 5 Senioren testen.
3. **Redaktions-Checkliste (6.2)** als Arbeitsdokument verbindlich machen.
4. **Rechtliche Einschätzung** zur Video-Einbettung einholen.
5. **Technik-Spike:** PWA + YouTube-IFrame-Kapitel + Sandbox-Prototyp (1–2 Wochen).

---

*Anhang: Beigefügt ist ein interaktiver Screen-Mockup (`app-mockup.html`) mit den drei zentralen Bildschirmen (Start, Lektion, Übung) im vorgesehenen Design.*


---

## 15. Interaktives Konzept 2.0: „Dein Übungs-PC" (Windows-11-Lernumgebung)

**Leitidee:** Nach dem Video löst Ursula die Aufgabe nicht in einer abstrakten
Übungsbox, sondern in einer **nachgebauten Windows-11-Umgebung** — so nah wie
möglich am echten PC. Der Lerneffekt entsteht durch **Transfer**: Was hier
funktioniert, funktioniert dort.

### 15.1 Fenster-Metapher für jede Übung
Jede Übung läuft in einem echten Windows-11-Fenster mit Titelleiste
(App-Icon + Name + `─ □ ✕`):

| Übungstyp | Fenster-App | Warum |
|---|---|---|
| Zuordnung (A1, E1) | ⚙️ Einstellungen | Begriffe einordnen = Optionen setzen |
| Klick-Simulation (A2) | 🖥️ Übungs-PC (volle Desktop-Ansicht) | Startmenü live ausprobieren |
| Reihenfolge (B1, C1, E2) | 📁 Schritte sortieren | Wie Dateien sortieren |
| Quiz (A3, C2, D1, F1) | 🧮 Wissenscheck | Dialog-Charakter |
| Phishing (B2) | ✉️ Postfach | Echtähnliche Mail-Liste |

Über dem Fenster steht immer die **Aufgabenkarte** („🎯 Deine Aufgabe") mit dem
Szenario — plus der Hinweis „du kannst nichts kaputt machen".

### 15.2 Der Übungs-PC (Klick-Simulation)
Vollständige Windows-11-Desktop-Nachbildung:
- Bloom-Wallpaper, 5 Desktop-Symbole (Dieser PC, Dateien, Browser, Bilder, Papierkorb)
- Fenster mit Titelleiste und Notiz-Aufgabe
- Taskleiste mit Suche, Taskansicht, **Start-Logo in der Mitte**, Browser/Mail, Tray (WLAN, Lautstärke, Uhr)
- Startmenü mit Suche, 8 angehefteten Apps, Nutzerzeile „Ursula" und Power-Knopf
- Interaktionsregel: Nur der richtige Klick (Startknopf) führt zum Erfolg —
  alles andere gibt freundliches Feedback („Fast! Schau noch mal genau hin.")

### 15.3 Motivation & Easter-Eggs
- **Konfetti + Zufallslob** bei jedem Lektionsabschluss
- **⭐ Sterne** in der Kopfzeile (1 pro geschaffter Lektion)
- **Meilenstein-Toast** bei 3, 6, 9 und 11 Lektionen (+ Banner auf dem Erfolgsbildschirm)
- **🔥 Streak**: „X Tage in Folge gelernt" auf der Startseite
- **Geheimtipp-Ei**: Logo 5× antippen → Konfetti + Tipp
- **Konami-Code** (↑↑↓↓←→←→BA) → Konfetti-Regen

### 15.4 Fortschritt & Kontrolle
- Automatische Speicherung im Browser (localStorage, DSGVO-freundlich, kein Konto)
- Sichtbarer Hinweis auf der Startseite; bei gesperrtem Speicher Warnung
- **Backup als Datei** (sichern/wiederherstellen) unter ❓ Hilfe
- **Lektion zurücksetzen — erst nach zweifacher Bestätigung:**
  1. Klick auf „↻ Zurücksetzen" → Rückfrage („✓ Ja, zurücksetzen" / „Nein", Auto-Verfall nach 8 s)
  2. Erst der zweite Klick setzt tatsächlich zurück
  Ort: Übersicht (pro geschaffte Zeile) und Erfolgsbildschirm
