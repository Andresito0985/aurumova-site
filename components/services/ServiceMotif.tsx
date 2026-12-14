// ServiceMotif
// ---------------------------------------------------------------------------
// Pure-SVG signature motif for each Aurum Nova service. One component
// dispatches on `motif` to the appropriate glyph. All motifs are rendered
// in a 48×48 viewBox so they scale uniformly inside any sized container.
//
// Apple-like posture: champagne gold strokes on transparent background,
// minimal fills, no photographic detail, no faces, no syringes.
//
// Compliance: no medical-claim imagery anywhere in this file. The pulse
// motif is intentionally a soft wave, not a heart-rate-saving connotation.

import type { ServiceMotif as MotifKind } from "@/content/service-visuals";

const GOLD = "#A8872E";
const LIGHT_GOLD = "#C9A84C";
const FAINT_GOLD = "#E2C97E";

export interface ServiceMotifProps {
  motif: MotifKind;
  /** Container CSS size class. The SVG fills it via `width="100%"`. */
  className?: string;
  /** ARIA label for accessibility. */
  ariaLabel?: string;
}

/**
 * Renders the requested service motif as a compact SVG.
 *
 * @example
 *   <ServiceMotif motif="dashboard" className="h-10 w-10" />
 */
export default function ServiceMotif({
  motif,
  className = "h-10 w-10",
  ariaLabel,
}: ServiceMotifProps) {
  const label = ariaLabel ?? `Aurum Nova · ${motif}`;
  return (
    <div className={className}>
      <svg
        viewBox="0 0 48 48"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label={label}
        className="h-full w-full"
      >
        {renderMotif(motif)}
      </svg>
    </div>
  );
}

function renderMotif(motif: MotifKind) {
  switch (motif) {
    case "dashboard":
      return <DashboardGlyph />;
    case "biomarker":
      return <BiomarkerGlyph />;
    case "clipboard":
      return <ClipboardGlyph />;
    case "machine":
      return <MachineGlyph />;
    case "skin":
      return <SkinGlyph />;
    case "droplet":
      return <DropletGlyph />;
    case "brow-arc":
      return <BrowArcGlyph />;
    case "pulse":
      return <PulseGlyph />;
    case "iv":
      return <IvGlyph />;
    case "plate":
      return <PlateGlyph />;
    case "wellness":
      return <WellnessGlyph />;
    case "hair":
      return <HairGlyph />;
    case "chart":
      return <ChartGlyph />;
    default:
      return <DashboardGlyph />;
  }
}

// ─────────────────────────────────────────────────────────────────────────
// Individual glyphs
// ─────────────────────────────────────────────────────────────────────────

/** Mini dashboard line graph with two data points. Used for metabolic. */
function DashboardGlyph() {
  return (
    <>
      <rect x="6" y="10" width="36" height="28" rx="4" stroke={LIGHT_GOLD} strokeWidth="1.25" fill="none" opacity="0.55" />
      <line x1="6" y1="20" x2="42" y2="20" stroke={LIGHT_GOLD} strokeOpacity="0.18" strokeDasharray="2 3" />
      <line x1="6" y1="28" x2="42" y2="28" stroke={LIGHT_GOLD} strokeOpacity="0.18" strokeDasharray="2 3" />
      <path d="M 9 32 C 14 32 16 22 22 24 C 28 26 30 18 39 14" stroke={GOLD} strokeWidth="1.75" fill="none" strokeLinecap="round" />
      <circle cx="22" cy="24" r="1.75" fill={FAINT_GOLD} />
      <circle cx="39" cy="14" r="1.75" fill={FAINT_GOLD} />
    </>
  );
}

/** Constellation of biomarker dots connected by hairlines. */
function BiomarkerGlyph() {
  return (
    <>
      <circle cx="14" cy="14" r="2" fill={GOLD} />
      <circle cx="32" cy="12" r="1.5" fill={LIGHT_GOLD} />
      <circle cx="24" cy="24" r="2.5" fill={GOLD} />
      <circle cx="36" cy="30" r="1.5" fill={LIGHT_GOLD} />
      <circle cx="14" cy="34" r="1.5" fill={LIGHT_GOLD} />
      <circle cx="28" cy="38" r="2" fill={GOLD} />
      <line x1="14" y1="14" x2="24" y2="24" stroke={LIGHT_GOLD} strokeOpacity="0.45" />
      <line x1="32" y1="12" x2="24" y2="24" stroke={LIGHT_GOLD} strokeOpacity="0.45" />
      <line x1="24" y1="24" x2="36" y2="30" stroke={LIGHT_GOLD} strokeOpacity="0.45" />
      <line x1="24" y1="24" x2="14" y2="34" stroke={LIGHT_GOLD} strokeOpacity="0.45" />
      <line x1="24" y1="24" x2="28" y2="38" stroke={LIGHT_GOLD} strokeOpacity="0.45" />
    </>
  );
}

