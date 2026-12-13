// VISAÉ — landing con identidad propia dentro del sitio de Aurum Nova.
//
// Estado: vista previa. Servicios y WhatsApp confirmados (12-dic-2026). Sigue con
// `noIndex` y fuera del menú y del sitemap hasta que se apruebe publicarla.
//
// Imágenes: las fotos de /public/images/visae se generaron con IA (Higgsfield,
// 12-dic-2026). No muestran clientas, pacientes ni resultados reales, y no
// deben presentarse como tales. Para usar fotos reales, con autorización
// firmada, basta con reemplazar el archivo conservando el nombre.
import { Cormorant, Manrope, Sofia_Sans_Extra_Condensed } from "next/font/google";
import type { Viewport } from "next";
import Image from "next/image";
import Link from "next/link";
import ArtistSection from "@/components/visae/ArtistSection";
import BrowDrawing from "@/components/visae/BrowDrawing";
import HeroLight from "@/components/visae/HeroLight";
import ScrollProgress from "@/components/visae/ScrollProgress";
import ServicePicker from "@/components/visae/ServicePicker";
import ShapeChooser from "@/components/visae/ShapeChooser";
import VisaeNav from "@/components/visae/VisaeNav";
import Reveal from "@/components/motion/Reveal";
import { HERO_BROW } from "@/components/visae/art";
import { siteConfig } from "@/content/site";
import {
  VISAE_INSTAGRAM,
  VISAE_NOTE,
  visaeArtistReady,
  visaeBookingLink,
  visaeFaqs,
  visaeServices,
  visaeSteps,
} from "@/content/visae";
import { buildMetadata } from "@/lib/seo";
import styles from "./visae.module.css";

