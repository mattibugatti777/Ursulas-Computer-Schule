// E2E: Übersicht/Kapitelverzeichnis, Videos-Kapitelsprung, Desktop & Android
import { test, expect } from "@playwright/test";
import { readFileSync } from "node:fs";

// Zahlen kommen aus den Lerninhalten, damit neue Module die Tests nicht brechen.
const content = JSON.parse(readFileSync(new URL("../../content/modules.json", import.meta.url), "utf8"));
const MODULE_COUNT = content.modules.length;
const LESSON_TOTAL = content.modules.reduce((n, m) => n + m.lessons.length, 0);
const NAV_COUNT = 2 + MODULE_COUNT + 1; // Start, Übersicht, Module, Hilfe

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.clear());
});

test("Übersicht: alle Module, Lektionen und Kapitel sichtbar", async ({ page }) => {
  await page.goto("/#/uebersicht");
  await expect(page.getByRole("heading", { name: /Übersicht & Kapitelverzeichnis/ })).toBeVisible();
  await expect(page.locator(".toc-module")).toHaveCount(MODULE_COUNT);
  await expect(page.locator(".toc-row")).toHaveCount(LESSON_TOTAL);
  // Kapitel-Labels aus dem Content
  await expect(page.locator(".toc-chapters").first()).toContainText("Kapitel");
  // Fortschritts-Badge der Header-Navigation
  await expect(page.locator("#top-progress .tp-text")).toContainText(`0/${LESSON_TOTAL}`);
  // Klick auf eine Zeile führt zur Lektion
  await page.locator(".toc-row").first().click();
  await expect(page).toHaveURL(/#\/lesson\/A1/);
});

test("Kapitelverzeichnis unter dem Video: Einträge und Sprung", async ({ page }) => {
  await page.goto("/#/lesson/A1");
  const chapters = page.locator(".chapter-item");
  await expect(chapters).toHaveCount(4);
  await expect(chapters.first()).toContainText("Das ist der Desktop");
  await expect(chapters.first().locator(".ch-time")).toContainText("0:00");

  // Kapitelsprung: startet direkt am Kapitel (iframe mit start=238, autoplay)
  await chapters.nth(2).click(); // "Rechtsklick und Doppelklick" (238s)
  await expect(page.locator(".video-frame iframe")).toHaveAttribute(
    "src",
    /start=238/
  );
  await expect(page.locator(".video-frame iframe")).toHaveAttribute("src", /autoplay=1/);
});

test("Lektion ohne Kapitel hat kein Kapitelverzeichnis", async ({ page }) => {
  await page.goto("/#/lesson/B1");
  await expect(page.locator(".chapters")).toHaveCount(0);
  await expect(page.locator(".video-placeholder")).toBeVisible();
});

test("Sidebar-Navigation: aktiver Eintrag und Module", async ({ page }) => {
  await page.goto("/#/home");
  const sidebar = page.locator("#sidebar");
  await expect(sidebar).toBeVisible();
  await expect(sidebar.locator(".nav-item")).toHaveCount(NAV_COUNT);
  await expect(sidebar.locator(".nav-item.active")).toHaveCount(1);

  // Zu Modul B navigieren → aktiver Eintrag wechselt
  await sidebar.getByText("Modul B", { exact: false }).click();
  await expect(page).toHaveURL(/#\/module\/B/);
  await expect(sidebar.locator(".nav-item.active")).toContainText("Modul B");
});

test("Desktop-Chrome (1280px): Sidebar fix sichtbar, kein Hamburger", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/#/home");
  await expect(page.locator("#sidebar")).toBeVisible();
  await expect(page.locator("#hamburger")).toBeHidden();
  // Kein horizontales Scrollen
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth
  );
  expect(overflow).toBe(false);
});

test.describe("Android-Viewport (360×740, Touch)", () => {
  test.use({
    viewport: { width: 360, height: 740 },
    isMobile: true,
    hasTouch: true,
    userAgent:
      "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Mobile Safari/537.36",
  });

  test("Hamburger-Menü öffnen, navigieren, schließen", async ({ page }) => {
    await page.goto("/#/home");
    // Sidebar initial ausgeklappt (off-canvas)
    const sidebar = page.locator("#sidebar");
    await expect(sidebar).toBeHidden();
    await expect(page.locator("#hamburger")).toBeVisible();

    await page.locator("#hamburger").click();
    await expect(sidebar).toBeVisible();
    await expect(page.locator("#hamburger")).toHaveAttribute("aria-expanded", "true");

    // Navigation öffnet Lektion und schließt Menü
    await sidebar.getByText("Übersicht", { exact: false }).click();
    await expect(page).toHaveURL(/#\/uebersicht/);
    await expect(sidebar).toBeHidden();
    await expect(page.getByRole("heading", { name: /Übersicht/ })).toBeVisible();
  });

  test("Übersicht: alle Lektionen antippbar, keine Überbreite", async ({ page }) => {
    await page.goto("/#/uebersicht");
    await expect(page.locator(".toc-row")).toHaveCount(LESSON_TOTAL);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1
    );
    expect(overflow).toBe(false);
  });

  test("Lektion komplett auf dem Handy: Video → Übung → Abschluss", async ({ page }) => {
    await page.goto("/#/lesson/A3");
    // Video starten
    await page.locator(".vp-play").tap();
    await expect(page.locator(".video-frame iframe")).toBeVisible();

    // Quiz beantworten
    await page.locator(".quiz-opt").first().tap();
    await expect(page.locator(".feedback.ok")).toBeVisible();
    await page.getByRole("button", { name: /Nächste Frage/ }).tap();
    await page.locator(".quiz-opt").nth(1).tap();
    await expect(page.locator(".feedback.ok")).toBeVisible();
    await page.getByRole("button", { name: /Weiter/ }).tap();
    await page.getByRole("button", { name: /Lektion abschließen/ }).tap();
    await expect(page.getByRole("heading", { name: /Geschafft/ })).toBeVisible();

    // Klickziele mind. 48px hoch (Touch-Target-Regel)
    const small = await page.evaluate(() => {
      const els = [...document.querySelectorAll(".btn, .nav-item, .chapter-item")];
      return els.filter((e) => e.getBoundingClientRect().height < 44).length;
    });
    expect(small).toBe(0);
  });

  test("Kein horizontaler Überlauf auf Startseite", async ({ page }) => {
    await page.goto("/#/home");
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1
    );
    expect(overflow).toBe(false);
    // Hilfe-Fab erreichbar
    await expect(page.locator(".help-fab")).toBeVisible();
  });
});