/** Clipboard / quiz step indicator. */
function ClipboardGlyph() {
  return (
    <>
      <rect x="11" y="8" width="26" height="34" rx="3" stroke={LIGHT_GOLD} strokeWidth="1.25" fill="none" opacity="0.55" />
      <rect x="18" y="5" width="12" height="6" rx="2" stroke={GOLD} strokeWidth="1.25" fill="none" />
      <line x1="16" y1="20" x2="32" y2="20" stroke={GOLD} strokeWidth="1.25" strokeLinecap="round" />
      <line x1="16" y1="26" x2="28" y2="26" stroke={LIGHT_GOLD} strokeWidth="1.25" strokeLinecap="round" opacity="0.6" />
      <line x1="16" y1="32" x2="30" y2="32" stroke={LIGHT_GOLD} strokeWidth="1.25" strokeLinecap="round" opacity="0.6" />
      <circle cx="14" cy="20" r="1.25" fill={GOLD} />
    </>
  );
}

/** Abstract laser machine — vertical handpiece silhouette with emission rays. */
function MachineGlyph() {
  return (
    <>
      <rect x="20" y="6" width="8" height="22" rx="2.5" stroke={LIGHT_GOLD} strokeWidth="1.25" fill="none" />
      <line x1="24" y1="28" x2="24" y2="36" stroke={GOLD} strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="24" cy="38" r="2" fill={GOLD} />
      {/* Emission rays */}
      <line x1="14" y1="42" x2="34" y2="42" stroke={LIGHT_GOLD} strokeOpacity="0.4" strokeDasharray="2 2" />
      <line x1="16" y1="44" x2="32" y2="44" stroke={LIGHT_GOLD} strokeOpacity="0.25" strokeDasharray="2 2" />
      {/* Cooling crosshatch on the body */}
      <line x1="20" y1="12" x2="28" y2="12" stroke={GOLD} strokeOpacity="0.6" />
      <line x1="20" y1="16" x2="28" y2="16" stroke={GOLD} strokeOpacity="0.6" />
      <line x1="20" y1="20" x2="28" y2="20" stroke={GOLD} strokeOpacity="0.6" />
    </>
  );
}

/** Skin barrier — concentric arcs with glow center. */
function SkinGlyph() {
  return (
    <>
      <circle cx="24" cy="24" r="14" stroke={LIGHT_GOLD} strokeOpacity="0.3" fill="none" />
      <circle cx="24" cy="24" r="9" stroke={LIGHT_GOLD} strokeOpacity="0.55" fill="none" />
      <circle cx="24" cy="24" r="4" fill={FAINT_GOLD} opacity="0.45" />
      <circle cx="24" cy="24" r="1.5" fill={GOLD} />
      {/* Glow rays */}
      <line x1="24" y1="4" x2="24" y2="8" stroke={GOLD} strokeOpacity="0.55" strokeLinecap="round" />
      <line x1="24" y1="40" x2="24" y2="44" stroke={GOLD} strokeOpacity="0.55" strokeLinecap="round" />
      <line x1="4" y1="24" x2="8" y2="24" stroke={GOLD} strokeOpacity="0.55" strokeLinecap="round" />
      <line x1="40" y1="24" x2="44" y2="24" stroke={GOLD} strokeOpacity="0.55" strokeLinecap="round" />
    </>
  );
}

/** Droplet with ripple — used for Faciales / Hydrafacial. */
function DropletGlyph() {
  return (
    <>
      <path
        d="M 24 8 C 24 8 14 20 14 28 A 10 10 0 0 0 34 28 C 34 20 24 8 24 8 Z"
        stroke={GOLD}
        strokeWidth="1.5"
        fill={FAINT_GOLD}
        fillOpacity="0.18"
      />
      <ellipse cx="24" cy="40" rx="14" ry="2" stroke={LIGHT_GOLD} strokeOpacity="0.35" fill="none" />
      <ellipse cx="24" cy="42" rx="9" ry="1.5" stroke={LIGHT_GOLD} strokeOpacity="0.25" fill="none" />
    </>
  );
}

/** Brow arc with dotted leader — used for Cejas. */
function BrowArcGlyph() {
  return (
    <>
      <path d="M 8 24 C 16 16 32 16 40 24" stroke={GOLD} strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M 12 20 C 18 14 30 14 36 20" stroke={LIGHT_GOLD} strokeWidth="1.25" strokeLinecap="round" fill="none" opacity="0.55" />
      <line x1="6" y1="34" x2="42" y2="34" stroke={LIGHT_GOLD} strokeOpacity="0.6" strokeDasharray="1 3" />
      <circle cx="6" cy="34" r="1" fill={GOLD} />
      <circle cx="42" cy="34" r="1" fill={GOLD} />
    </>
  );
}

