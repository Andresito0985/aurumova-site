import { type ReactNode } from "react";

type HeadlineRevealProps = {
  children: ReactNode;
  /** Kept for compatibility with existing call sites; the reveal is static. */
  y?: number;
  /** Kept for compatibility with existing call sites; the reveal is static. */
  delay?: number;
  /** Kept for compatibility with existing call sites; the reveal is static. */
  onMount?: boolean;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p" | "div" | "span";
};

/**
 * Headline wrapper. The word-by-word reveal was already disabled (hidden and
 * shown states were identical), and it hid the real text behind an
 * aria-label built only from plain-string children, so headings with an
 * accent span were announced incomplete ("Equipo profesional" instead of
 * "Equipo profesional y acompañamiento"). It now renders the text as is, so
 * screen readers, copy/paste and search engines get the full heading.
 */
export default function HeadlineReveal({ children, className, as: Tag = "h1" }: HeadlineRevealProps) {
  return <Tag className={className}>{children}</Tag>;
}
