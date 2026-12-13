"use client";

import { useEffect, useRef, useState } from "react";
import { VISAE_INSTAGRAM, visaeBookingLink } from "@/content/visae";
import styles from "@/app/visae/visae.module.css";

const links = [
  { label: "Servicios", href: "#servicios" },
  { label: "Formas", href: "#formas" },
  { label: "Tu cita", href: "#tu-cita" },
];

/**
 * Navegación fija: toma el tono (claro u oscuro) de la sección que tiene debajo.
 * En pantallas estrechas los enlaces pasan a un menú desplegable.
 */
export default function VisaeNav() {
  const [section, setSection] = useState({ tone: "dark", signature: true });
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries.find((entry) => entry.isIntersecting);
        if (!current) return;
        const { tone = "dark", signature } = (current.target as HTMLElement).dataset;
        setSection({ tone, signature: signature === "true" });
      },
      // Una franja fina a la altura de la barra.
      { rootMargin: "-4% 0px -95% 0px" },
    );
    document.querySelectorAll("[data-tone]").forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Con el menú abierto: Escape o un toque fuera lo cierran.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    const onPointer = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header
      ref={headerRef}
      className={styles.nav}
      data-nav-tone={section.tone}
      data-signature={section.signature}
      data-menu-open={open}
    >
      <nav className={styles.navLinks} aria-label="VISAÉ">
        {links.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>
      <a href="#inicio" className={styles.navLogo} aria-label="VISAÉ, volver al inicio" onClick={close}>
        <span aria-hidden="true" />
      </a>
      <div className={styles.navEnd}>
        <a href={VISAE_INSTAGRAM.url} target="_blank" rel="noopener noreferrer" className={styles.navHandle}>
          {VISAE_INSTAGRAM.handle}
        </a>
        <button
          ref={toggleRef}
          type="button"
          className={styles.navToggle}
          aria-expanded={open}
          aria-controls="visae-menu"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Cerrar" : "Menú"}
        </button>
        <a
          href={visaeBookingLink()}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.navCta}
          data-tracking-source="visae_nav"
        >
          Reservar
        </a>
      </div>
      <nav id="visae-menu" className={styles.menu} aria-label="Menú de VISAÉ" inert={!open}>
        <ul>
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={close}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href={visaeBookingLink()}
          target="_blank"
          rel="noopener noreferrer"
          className={`${styles.pillLight} ${styles.menuCta}`}
          data-tracking-source="visae_menu"
          onClick={close}
        >
          Reservar por WhatsApp
        </a>
        <br />
        <a
          href={VISAE_INSTAGRAM.url}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.menuHandle}
          onClick={close}
        >
          Instagram {VISAE_INSTAGRAM.handle}
        </a>
      </nav>
    </header>
  );
}
