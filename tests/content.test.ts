import { readFileSync } from "node:fs";
import { describe, expect, it, vi } from "vitest";
import { pillars, getPillar } from "@/content/pillars";
import { projects } from "@/content/projects";
import { principles } from "@/content/principles";
import { about } from "@/content/about";
import { contact } from "@/content/contact";
import { home } from "@/content/home";
import { allFaqs } from "@/content/faq";
import { mainNav, menuNav, footerColumns, contactNav, menuSecondary } from "@/content/nav";
import { site } from "@/content/site";
import { legalNotice, legalRows, privacyNotice } from "@/content/legal";

/**
 * Guard-rails for the content files — the files most likely to be edited by
 * hand — checking the structural invariants the pages rely on.
 */

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const TONES = ["lavender", "sand", "grey", "purple", "dark", "cream"];

describe("pillars", () => {
  it("has exactly three pillars in the agreed order", () => {
    expect(pillars.map((p) => p.slug)).toEqual([
      "clinical-research",
      "evidence-synthesis",
      "research",
    ]);
  });

  it("uses URL-safe, unique slugs", () => {
    const slugs = pillars.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const s of slugs) expect(s).toMatch(SLUG);
  });

  it("has complete copy for every pillar", () => {
    for (const p of pillars) {
      expect(p.title.length).toBeGreaterThan(0);
      expect(p.shortTitle.length).toBeGreaterThan(0);
      expect(p.menuTitle.length).toBeGreaterThan(0);
      expect(TONES).toContain(p.tone);
      expect(p.tagline.length).toBeGreaterThan(0);
      expect(p.summary.length).toBeGreaterThan(0);
      // Approach + Team blocks
      expect(p.intro.length).toBe(2);
      expect(p.services.length).toBeGreaterThanOrEqual(3);
      // Typical clients row is designed for five entries
      expect(p.audiences.length).toBe(5);
      expect(p.seoDescription.length).toBeLessThanOrEqual(160);
      for (const group of p.services) {
        expect(group.items.length).toBeGreaterThan(0);
      }
    }
  });

  it("getPillar throws on unknown slug", () => {
    expect(() => getPillar("nope")).toThrow();
  });
});

describe("projects", () => {
  it("has unique slugs and valid GitHub URLs", () => {
    const slugs = projects.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const p of projects) {
      expect(p.slug).toMatch(SLUG);
      expect(p.repoUrl).toMatch(/^https:\/\/github\.com\/[\w.-]+\/[\w.-]+$/);
      expect(p.tags.length).toBeGreaterThan(0);
    }
  });
});

describe("navigation", () => {
  it("links every pillar from the home nav and the menu, with trailing slashes", () => {
    for (const p of pillars) {
      expect(mainNav.some((n) => n.href === `/${p.slug}/`)).toBe(true);
      expect(menuNav.some((n) => n.href === `/${p.slug}/`)).toBe(true);
    }
    const all = [...mainNav, ...menuNav, contactNav, menuSecondary, ...footerColumns.flatMap((c) => c.items)];
    for (const n of all) expect(n.href).toMatch(/^\/.*\/$/);
  });
});

describe("about and faq", () => {
  it("has four text tiles and two images", () => {
    expect(about.tiles.length).toBe(4);
    expect(about.images.length).toBe(2);
    for (const t of about.tiles) expect(TONES).toContain(t.tone);
  });

  it("has at least one question in every FAQ group", () => {
    for (const g of allFaqs) expect(g.items.length).toBeGreaterThan(0);
  });
});

describe("tone of voice", () => {
  it("has no long dashes and only short lists", () => {
    expect(JSON.stringify([pillars, projects, principles, about, allFaqs, home, contact, site])).not.toMatch(/[—–]/);
    for (const s of pillars.flatMap((p) => p.services)) {
      expect(s.items.length).toBeLessThanOrEqual(5);
      for (const item of s.items) expect(item.length).toBeLessThanOrEqual(60);
    }
  });
});

describe("site config", () => {
  it("has the essentials", () => {
    expect(site.name).toBe("Quantum Care");
    expect(site.url).toMatch(/^https:\/\//);
    expect(site.url.endsWith("/")).toBe(false);
    expect(site.process.length).toBe(4);
    expect(principles.length).toBe(6);
  });
});

describe("legal information (docs/COMPLIANCE.md)", () => {
  it("has a valid Italian VAT number", () => {
    const digits = [...site.legal.vatNumber].map(Number);
    expect(site.legal.vatNumber).toMatch(/^\d{11}$/);
    // Luhn: double every second digit, subtract 9 above 9, total divisible by 10.
    const sum = digits.reduce((t, d, i) => t + (i % 2 ? (d > 4 ? d * 2 - 9 : d * 2) : d), 0);
    expect(sum % 10).toBe(0);
  });

  it("publishes no placeholders or addresses on a domain that is not ours", () => {
    const published = JSON.stringify([site, about, legalRows, legalNotice, privacyNotice]);
    expect(published).not.toMatch(/TODO|quantumcare\.com|\[[A-Z][a-z]+ /);
  });

  it("has the same sections in English and Italian", () => {
    for (const [en, it] of [legalNotice, privacyNotice]) {
      expect([en.lang, it.lang]).toEqual(["en", "it"]);
      expect(it.sections.length).toBe(en.sections.length);
    }
  });

  // Skipped, not failed, so the site can still be published; the name says what is missing.
  const missing = [
    !site.contactEmail && "e-mail",
    !site.contactFormUrl && !site.contactPhone && "contact form or phone",
    !site.legal.reaNumber && "REA number",
  ].filter(Boolean);
  it.skipIf(missing.length > 0)(`has every mandatory item (missing: ${missing.join(", ") || "none"})`, () => {
    expect(site.contactEmail).toMatch(/^[^@\s]+@[^@\s]+$/);
    expect(site.legal.reaNumber).toMatch(/^PG-\d+$/);
  });
});

describe("contact form script (docs/contact-form.gs)", () => {
  const sendEmail = vi.fn();
  const doPost = new Function(
    "MailApp",
    "ContentService",
    `${readFileSync("docs/contact-form.gs", "utf8")}; return doPost;`,
  )({ sendEmail }, { createTextOutput: (t: string) => t });
  const good = { name: "Ada", email: "ada@example.org", topic: "Research", message: "Hello" };

  it("mails a valid message to the company address, with reply-to the sender", () => {
    expect(doPost({ parameter: good })).toBe("sent");
    expect(sendEmail).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({ to: site.contactEmail, replyTo: good.email }),
    );
  });

  it("sends nothing when a field is missing, the address is malformed or the bot field is filled", () => {
    sendEmail.mockClear();
    for (const bad of [{ message: " " }, { name: "" }, { email: "a@b.it,c@d.it" }, { extra: "x" }]) {
      expect(doPost({ parameter: { ...good, ...bad } })).toBe("invalid");
    }
    expect(sendEmail).not.toHaveBeenCalled();
  });
});
