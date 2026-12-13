"use client";

import { useScroll, type UseScrollOptions } from "framer-motion";
import { useEffect, useRef, type ReactNode } from "react";

interface ScrollProgressProps {
  children: ReactNode;
  className?: string;
  id?: string;
  /** "pinned": 0–1 mientras la sección está fija. "through": 0–1 al cruzar la pantalla. */
  mode?: "pinned" | "through";
  tone?: "light" | "dark";
  labelledBy?: string;
}

const OFFSETS: Record<"pinned" | "through", UseScrollOptions["offset"]> = {
  pinned: ["start start", "end end"],
  through: ["start end", "end start"],
};

/**
 * Publica el avance del scroll como `--p` en la sección; el CSS lo convierte en
 * transform y opacity. No altera la velocidad del scroll ni re-renderiza React.
 */
export default function ScrollProgress({
  children,
  className,
  id,
  mode = "pinned",
  tone,
  labelledBy,
}: ScrollProgressProps) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: OFFSETS[mode] });

  useEffect(() => {
    const apply = (value: number) => ref.current?.style.setProperty("--p", value.toFixed(4));
    apply(scrollYProgress.get());
    return scrollYProgress.on("change", apply);
  }, [scrollYProgress]);

  return (
    <section ref={ref} id={id} className={className} data-tone={tone} aria-labelledby={labelledBy}>
      {children}
    </section>
  );
}
