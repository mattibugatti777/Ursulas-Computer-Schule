// E2E: Fortschritt speichern (localStorage), Lektionen mit Doppelbestätigung
// zurücksetzen, Sterne-Badge und Motivations-Ostereier.
import { test, expect } from "@playwright/test";
import { readFileSync } from "node:fs";

const content = JSON.parse(readFileSync(new URL("../../content/modules.json", import.meta.url), "utf8"));
const LESSON_TOTAL = content.modules.reduce((n, m) => n + m.lessons.length, 0);

// Fortschritt vor dem Laden der App setzen
function seed(page, doneLessons) {
  return page.addInitScript((payload) => {
    localStorage.setItem(
      "ucs8-progress-v1",
      JSON.stringify({ doneLessons: payload, lastLesson: payload[0] ?? null, visits: [] })
    );
  }, doneLessons);
}

test("Fortschritt bleibt nach Neuladen im Browser erhalten", async ({ page }) => {
  await seed(page, ["A1"]);
  await page.goto("/");
  await expect(page.locator("#top-progress .tp-text")).toContainText(`1/${LESSON_TOTAL}`);
  await expect(page.locator(".week-card")).toContainText(`1 von ${LESSON_TOTAL}`);
  await expect(page.locator(".persist-note")).toContainText(/automatisch in diesem Browser/);

  // Echtes Neuladen → Fortschritt noch da
  await page.reload();
  await expect(page.locator("#top-progress .tp-text")).toContainText(`1/${LESSON_TOTAL}`);
  await expect(page.locator(".tp-stars")).toHaveText("⭐ 1");
});

test("Übersicht: Lektion erst nach zweiter Bestätigung zurücksetzen", async ({ page }) => {
  await seed(page, ["A1"]);
  await page.goto("#/uebersicht");
  await expect(page.locator("#top-progress .tp-text")).toContainText(`1/${LESSON_TOTAL}`);

  const row = page.locator(".toc-row", { hasText: "A1" }).first();
  await expect(row).toHaveClass(/done/);

  // 1. Klick: Bestätigung einfordern — noch nichts passiert
  await row.locator(".btn-reset").click();
  await expect(row.locator(".btn-reset-confirm")).toBeVisible();
  await expect(row).toHaveClass(/done/);
  await expect(page.locator("#top-progress .tp-text")).toContainText(`1/${LESSON_TOTAL}`);

  // Abbrechen stellt den Ursprungszustand wieder her
  await row.locator(".btn-reset-cancel").click();
  await expect(row.locator(".btn-reset")).toBeVisible();
  await expect(row).toHaveClass(/done/);

  // 2. Klick-Folge: erneut armieren, dann bestätigen → zurückgesetzt
  await row.locator(".btn-reset").click();
  await row.locator(".btn-reset-confirm").click();
  await expect(row).not.toHaveClass(/done/);
  await expect(page.locator("#top-progress .tp-text")).toContainText(`0/${LESSON_TOTAL}`);
  await expect(page.locator(".toast")).toContainText(/zurückgesetzt|frisch/);
});

test("Erfolgsbildschirm: Reset der Lektion mit Doppelbestätigung", async ({ page }) => {
  await page.goto("#/lesson/A1");
  // Zuordnung lösen wie in app.spec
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
  await page.getByRole("button", { name: /Lektion abschließen/ }).click();
  await expect(page.getByRole("heading", { name: /Geschafft/ })).toBeVisible();
  await expect(page.locator("#top-progress .tp-text")).toContainText(`1/${LESSON_TOTAL}`);
  await expect(page.locator(".ss-praise")).toBeVisible(); // Motivationslob

  // 1. Klick: nach Bestätigung fragen
  await page.locator(".ss-reset .btn-reset").click();
  await expect(page.locator(".ss-reset .btn-reset-confirm")).toBeVisible();
  await expect(page.locator("#top-progress .tp-text")).toContainText(`1/${LESSON_TOTAL}`);

  // 2. Klick: wirklich zurücksetzen → frische Lektion
  await page.locator(".ss-reset .btn-reset-confirm").click();
  await expect(page.getByRole("heading", { name: /Was ist eigentlich der Desktop/ })).toBeVisible();
  await expect(page.locator("#top-progress .tp-text")).toContainText(`0/${LESSON_TOTAL}`);
});

test("Sterne-Badge und Logo-Osterei (5× tippen)", async ({ page }) => {
  await seed(page, ["A1", "B1"]);
  await page.goto("/");
  await expect(page.locator(".tp-stars")).toHaveText(`⭐ 2`);

  for (let i = 0; i < 5; i += 1) {
    await page.locator(".brand-logo").click();
  }
  await expect(page.locator(".toast").last()).toContainText(/Geheimtipp/);
});
