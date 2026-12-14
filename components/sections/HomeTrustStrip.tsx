// HomeTrustStrip
// ---------------------------------------------------------------------------
// Slim trust / medical-supervision strip rendered directly under the hero.
// Static, server-rendered (no client JS). Communicates the clinic's posture
// in four compliance-safe bullets — no outcome claims, no guarantees.

import { ClipboardList, LineChart, MapPin, Stethoscope } from "lucide-react";

const trustItems = [
  { icon: ClipboardList, label: "Evaluación individual" },
  { icon: LineChart, label: "Seguimiento organizado" },
  { icon: Stethoscope, label: "Atención profesional" },
  { icon: MapPin, label: "Clínica privada en Arecibo" },
];

export default function HomeTrustStrip() {
  return (
    <section className="relative z-10 -mt-1 bg-[#F8F7F3] px-4 sm:px-6 lg:px-8">
      <div className="container-max aurum-surface rounded-2xl px-5 py-5 sm:px-7">
        <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="shrink-0 text-[10px] font-bold uppercase tracking-[0.24em] text-[#6F581F]">
            Estándar de atención
          </p>
          <ul className="grid w-full grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2 lg:flex lg:flex-1 lg:items-center lg:justify-end lg:gap-x-7">
            {trustItems.map(({ icon: Icon, label }, index) => (
              <li
                key={label}
                className="inline-flex items-center gap-2.5 text-sm font-medium text-[#30332F]"
              >
                <span className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#EEF1EC] ring-1 ring-[#DDE3DC]">
                  <Icon className="h-3.5 w-3.5 text-[#526757]" aria-hidden="true" />
                  <span className="absolute -right-1 -top-1 text-[8px] font-bold text-[#8F7331]">0{index + 1}</span>
                </span>
                {label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
