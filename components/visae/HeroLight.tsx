"use client";

import { useEffect, useRef } from "react";
import styles from "@/app/visae/visae.module.css";

/** La portada termina su coreografía a los ~3.5 s; la luz espera a que acabe. */
const INTRO_MS = 3600;
/** Fracción del camino que recorre la luz en cada fotograma: llega sin prisa. */
const FOLLOW = 0.06;

/**
 * Luz de estudio sobre la piel: con ratón, un brillo cálido y amplio se acerca
 * despacio a donde apuntas. No es un cursor: no se pega al puntero ni deja
 * estela. Solo con puntero fino y sin movimiento reducido; solo transform y opacity.
 */
export default function HeroLight() {
  const light = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = light.current;
    const hero = element?.parentElement;
    if (!element || !hero) return;
    const capable = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    if (!capable.matches) return;

    let frame = 0;
    let placed = false;
    let x = 0;
    let y = 0;
    let targetX = 0;
    let targetY = 0;

    const step = () => {
      x += (targetX - x) * FOLLOW;
      y += (targetY - y) * FOLLOW;
      element.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      frame = Math.abs(targetX - x) + Math.abs(targetY - y) > 0.5 ? requestAnimationFrame(step) : 0;
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || event.timeStamp < INTRO_MS) return;
      const box = hero.getBoundingClientRect();
      targetX = event.clientX - box.left;
      targetY = event.clientY - box.top;
      // La primera vez aparece donde estás, sin cruzar la pantalla.
      if (!placed) {
        x = targetX;
        y = targetY;
        placed = true;
      }
      element.dataset.on = "true";
      if (!frame) frame = requestAnimationFrame(step);
    };
    const onLeave = () => {
      element.dataset.on = "false";
    };

    hero.addEventListener("pointermove", onMove);
    hero.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      hero.removeEventListener("pointermove", onMove);
      hero.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <div ref={light} className={styles.heroLight} aria-hidden="true" />;
}
