import { site } from "@/content/site";

/**
 * Build a mailto: link to the site contact address with an optional subject.
 * Without a mailbox it leads to the Contact page instead.
 */
export function mailto(subject?: string): string {
  if (!site.contactEmail) return "/contact/";
  const base = `mailto:${site.contactEmail}`;
  if (!subject) return base;
  return `${base}?subject=${encodeURIComponent(`[${site.name}] ${subject}`)}`;
}
