"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { visaeArtist as artist } from "@/content/visae";
import styles from "@/app/visae/visae.module.css";

/**
 * "La mano detrás del trazo": las guías de la portada recorren el retrato de
 * Liz, que pasa del blanco y negro al color, y sus credenciales se escriben como
 * una ficha técnica. Sin JavaScript se ve todo en su estado final: solo se
 * esconde lo que va a aparecer una vez que el script puede mostrarlo.
 */
export default function ArtistSection() {
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = section.current;
    if (!element) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = element.getBoundingClientRect();
    if (box.top < window.innerHeight * 0.8) return; // Ya está a la vista: sin coreografía.
    element.dataset.in = "false";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        element.dataset.in = "true";
        observer.disconnect();
      },
      { threshold: 0.3 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const words = artist.quote?.split(" ") ?? [];

  return (
    <section ref={section} id="liz" className={styles.artist} data-tone="dark" aria-labelledby="visae-liz">
      <figure className={styles.artistPortrait}>
        {artist.portrait ? (
          <>
            <Image
              src={artist.portrait.src}
              alt=""
              fill
              sizes="(min-width: 900px) 40vw, 100vw"
              className={styles.artistGray}
            />
            <Image
              src={artist.portrait.src}
              alt={artist.portrait.alt}
              fill
              sizes="(min-width: 900px) 40vw, 100vw"
              className={styles.artistColor}
            />
          </>
        ) : (
          <p className={styles.artistPending}>Pendiente: retrato de Liz con su autorización escrita</p>
        )}
        {/* Las mismas guías de la portada. Se ajustan al retrato cuando llegue. */}
        <svg viewBox="0 0 400 500" aria-hidden="true" className={styles.artistGuides}>
          <path pathLength={1} d="M0 186H400" />
          <path pathLength={1} d="M0 232H400" />
          <path pathLength={1} d="M176 120V360" />
          <path pathLength={1} d="M224 120V360" />
          <path pathLength={1} d="M62 204L118 176L176 190" />
          <path pathLength={1} d="M224 190L282 176L338 204" />
        </svg>
      </figure>

      <div className={styles.artistCopy}>
        <p className={styles.artistEyebrow}>La mano detrás del trazo</p>
        <h2 id="visae-liz" className={styles.headline}>
          Jenisha <em>“Liz” Cabán</em>
        </h2>
        <p className={styles.artistLead}>
          <strong>{artist.credential}.</strong> {artist.lead}
        </p>

        {words.length > 0 && (
          <blockquote className={styles.artistQuote}>
            {words.map((word, index) => (
              <span key={`${word}-${index}`} style={{ "--w": index } as React.CSSProperties}>
                {word}{" "}
              </span>
            ))}
          </blockquote>
        )}

        {artist.bio ? (
          <p className={styles.artistBio}>{artist.bio}</p>
        ) : (
          <p className={styles.artistPending}>Pendiente: biografía de 80 a 120 palabras, en palabras de Liz</p>
        )}

        <dl className={styles.artistSheet}>
          {artist.credentials.map((item, index) => (
            <div key={item.term} style={{ "--i": index } as React.CSSProperties}>
              <dt>{item.term}</dt>
              <dd>{item.detail}</dd>
            </div>
          ))}
        </dl>
        <p className={styles.artistScope}>{artist.scopeNote}</p>

        {artist.signature && (
          <svg viewBox={artist.signature.viewBox} className={styles.artistSignature} role="img" aria-label="Firma de Liz">
            <path pathLength={1} d={artist.signature.d} />
          </svg>
        )}
      </div>

      {artist.work.length > 0 && (
        <ul className={styles.artistWork}>
          {artist.work.map((photo) => (
            <li key={photo.src}>
              <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 900px) 30vw, 80vw" />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