// La condensada aparece por primera vez bajo la portada: no se precarga, para
// que la foto del hero no compita con ella. La serif solo se usa en cursiva.
const display = Sofia_Sans_Extra_Condensed({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--visae-display",
  display: "swap",
  preload: false,
});
const serif = Cormorant({
  subsets: ["latin"],
  weight: ["500"],
  style: ["italic"],
  variable: "--visae-serif",
  display: "swap",
});
const sans = Manrope({
  subsets: ["latin"],
  variable: "--visae-sans",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#1a0606",
};

export const metadata = buildMetadata({
  title: "VISAÉ · Cejas y labios en Arecibo",
  description:
    "Diseño, laminación y micropigmentación de cejas, lip blush y neutralización de labios en Arecibo, Puerto Rico.",
  path: "/visae",
  noIndex: true,
});

const HERO_VIEWBOX = "0 0 1600 905";

export default function VisaePage() {
  return (
    <div className={`${styles.root} ${display.variable} ${serif.variable} ${sans.variable}`}>
      <VisaeNav />

      {/* 1 — Mapa, trazo y mirada. La coreografía es CSS: no espera a React. */}
      <section id="inicio" className={styles.hero} data-tone="dark" data-signature="true" aria-labelledby="visae-titulo">
        <div className={styles.scene} aria-hidden="true">
          {/* En móvil la escena mide ~2 anchos de pantalla; 160vw basta para un macro desenfocado. */}
          <Image src="/images/visae/hero-piel.webp" alt="" fill priority sizes="(min-width: 900px) 100vw, 160vw" />
          <BrowDrawing
            shape={HERO_BROW}
            viewBox={HERO_VIEWBOX}
            count={560}
            columns={48}
            className={styles.heroBrow}
          />
          <Image
            src="/images/visae/hero-ceja.webp"
            alt=""
            fill
            loading="eager"
            fetchPriority="low"
            sizes="(min-width: 900px) 100vw, 160vw"
            className={styles.heroFinal}
          />
          <svg viewBox={HERO_VIEWBOX} className={styles.heroGuides}>
            <g className={styles.guideX}>
              <path d="M40 148H1500" />
              <path d="M40 462H1500" />
            </g>
            <g className={styles.guideY}>
              <path d="M150 90V560" />
              <path d="M962 60V560" />
              <path d="M1418 90V560" />
            </g>
            <path className={styles.guideArc} pathLength={1} d="M150 402L962 148L1418 352" />
            <g className={styles.guideMarks}>
              <circle cx="150" cy="402" r="7" />
              <circle cx="962" cy="148" r="7" />
              <circle cx="1418" cy="352" r="7" />
              <text x="164" y="112">INICIO</text>
              <text x="976" y="82">ARCO</text>
              <text x="1432" y="112">FINAL</text>
            </g>
          </svg>
        </div>
        <HeroLight />
        <div className={styles.heroShade} aria-hidden="true" />
        <div className={styles.heroCopy}>
          <div className={styles.logoReveal}>
            <Image
              src="/images/visae/logo-completo_crema.svg"
              alt="VISAÉ by Aurum Nova"
              width={681}
              height={312}
              priority
              unoptimized
            />
          </div>
          <div className={styles.heroText}>
            <h1 id="visae-titulo">Cejas y labios diseñados a partir de tus facciones.</h1>
            <a
              className={styles.pillLight}
              href={visaeBookingLink()}
              target="_blank"
              rel="noopener noreferrer"
              data-tracking-source="visae_hero"
            >
              Reservar por WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* 2 — Cinta de servicios: avanza con el scroll, nunca sola. */}
      <ScrollProgress className={styles.ticker} mode="through" tone="dark">
        <div className={styles.tickerTrack} aria-hidden="true">
          {[0, 1, 2].map((copy) =>
            visaeServices.map((service) => (
              <span key={`${copy}-${service.id}`}>
                {service.lead} <em>{service.accent}</em>
              </span>
            )),
          )}
        </div>
      </ScrollProgress>

      {/* 3 — Manifiesto */}
      <section className={styles.manifesto} data-tone="light" aria-labelledby="visae-manifiesto">
        <div>
          <Reveal>
            <h2 id="visae-manifiesto" className={styles.headline}>
              Tus facciones guían
              <br />
              el diseño.
              <br />
              <em>Nunca al revés.</em>
            </h2>
          </Reveal>
          <p className={styles.body}>
            Antes de comenzar definimos contigo la forma, el tono y el resultado que buscas.
            Naturalidad, precisión y detalle en cada cita.
          </p>
        </div>
        <figure className={styles.manifestoPhoto}>
          <Image
            src="/images/visae/labios.webp"
            alt="Primer plano de unos labios con un tono rosado mate"
            fill
            sizes="(min-width: 900px) 36vw, 100vw"
          />
        </figure>
      </section>

      {/* 4 — Historia fija: el mapa y el trazo */}
      <ScrollProgress className={styles.story} tone="dark" labelledBy="visae-mapa">
        <div className={styles.storyStage}>
          <div className={styles.storyMap}>
            <Image src="/images/visae/mapa.webp" alt="" fill sizes="(min-width: 900px) 100vw, 160vw" />
            <svg viewBox={HERO_VIEWBOX} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <path pathLength={1} d="M0 462H1600" />
              <path pathLength={1} d="M0 148H1600" />
              <path pathLength={1} d="M150 905V0" />
              <path pathLength={1} d="M962 905V0" />
              <path pathLength={1} d="M1418 905V0" />
              <path pathLength={1} d="M430 770L1418 352" />
              <path pathLength={1} d="M430 770L962 148" />
              <path pathLength={1} d="M430 770L150 402" />
            </svg>
            <h2 id="visae-mapa" className={styles.headline}>
              Primero, el mapa
              <br />
              <em>de tu rostro.</em>
            </h2>
            <p className={styles.storyCount}>01 / 02</p>
          </div>
          <div className={styles.storyDraw}>
            <Image src="/images/visae/trazo.webp" alt="" fill sizes="(min-width: 900px) 100vw, 160vw" />
            <h2 className={styles.headline}>
              Después, el trazo
              <br />
              <em>a tu medida.</em>
            </h2>
            <p className={styles.storyCount}>02 / 02</p>
          </div>
        </div>
      </ScrollProgress>

      {/* 5 — Servicios */}
      <section id="servicios" className={styles.services} data-tone="light" aria-labelledby="visae-servicios">
        <h2 id="visae-servicios" className={styles.headline}>
          Servicios <em>de cejas y labios</em>
        </h2>
        <ServicePicker />
      </section>

      {/* 6 — Elige tu forma: la ceja cambia pelo a pelo y la elección va a WhatsApp. */}
      <section id="formas" className={styles.shapes} data-tone="light" aria-labelledby="visae-formas">
        <div className={styles.shapesHead}>
          <h2 id="visae-formas" className={styles.headline}>
            Cada rostro pide <em>otra forma</em>
          </h2>
          <p>Toca una forma para verla. Son referencias: la tuya se define contigo en la cita.</p>
        </div>
        <ShapeChooser />
      </section>

      {/* 6b — Liz. Solo en desarrollo hasta tener su retrato y su biografía. */}
      {(visaeArtistReady || process.env.NODE_ENV === "development") && <ArtistSection />}

      {/* 7 — Cómo es la cita */}
      <section id="tu-cita" className={styles.steps} data-tone="light" aria-labelledby="visae-cita">
        <h2 id="visae-cita" className={styles.headline}>
          Así es <em>tu cita</em>
        </h2>
        <ol>
          {visaeSteps.map((step, index) => (
            <Reveal key={step.title} as="li" delay={index * 0.08}>
              <span className={styles.stepNumber} aria-hidden="true">
                {index + 1}
              </span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* 7b — Preguntas frecuentes (aprobadas el 13-dic-2026). */}
      <section id="preguntas" className={styles.faq} data-tone="light" aria-labelledby="visae-preguntas">
        <h2 id="visae-preguntas" className={styles.headline}>
          Antes de <em>tu cita</em>
        </h2>
        <div className={styles.faqList}>
          {visaeFaqs.map((item) => (
            <details key={item.question}>
              <summary>
                <span>{item.question}</span>
                <span className={styles.faqIcon} aria-hidden="true" />
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

      {/* 8 — Reserva */}
      <section id="reservar" className={styles.booking} data-tone="light" aria-labelledby="visae-reserva">
        <div className={styles.bookingPhoto}>
          <Image src="/images/visae/reserva.webp" alt="" fill sizes="(min-width: 900px) 44vw, 100vw" />
        </div>
        <div className={styles.bookingPanel}>
          <h2 id="visae-reserva" className={styles.headline}>
            Reserva
            <br />
            <em>tu cita.</em>
          </h2>
          <ul>
            {visaeServices.map((service) => (
              <li key={service.id}>
                <a
                  href={visaeBookingLink(service.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-tracking-source={`visae_${service.id}`}
                  aria-label={`Reservar ${service.name} por WhatsApp`}
                >
                  <span className={styles.bookingArea}>{service.area}</span>
                  <span className={styles.bookingName}>
                    {service.lead} <em>{service.accent}</em>
                  </span>
                  <span className={styles.bookingArrow} aria-hidden="true">
                    →
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <a
            className={styles.pillDark}
            href={visaeBookingLink()}
            target="_blank"
            rel="noopener noreferrer"
            data-tracking-source="visae_reserva"
          >
            Reservar por WhatsApp
          </a>
          <p className={styles.note}>{VISAE_NOTE}</p>
        </div>
      </section>

      {/* 9 — Pie */}
      <footer className={styles.footer} data-tone="dark" data-signature="true">
        <div className={styles.footerTop}>
          <p className={styles.footerLine}>
            Naturalidad, precisión
            <br />y detalle.
          </p>
          <address>
            <strong>Visítanos</strong>
            <a href={siteConfig.mapsUrl} target="_blank" rel="noopener noreferrer">
              {siteConfig.addressShort}
              <br />
              {siteConfig.city}, Puerto Rico
            </a>
          </address>
          <div>
            <strong>Escríbenos</strong>
            <a href={visaeBookingLink()} target="_blank" rel="noopener noreferrer">
              {siteConfig.whatsappDisplay}
            </a>
            <a href={VISAE_INSTAGRAM.url} target="_blank" rel="noopener noreferrer">
              {VISAE_INSTAGRAM.handle}
            </a>
          </div>
          <div>
            <strong>Información</strong>
            <Link href="/">Aurum Nova</Link>
            <Link href="/privacidad">Privacidad</Link>
            <Link href="/terminos">Términos</Link>
          </div>
        </div>
        <Image
          src="/images/visae/logo-completo_crema.svg"
          alt="VISAÉ by Aurum Nova"
          width={681}
          height={312}
          unoptimized
          className={styles.footerLogo}
        />
        <p className={styles.footerNote}>
          Imágenes ilustrativas creadas con IA. No muestran clientas ni resultados.
        </p>
      </footer>
    </div>
  );
}
