import type { CSSProperties } from "react";
import { browStrokes, type BrowShape } from "./art";

interface BrowDrawingProps {
  shape: BrowShape;
  viewBox: string;
  count: number;
  columns: number;
  seed?: number;
  className?: string;
  /** "slice" cubre el marco; "meet" muestra la ceja completa. */
  fit?: "slice" | "meet";
  /** Nombre accesible. Sin él, el dibujo es decorativo. */
  label?: string;
}

/**
 * Ceja pelo a pelo. Se renderiza en el servidor: cada columna lleva `--i` (de 0
 * a 1) y el CSS decide cuándo aparece, por tiempo o por scroll.
 */
export default function BrowDrawing({
  shape,
  viewBox,
  count,
  columns,
  seed,
  className,
  fit = "slice",
  label,
}: BrowDrawingProps) {
  return (
    <svg
      viewBox={viewBox}
      className={className}
      fill="currentColor"
      preserveAspectRatio={`xMidYMid ${fit}`}
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
    >
      {browStrokes(shape, count, columns, seed).map((d, index) => (
        <path
          key={index}
          d={d}
          style={{ "--i": Math.round((index / columns) * 1000) / 1000 } as CSSProperties}
        />
      ))}
    </svg>
  );
}
