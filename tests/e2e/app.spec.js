// E2E-Test: jede Lektion komplett durchklicken — Video, Übung, Abschluss.
import { test, expect } from "@playwright/test";
import { readFileSync } from "node:fs";

// Zahlen kommen aus den Lerninhalten, damit neue Module die Tests nicht brechen.
const content = JSON.parse(readFileSync(new URL("../../content/modules.json", import.meta.url), "utf8"));
const MODULE_COUNT = content.modules.length;
const LESSON_TOTAL = content.modules.reduce((n, m) => n + m.lessons.length, 0);

test.beforeEach(async ({ page }) => {
  // Fortschritt pro Test zurücksetzen
  await page.addInitScript(() => localStorage.clear());
  await page.goto("/");
});

test("Startbildschirm: Begrüßung, alle Module, Fortschritt", async ({ page }) => {
  await expect(page.getByRole("heading", { name: /Guten Tag/ })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Deine Module" })).toBeVisible();
  await expect(page.locator(".module-card")).toHaveCount(MODULE_COUNT);
  await expect(page.locator(".help-fab")).toBeVisible();
});

test("Modul A: Lektionsliste mit 3 Lektionen", async ({ page }) => {
  await page.locator(".module-card").first().click();
  await expect(page).toHaveURL(/#\/module\/A/);
  await expect(page.locator(".lesson-row")).toHaveCount(3);
  await expect(page.getByText("Was ist eigentlich der Desktop?")).toBeVisible();
});

test("Lektion A1 (Zuordnung): Paare verbinden → Abschluss", async ({ page }) => {
  await page.goto("#/lesson/A1");
  await expect(page.getByRole("heading", { name: /Desktop/ })).toBeVisible();
  // Merksatz sichtbar
  await expect(page.locator(".merksatz")).toContainText("Doppelklick");
  // Video-Platzhalter sichtbar, Klick öffnet Embed
  await expect(page.locator(".video-placeholder")).toBeVisible();
  await page.locator(".vp-play").click();
  await expect(page.locator(".video-frame iframe")).toHaveAttribute("src", /youtube-nocookie\.com\/embed\/XE_F-k8elZM/);

  // Alle 4 Paare lösen
  const pairs = [
    ["Taskleiste", "Die Leiste ganz unten"],
    ["Desktop", "Die große Fläche mit den Symbolen"],
    ["Doppelklick", "Zwei schnelle Klicks hintereinander"],
    ["Fenster", "Ein aufgeklapptes Programm"],
  ];
  for (const [left, right] of pairs) {
    await page.locator(".match-item", { hasText: left }).first().click();
    await page.locator(".match-item", { hasText: right }).first().click();
  }
  await expect(page.getByText(/Super! Du kennst jetzt/)).toBeVisible();
  await page.getByRole("button", { name: /Lektion abschließen/ }).click();
  await expect(page.getByRole("heading", { name: /Geschafft/ })).toBeVisible();
  await expect(page.locator(".certificate")).toContainText("Was ist eigentlich der Desktop?");
});

test("Lektion A2 (Klick-Simulation): Startmenü öffnen", async ({ page }) => {
  await page.goto("#/lesson/A2");
  await expect(page.locator(".sandbox")).toBeVisible();
  await expect(page.locator(".start-glow")).toBeVisible();
  // Fehlversuch zuerst
  await page.locator(".tb-icon").first().click();
  await expect(page.locator(".feedback.err")).toContainText(/Fast!/);
  // Richtiger Klick
  await page.locator(".start-button").click();
  await expect(page.locator(".start-menu")).toHaveClass(/open/);
  await expect(page.getByText(/Richtig! Das ist das Startmenü/)).toBeVisible();
  // Kurz warten, bis der Abschluss-Button erscheint, dann klicken
  await page.getByRole("button", { name: /Lektion abschließen/ }).click({ timeout: 10_000 });
  await expect(page.getByRole("heading", { name: /Geschafft/ })).toBeVisible();
});

test("Lektion A3 (Quiz): 2 Fragen richtig beantworten", async ({ page }) => {
  await page.goto("#/lesson/A3");
  await expect(page.getByText(/Frage 1 von 2/)).toBeVisible();
  // Frage 1: erste Option ist korrekt
  await page.locator(".quiz-opt").first().click();
  await expect(page.locator(".feedback.ok")).toBeVisible();
  await page.getByRole("button", { name: /Nächste Frage/ }).click();
  // Frage 2: zweite Option korrekt
  await page.locator(".quiz-opt").nth(1).click();
  await expect(page.locator(".feedback.ok")).toBeVisible();
  await page.getByRole("button", { name: /Weiter/ }).click();
  await page.getByRole("button", { name: /Lektion abschließen/ }).click();
  await expect(page.getByRole("heading", { name: /Geschafft/ })).toBeVisible();
});

// Reihenfolge per UI-Klicks sortieren (konvergente Strategie: Element von oben nach unten einsetzen)
async function sortOrderList(page, correctLabels) {
  const items = page.locator(".order-item");
  const n = await items.count();
  for (let target = 0; target < n; target++) {
    let current = -1;
    for (let i = 0; i < n; i++) {
      const label = (await items.nth(i).locator(".oi-label").textContent()).trim();
      if (label === correctLabels[target]) {
        current = i;
        break;
      }
    }
    while (current > target) {
      await items.nth(current).locator(".oi-btn").first().click(); // ↑
      current--;
    }
  }
}

test("Lektion B1 (Reihenfolge): Suchschritte sortieren", async ({ page }) => {
  await page.goto("#/lesson/B1");
  await expect(page.locator(".order-item")).toHaveCount(5);
  await sortOrderList(page, [
    "Browser öffnen",
    "In die Suchleiste klicken",
    "Suchbegriff eintippen",
    "Enter drücken",
    "Ein Ergebnis auswählen",
  ]);
  await page.getByRole("button", { name: /prüfen/ }).click();
  await expect(page.locator(".feedback.ok")).toBeVisible();
  await page.getByRole("button", { name: /Lektion abschließen/ }).click();
  await expect(page.getByRole("heading", { name: /Geschafft/ })).toBeVisible();
});

test("Lektion B2 (Phishing): beide gefährlichen Mails finden", async ({ page }) => {
  await page.goto("#/lesson/B2");
  await expect(page.locator(".mail-card")).toHaveCount(4);
  // Sichere Mail zuerst → Fehler-Feedback
  await page.locator(".mail-card").first().click();
  await expect(page.locator(".feedback.err")).toBeVisible();
  // Gefährliche Mails
  await page.locator(".mail-card").nth(1).click();
  await expect(page.locator(".mail-card").nth(1)).toHaveClass(/revealed-danger/);
  await expect(page.locator(".mail-card").nth(1)).toContainText(/Gefährlich!/);
  await page.locator(".mail-card").nth(3).click();
  await expect(page.locator(".mail-card").nth(3)).toHaveClass(/revealed-danger/);
  // Abschluss (da 1 Fehlversuch: finishWithHints → success)
  await expect(page.getByRole("button", { name: /Lektion abschließen/ })).toBeVisible();
  await page.getByRole("button", { name: /Lektion abschließen/ }).click();
  await expect(page.getByRole("heading", { name: /Geschafft/ })).toBeVisible();
});

test("Lektion C1 (Reihenfolge E-Mail): Schritte prüfen", async ({ page }) => {
  await page.goto("#/lesson/C1");
  await expect(page.locator(".order-item")).toHaveCount(4);
  await sortOrderList(page, [
    "Empfänger-Adresse eintragen",
    "Betreff schreiben",
    "Nachricht texten",
    "Auf „Senden“ klicken",
  ]);
  await page.getByRole("button", { name: /prüfen/ }).click();
  await expect(page.locator(".feedback.ok")).toBeVisible();
  await page.getByRole("button", { name: /Lektion abschließen/ }).click();
  await expect(page.getByRole("heading", { name: /Geschafft/ })).toBeVisible();
});

test("Lektion C2 (Quiz Anhang): beide Fragen richtig", async ({ page }) => {
  await page.goto("#/lesson/C2");
  await page.locator(".quiz-opt").first().click(); // Büroklammer
  await expect(page.locator(".feedback.ok")).toBeVisible();
  await page.getByRole("button", { name: /Nächste Frage/ }).click();
  await page.locator(".quiz-opt").first().click(); // nach Klick auf Büroklammer
  await expect(page.locator(".feedback.ok")).toBeVisible();
  await page.getByRole("button", { name: /Weiter/ }).click();
  await page.getByRole("button", { name: /Lektion abschließen/ }).click();
  await expect(page.getByRole("heading", { name: /Geschafft/ })).toBeVisible();
});

test("Fortschritt: nach Abschluss auf Startseite sichtbar (persistiert)", async ({ page }) => {
  await page.goto("#/lesson/A3");
  await page.locator(".quiz-opt").first().click();
  await page.getByRole("button", { name: /Nächste Frage/ }).click();
  await page.locator(".quiz-opt").nth(1).click();
  await page.getByRole("button", { name: /Weiter/ }).click();
  await page.getByRole("button", { name: /Lektion abschließen/ }).click();
  await expect(page.getByRole("heading", { name: /Geschafft/ })).toBeVisible();

  await page.goto("#/home");
  await expect(page.locator(".progress-label").first()).toContainText(`1 von ${LESSON_TOTAL}`);
  await expect(page.locator(".top-progress .tp-text")).toContainText(`1/${LESSON_TOTAL}`);
  // Modul A zeigt 1 von 3
  await expect(page.locator(".module-card").first()).toContainText("1 von 3 Lektionen");
});

test("Modul D, E, F: Lektionen sichtbar und Module durchlaufbar", async ({ page }) => {
  for (const [modId, count] of [["D", 1], ["E", 2], ["F", 1]]) {
    await page.goto(`#/module/${modId}`);
    await expect(page.locator(".lesson-row")).toHaveCount(count);
  }
});

test("Lektion D1 (Quiz Passwörter): zwei Fragen richtig", async ({ page }) => {
  await page.goto("#/lesson/D1");
  await expect(page.locator(".merksatz")).toContainText("Geburtstag");
  await page.locator(".vp-play").click();
  await expect(page.locator(".video-frame iframe")).toHaveAttribute("src", /youtube-nocookie\.com\/embed\/e9EcVyHxtBU/);
  await page.locator(".quiz-opt").nth(1).click(); // MeinGartenHat3Apfelbaeume!
  await expect(page.locator(".feedback.ok")).toBeVisible();
  await page.getByRole("button", { name: /Nächste Frage/ }).click();
  await page.locator(".quiz-opt").nth(1).click(); // eigenes Passwort pro Konto
  await expect(page.locator(".feedback.ok")).toBeVisible();
  await page.getByRole("button", { name: /Weiter/ }).click();
  await page.getByRole("button", { name: /Lektion abschließen/ }).click();
  await expect(page.getByRole("heading", { name: /Geschafft/ })).toBeVisible();
  await expect(page.locator(".certificate")).toContainText("Starke Passwörter");
});

test("Lektion E1 (Zuordnung Weiterleiten/CC/BCC): alle Paare", async ({ page }) => {
  await page.goto("#/lesson/E1");
  await expect(page.locator(".video-placeholder")).toBeVisible();
  const pairs = [
    ["Weiterleiten", "Die Mail mit Anhang an neue Personen schicken"],
    ["CC", "Eine Kopie – alle Empfänger sehen die Adressen"],
    ["BCC", "Blindkopie – die Adressen bleiben für andere unsichtbar"],
    ["Anhang", "Eine Datei, die mit der Mail mitgeschickt wird"],
  ];
  for (const [left, right] of pairs) {
    await page.locator(".match-item", { hasText: left }).first().click();
    await page.locator(".match-item", { hasText: right }).first().click();
  }
  await expect(page.getByText(/Richtig! Du weißt jetzt, wann du CC/)).toBeVisible();
  await page.getByRole("button", { name: /Lektion abschließen/ }).click();
  await expect(page.getByRole("heading", { name: /Geschafft/ })).toBeVisible();
});

test("Lektion E2 (Reihenfolge Foto senden): Schritte in richtiger Reihenfolge", async ({ page }) => {
  await page.goto("#/lesson/E2");
  await expect(page.locator(".order-item")).toHaveCount(5);
  await sortOrderList(page, [
    "WhatsApp öffnen und die Person im Chat antippen",
    "Das Plus-Zeichen neben dem Textfeld antippen",
    "„Fotos“ auswählen",
    "Das gewünschte Foto antippen",
    "Auf den Senden-Pfeil tippen",
  ]);
  await page.getByRole("button", { name: /prüfen/ }).click();
  await expect(page.locator(".feedback.ok")).toBeVisible();
  await page.getByRole("button", { name: /Lektion abschließen/ }).click();
  await expect(page.getByRole("heading", { name: /Geschafft/ })).toBeVisible();
});

test("Lektion F1 (Quiz Online-Banking): Anruf-Betrug erkennen", async ({ page }) => {
  await page.goto("#/lesson/F1");
  await page.locator(".quiz-opt").nth(1).click(); // Auflegen & Rückruf über Kartennummer
  await expect(page.locator(".feedback.ok")).toBeVisible();
  await page.getByRole("button", { name: /Nächste Frage/ }).click();
  await page.locator(".quiz-opt").nth(1).click(); // Abbrechen und nachfragen
  await expect(page.locator(".feedback.ok")).toBeVisible();
  await page.getByRole("button", { name: /Weiter/ }).click();
  await page.getByRole("button", { name: /Lektion abschließen/ }).click();
  await expect(page.getByRole("heading", { name: /Geschafft/ })).toBeVisible();
});

test("Hilfe-Panel öffnen und schließen", async ({ page }) => {
  await page.locator(".help-fab").click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect(page.getByText(/nichts kaputt machen/)).toBeVisible();
  await page.getByRole("button", { name: /Verstanden/ }).click();
  await expect(page.getByRole("dialog")).toBeHidden();
});

test("Vorlesen-Button existiert und ist anklickbar", async ({ page }) => {
  await page.goto("#/lesson/A1");
  const readBtn = page.getByRole("button", { name: /Vorlesen/ });
  await expect(readBtn).toBeVisible();
  await readBtn.click(); // darf nicht crashen (SpeechSynthesis evtl. nicht verfügbar)
});

test("Keine Konsolenfehler beim Durchklicken der App", async ({ page }) => {
  const errors = [];
  page.on("pageerror", (err) => errors.push(err.message));
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });
  await page.goto("/");
  await page.locator(".module-card").first().click();
  await page.locator(".lesson-row").first().click();
  await page.goto("#/lesson/B2");
  await page.goto("#/home");
  // YouTube-Embed-Fehler etc. rausfiltern (externe Ressourcen)
  const relevant = errors.filter(
    (e) => !/youtube|googlevideo|favicon/i.test(e)
  );
  expect(relevant).toEqual([]);
});
