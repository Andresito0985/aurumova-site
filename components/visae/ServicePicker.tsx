"use client";

import { motion, MotionConfig } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { visaeBookingLink, visaeServices } from "@/content/visae";
import styles from "@/app/visae/visae.module.css";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Lista de servicios. Con el ratón, pasar por encima adelanta la foto; tocar o
 * hacer clic abre el servicio: descripción y reserva con el servicio ya escrito
 * (en móvil, también la foto).
 * Las filas se deslizan a su sitio con transform, sin animar la altura.
 */
export default function ServicePicker() {
  const [open, setOpen] = useState(0);
  const [preview, setPreview] = useState<number | null>(null);
  const shown = preview ?? open;
  // Hasta el primer toque, el servicio abierto se pinta sin animar (y visible sin JS).
  const [touched, setTouched] = useState(false);
  const list = useRef<HTMLUListElement>(null);
  const reframe = useRef(false);

  // En móvil, al cerrarse el servicio de arriba, el elegido sube y puede quedar
  // bajo la barra: se vuelve a encuadrar. Se mide con offsetTop, que no incluye
  // el transform de la animación.
  useEffect(() => {
    if (!reframe.current) return;
    reframe.current = false;
    const row = list.current?.children[open] as HTMLElement | undefined;
    if (!row) return;
    let top = 0;
    for (let node: HTMLElement | null = row; node; node = node.offsetParent as HTMLElement | null) {
      top += node.offsetTop;
    }
    top -= parseFloat(getComputedStyle(row).scrollMarginTop) || 0;
    if (top >= window.scrollY) return;
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top, behavior: smooth ? "smooth" : "auto" });
  }, [open]);

  const choose = (index: number) => {
    setOpen(index);
    setPreview(null);
    setTouched(true);
    reframe.current = window.matchMedia("(max-width: 899px)").matches;
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className={styles.picker}>
        <ul ref={list} className={styles.serviceList} onPointerLeave={() => setPreview(null)}>
          {visaeServices.map((service, index) => {
            const expanded = index === open;
            return (
              <motion.li
                key={service.id}
                layout="position"
                transition={{ duration: 0.5, ease: EASE }}
                data-active={index === shown}
                data-open={expanded}
              >
                <button
                  type="button"
                  aria-expanded={expanded}
                  aria-controls={`servicio-${service.id}`}
                  onClick={() => choose(index)}
                  onPointerEnter={(event) => {
                    if (event.pointerType === "mouse") setPreview(index);
                  }}
                >
                  <span className={styles.serviceName}>
                    {service.lead} <em>{service.accent}</em>
                  </span>
                  <span className={styles.serviceArea}>{service.area}</span>
                </button>
                <div id={`servicio-${service.id}`} className={styles.serviceDetail} hidden={!expanded}>
                  {expanded && (
                    <motion.div
                      initial={touched ? { opacity: 0, y: -8 } : false}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.45, ease: EASE, delay: 0.08 }}
                    >
                      {/* En móvil la foto se abre dentro del servicio, no en un panel aparte. */}
                      <div className={styles.serviceDetailPhoto}>
                        <Image src={service.image} alt={service.imageAlt} fill sizes="100vw" />
                      </div>
                      <p>{service.description}</p>
                      <a
                        href={visaeBookingLink(service.name)}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-tracking-source={`visae_servicio_${service.id}`}
                        aria-label={`Reservar ${service.name} por WhatsApp`}
                      >
                        Reservar este servicio <span aria-hidden="true">→</span>
                      </a>
                    </motion.div>
                  )}
                </div>
              </motion.li>
            );
          })}
        </ul>
        <div className={styles.serviceStage}>
          {visaeServices.map((service, index) => (
            <Image
              key={service.id}
              src={service.image}
              alt={index === shown ? service.imageAlt : ""}
              aria-hidden={index !== shown}
              fill
              sizes="(min-width: 900px) 40vw, 100vw"
              data-active={index === shown}
            />
          ))}
          <p className={styles.serviceCaption} aria-hidden="true">
            {visaeServices[shown].name}
          </p>
        </div>
      </div>
    </MotionConfig>
  );
}
