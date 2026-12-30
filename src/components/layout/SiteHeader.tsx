"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { contactNav, mainNav, menuNav, menuSecondary } from "@/content/nav";
import { QMark } from "@/components/brand/QMark";
import { Wordmark } from "@/components/brand/Wordmark";
import { CloseIcon, HamburgerIcon } from "@/components/brand/icons";
import { Container } from "@/components/ui/Container";

/**
 * Site header, two variants as designed:
 *  - home:  Q mark · horizontal lower-case nav · "contact" button
 *  - inner: hamburger · centred wordmark · "contact" button
 * Both open the full-screen lavender menu (the home nav collapses into it on
 * narrow screens).
 */
export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const contactButton = (
    <Link
      href={contactNav.href}
      className="flex h-10 items-center bg-purple px-5 text-cream transition-opacity hover:opacity-90"
    >
      {contactNav.label}
    </Link>
  );

  const menuButton = (
    <button
      type="button"
      onClick={() => setOpen(true)}
      aria-label="Open menu"
      aria-expanded={open}
      className="flex h-11 cursor-pointer items-center text-ink"
    >
      <HamburgerIcon className="h-6 w-7" />
    </button>
  );

  return (
    <>
      <header className="relative z-30">
        <Container className="flex h-24 items-center justify-between">
          {isHome ? (
            <>
              <Link href="/" aria-label="Quantum Care — home" className="text-ink">
                <QMark className="h-11 w-auto" />
              </Link>
              <nav aria-label="Main" className="flex items-center gap-[clamp(1.5rem,3vw,3rem)] max-lg:hidden">
                {mainNav.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="text-ink transition-opacity hover:opacity-70"
                  >
                    {item.label}
                  </Link>
                ))}
                {contactButton}
              </nav>
              <div className="flex items-center gap-4 lg:hidden">
                {contactButton}
                {menuButton}
              </div>
            </>
          ) : (
            <>
              {menuButton}
              <Link href="/" className="absolute left-1/2 -translate-x-1/2 text-ink">
                <Wordmark className="h-8 w-auto max-sm:h-6" />
              </Link>
              <div className="max-sm:hidden">{contactButton}</div>
            </>
          )}
        </Container>
      </header>

      {/* Full-screen menu overlay */}
      <div
        className={`fixed inset-0 z-50 overflow-y-auto bg-lavender text-ink transition-opacity duration-200 ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        inert={!open}
      >
        <Container className="relative">
          <div className="flex h-24 items-center">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="flex cursor-pointer items-center gap-4"
              aria-label="Close menu"
            >
              <CloseIcon className="size-7" />
              close
            </button>
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className="absolute left-1/2 top-[26px] -translate-x-1/2"
              aria-label="Quantum Care — home"
            >
              <QMark className="h-11 w-auto" />
            </Link>
          </div>
          <nav aria-label="Menu" className="pb-16 pt-[clamp(2rem,10svh,7rem)]">
            <ul className="border-t-[6px] border-cream">
              {menuNav.map((item) => (
                <li key={item.href} className="border-b-[6px] border-cream">
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block py-3 font-serif text-display transition-opacity hover:opacity-70"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href={menuSecondary.href}
              onClick={() => setOpen(false)}
              className="mt-6 inline-block text-lead font-bold hover:opacity-70"
            >
              {menuSecondary.label}
            </Link>
          </nav>
        </Container>
      </div>
    </>
  );
}
