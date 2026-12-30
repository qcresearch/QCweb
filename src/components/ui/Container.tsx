import type { ReactNode } from "react";

/** Page-width wrapper: centred, with the same `edge` padding on both sides. */
export function Container({
  children,
  className = "",
  as: Tag = "div",
  id,
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "section" | "header" | "footer" | "nav";
  id?: string;
}) {
  return (
    <Tag id={id} className={`w-full px-edge ${className}`}>
      {children}
    </Tag>
  );
}
