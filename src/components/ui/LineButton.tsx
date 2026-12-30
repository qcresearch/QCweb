import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight } from "@/components/brand/icons";

/**
 * The mockup's button: a bold label between two rules with a ↗ arrow at the
 * right end. As designed, rules are cream on cards and lavender on purple.
 */
export function LineButton({
  href,
  children,
  rule = "border-cream",
}: {
  href: string;
  children: ReactNode;
  rule?: "border-cream" | "border-lavender" | "border-purple";
}) {
  const inner = (
    <>
      <span className="text-lead font-bold">{children}</span>
      <ArrowUpRight className="size-[18px] shrink-0 transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" />
    </>
  );
  const cls = `group flex w-full items-center justify-between gap-4 border-y-[4px] py-[6px] ${rule}`;
  const external = /^(https?:|mailto:)/.test(href);
  if (external) {
    return (
      <a
        href={href}
        className={cls}
        {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}
