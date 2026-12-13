"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  STUDY_ART,
  browGuides,
  browStrokes,
  browStudies,
  lerpSpine,
  type Spine,
} from "@/components/visae/art";
import { visaeShapeLink } from "@/content/visae";
import styles from "@/app/visae/visae.module.css";

/** Forma inicial: Suave. */
const INITIAL = 1;
const DURATION = 950;
/** Retraso de la cola respecto a la cabeza: la ceja cambia de inicio a final. */
const STAGGER = 0.55;
/** Guías verticales (bajo el rótulo) y sus etiquetas, en unidades del viewBox. */
const GUIDE_TOP = 72;
const GUIDE_BOTTOM = 296;
const LABEL_Y = 318;

type SpineAt = (u: number) => Spine;

const easeOut = (t: number) => 1 - Math.pow(1 - t, 4);
const clamp = (t: number) => Math.min(1, Math.max(0, t));
const r = (v: number) => Math.round(v * 10) / 10;

function guideGeometry(spine: Spine) {
  const { start, arch, end } = browGuides(spine);
  return {
    lines: `M${r(start.x)} ${GUIDE_TOP}V${GUIDE_BOTTOM}M${r(arch.x)} ${GUIDE_TOP}V${GUIDE_BOTTOM}M${r(end.x)} ${GUIDE_TOP}V${GUIDE_BOTTOM}`,
    arc: `M${r(start.x)} ${r(start.y)}L${r(arch.x)} ${r(arch.y)}L${r(end.x)} ${r(end.y)}`,
    points: [start, arch, end],
  };
}

const GUIDE_LABELS = ["INICIO", "ARCO", "FINAL"] as const;

/** Dibuja los pelos y mueve las guías sin pasar por React. */
function paint(hairs: SVGPathElement | null, guides: SVGGElement | null, spineAt: SpineAt) {
  const { shape, seed } = browStudies[0];
  hairs?.setAttribute("d", browStrokes(shape, STUDY_ART.count, 1, seed, spineAt)[0]);
  if (!guides) return;
  const geometry = guideGeometry(spineAt(0.5));
  guides.querySelector("[data-guide='lines']")?.setAttribute("d", geometry.lines);
  guides.querySelector("[data-guide='arc']")?.setAttribute("d", geometry.arc);
  geometry.points.forEach((point, index) => {
    const dot = guides.querySelector(`[data-guide='dot-${index}']`);
    dot?.setAttribute("cx", String(r(point.x)));
    dot?.setAttribute("cy", String(r(point.y)));
    guides.querySelector(`[data-guide='label-${index}']`)?.setAttribute("x", String(r(point.x)));
  });
}

const spineCurve = ([a, b, c, d]: Spine) =>
  `M${a[0]} ${a[1]}C${b[0]} ${b[1]} ${c[0]} ${c[1]} ${d[0]} ${d[1]}`;

/**
 * "Elige tu forma": al elegir una forma, cada pelo viaja a su nuevo sitio, de la
 * cabeza a la cola, y el botón lleva esa forma a WhatsApp como referencia.
 */
export default function ShapeChooser() {
  const [selected, setSelected] = useState(INITIAL);
  const hairs = useRef<SVGPathElement>(null);
  const guides = useRef<SVGGElement>(null);
  const spineAt = useRef<SpineAt>(() => browStudies[INITIAL].shape.spine);
  const frame = useRef(0);

  useEffect(() => {
    paint(hairs.current, guides.current, spineAt.current);
    return () => cancelAnimationFrame(frame.current);
  }, []);

  const choose = (index: number) => {
    setSelected(index);
    cancelAnimationFrame(frame.current);
    const target = browStudies[index].shape.spine;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      spineAt.current = () => target;
      paint(hairs.current, guides.current, spineAt.current);
      return;
    }

    // Si cambia a mitad de camino, parte de donde está cada pelo.
    const from = spineAt.current;
    let begin = -1;
    const tick = (now: number) => {
      if (begin < 0) begin = now;
      const progress = clamp((now - begin) / DURATION);
      spineAt.current =
        progress === 1
          ? () => target
          : (u) => lerpSpine(from(u), target, easeOut(clamp(progress * (1 + STAGGER) - u * STAGGER)));
      paint(hairs.current, guides.current, spineAt.current);
      if (progress < 1) frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
  };

  const current = browStudies[selected];
  const initialGuides = guideGeometry(browStudies[INITIAL].shape.spine);

  return (
    <div className={styles.chooser}>
      <div className={styles.chooserStage}>
        {/* Sin JavaScript se ve la forma inicial; al dibujarse la ceja viva, se oculta. */}
        <Image
          src={`/visae/formas/${browStudies[INITIAL].slug}`}
          alt=""
          width={STUDY_ART.width}
          height={STUDY_ART.height}
          unoptimized
          className={styles.chooserFallback}
        />
        <svg viewBox={STUDY_ART.viewBox} aria-hidden="true">
          <g ref={guides} className={styles.chooserGuides}>
            <path data-guide="lines" d={initialGuides.lines} />
            <path data-guide="arc" d={initialGuides.arc} />
            {initialGuides.points.map((point, index) => (
              <circle key={GUIDE_LABELS[index]} data-guide={`dot-${index}`} cx={r(point.x)} cy={r(point.y)} r={4} />
            ))}
            {initialGuides.points.map((point, index) => (
              <text key={GUIDE_LABELS[index]} data-guide={`label-${index}`} x={r(point.x)} y={LABEL_Y}>
                {GUIDE_LABELS[index]}
              </text>
            ))}
          </g>
          <path ref={hairs} className={styles.chooserHairs} fill={STUDY_ART.ink} />
        </svg>
        <p className={styles.chooserCaption} aria-hidden="true">
          <span>{current.name}</span> <em>{current.note}</em>
        </p>
      </div>

      <div className={styles.chooserPanel}>
        <fieldset className={styles.chooserOptions}>
          <legend className="sr-only">Forma de ceja</legend>
          {browStudies.map((item, index) => (
            <label key={item.slug} data-selected={index === selected}>
              <input
                type="radio"
                name="visae-forma"
                value={item.slug}
                checked={index === selected}
                onChange={() => choose(index)}
              />
              <svg viewBox="60 40 484 210" aria-hidden="true">
                <path d={spineCurve(item.shape.spine)} />
              </svg>
              <span className={styles.optionName}>{item.name}</span>
              <em>{item.note}</em>
            </label>
          ))}
        </fieldset>
        <a
          className={styles.pillDark}
          href={visaeShapeLink(current.name)}
          target="_blank"
          rel="noopener noreferrer"
          data-tracking-source={`visae_forma_${current.slug}`}
          aria-label={`Reservar por WhatsApp con la ceja ${current.name.toLowerCase()} como referencia`}
        >
          Reservar con esta referencia
        </a>
      </div>
    </div>
  );
}