/** Pulse waveform — soft and abstract, used for Inyectables / Wellness. */
function PulseGlyph() {
  return (
    <>
      <path
        d="M 6 24 L 14 24 L 18 16 L 22 32 L 26 12 L 30 36 L 34 24 L 42 24"
        stroke={GOLD}
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <line x1="6" y1="32" x2="42" y2="32" stroke={LIGHT_GOLD} strokeOpacity="0.2" strokeDasharray="2 3" />
      <line x1="6" y1="16" x2="42" y2="16" stroke={LIGHT_GOLD} strokeOpacity="0.2" strokeDasharray="2 3" />
    </>
  );
}

/** IV drop — used for Sueroterapia, avoids hospital aesthetic. */
function IvGlyph() {
  return (
    <>
      <rect x="20" y="6" width="8" height="14" rx="2" stroke={LIGHT_GOLD} strokeWidth="1.25" fill={FAINT_GOLD} fillOpacity="0.15" />
      <line x1="24" y1="20" x2="24" y2="28" stroke={LIGHT_GOLD} strokeOpacity="0.6" strokeDasharray="2 2" />
      <path
        d="M 24 28 C 24 28 19 34 19 38 A 5 5 0 0 0 29 38 C 29 34 24 28 24 28 Z"
        stroke={GOLD}
        strokeWidth="1.5"
        fill={FAINT_GOLD}
        fillOpacity="0.25"
      />
    </>
  );
}

/** Macro plate — used for Nutrición. */
function PlateGlyph() {
  return (
    <>
      <circle cx="24" cy="24" r="16" stroke={LIGHT_GOLD} strokeWidth="1.5" fill="none" opacity="0.55" />
      <circle cx="24" cy="24" r="12" stroke={LIGHT_GOLD} strokeOpacity="0.35" fill="none" />
      {/* Three macro quadrants */}
      <path d="M 24 12 A 12 12 0 0 1 34.4 30 L 24 24 Z" fill={FAINT_GOLD} fillOpacity="0.4" />
      <path d="M 34.4 30 A 12 12 0 0 1 13.6 30 L 24 24 Z" fill={LIGHT_GOLD} fillOpacity="0.35" />
      <path d="M 13.6 30 A 12 12 0 0 1 24 12 L 24 24 Z" fill={GOLD} fillOpacity="0.3" />
      <circle cx="24" cy="24" r="2" fill={GOLD} />
    </>
  );
}

/** Radial wellness motif — used for Wellness Mujer/Hombre. */
function WellnessGlyph() {
  return (
    <>
      <circle cx="24" cy="24" r="6" stroke={GOLD} strokeWidth="1.5" fill={FAINT_GOLD} fillOpacity="0.25" />
      {Array.from({ length: 8 }).map((_, i) => {
        const angle = (i * Math.PI) / 4;
        const x1 = 24 + Math.cos(angle) * 10;
        const y1 = 24 + Math.sin(angle) * 10;
        const x2 = 24 + Math.cos(angle) * 18;
        const y2 = 24 + Math.sin(angle) * 18;
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke={LIGHT_GOLD}
            strokeOpacity={i % 2 === 0 ? 0.7 : 0.4}
            strokeWidth="1.25"
            strokeLinecap="round"
          />
        );
      })}
    </>
  );
}

/** Strands wave — used for Hair Support. */
function HairGlyph() {
  return (
    <>
      <path d="M 8 12 C 14 18 18 12 24 18 C 30 24 34 14 40 20" stroke={GOLD} strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <path d="M 8 22 C 14 28 18 22 24 28 C 30 34 34 24 40 30" stroke={LIGHT_GOLD} strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.75" />
      <path d="M 8 32 C 14 38 18 32 24 38 C 30 44 34 34 40 40" stroke={FAINT_GOLD} strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.6" />
    </>
  );
}

/** Bar chart — used for Coaching / seguimiento. */
function ChartGlyph() {
  return (
    <>
      <line x1="6" y1="38" x2="42" y2="38" stroke={LIGHT_GOLD} strokeOpacity="0.55" strokeLinecap="round" />
      <rect x="10" y="26" width="6" height="12" rx="1.5" fill={FAINT_GOLD} fillOpacity="0.45" stroke={LIGHT_GOLD} strokeOpacity="0.6" />
      <rect x="20" y="18" width="6" height="20" rx="1.5" fill={LIGHT_GOLD} fillOpacity="0.55" stroke={GOLD} strokeOpacity="0.7" />
      <rect x="30" y="10" width="6" height="28" rx="1.5" fill={GOLD} fillOpacity="0.45" stroke={GOLD} strokeOpacity="0.7" />
    </>
  );
}
