import { CheckCircle2 } from "lucide-react";

export interface ProcessStep {
  title: string;
  text: string;
}

interface ProcessStepsProps {
  steps: ProcessStep[];
  columns?: 3 | 4;
}

export default function ProcessSteps({ steps, columns = 4 }: ProcessStepsProps) {
  const gridClass = columns === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4";

  return (
    <ol className={`grid gap-4 md:grid-cols-2 ${gridClass}`}>
      {steps.map((step, index) => (
        <li
          key={step.title}
          className="aurum-card-hover aurum-surface flex h-full flex-col rounded-2xl p-6"
        >
          <div className="mb-5 flex items-center justify-between gap-4">
            <span className="font-mono text-xs font-semibold tracking-[0.16em] text-[#6F581F]">
              {String(index + 1).padStart(2, "0")}
            </span>
            <CheckCircle2 className="h-4 w-4 text-[#526757]" aria-hidden="true" />
          </div>
          <h3 className="text-base font-semibold leading-tight text-[#171717]">
            {step.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#68645D]">{step.text}</p>
        </li>
      ))}
    </ol>
  );
}
