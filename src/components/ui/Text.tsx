import type { ReactNode } from "react";

/** Upper-case label above a heading. */
export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`text-small font-bold uppercase ${className}`}>{children}</p>;
}

/** Serif heading: `display` for page titles, `title` for sections. "\n" marks the mockup's line breaks. */
export function SerifHeading({
  text,
  size = "title",
  as: Tag = "h2",
  className = "",
}: {
  text: string;
  size?: "display" | "title";
  as?: "h1" | "h2" | "h3";
  className?: string;
}) {
  return (
    <Tag className={`font-serif ${size === "display" ? "text-display" : "text-title"} ${className}`}>
      {text.split("\n").map((line, i, arr) => (
        <span key={i}>
          {line}
          {i < arr.length - 1 && <br className="hidden lg:inline" />}
          {i < arr.length - 1 && <span className="lg:hidden"> </span>}
        </span>
      ))}
    </Tag>
  );
}

/** Short note placed to the right of a section title. */
export function SideNote({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`max-w-[320px] ${className}`}>{children}</p>;
}

/** Tone → background/text classes for tinted blocks. */
export const toneClass = {
  lavender: "bg-lavender text-ink",
  sand: "bg-sand text-ink",
  grey: "bg-grey text-ink",
  purple: "bg-purple text-cream",
  dark: "bg-night text-cream",
  cream: "bg-cream text-ink",
} as const;
