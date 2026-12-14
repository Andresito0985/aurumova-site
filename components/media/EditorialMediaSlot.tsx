import Image from "next/image";
import { Camera } from "lucide-react";
import {
  getWebsiteMediaSlot,
  type MediaAspectRatio,
  type MediaPriority,
  type MediaTone,
} from "@/content/media";

interface EditorialMediaSlotProps {
  category: string;
  title?: string;
  description?: string;
  aspectRatio?: MediaAspectRatio;
  priority?: MediaPriority;
  tone?: MediaTone;
  className?: string;
}

const ratioClass: Record<MediaAspectRatio, string> = {
  "4:5": "aspect-[4/5]",
  "3:2": "aspect-[3/2]",
  "16:9": "aspect-video",
  "1:1": "aspect-square",
};

const toneClass: Record<MediaTone, string> = {
  ivory: "border-black/[0.08] bg-[linear-gradient(145deg,#FFFFFF_0%,#F3F5F0_100%)] text-[#171717]",
  sand: "border-black/[0.08] bg-[linear-gradient(145deg,#F7F5F0_0%,#ECEFE9_100%)] text-[#171717]",
  graphite: "border-white/12 bg-[linear-gradient(145deg,#1A1E1B_0%,#101210_100%)] text-white",
};

const mutedText: Record<MediaTone, string> = {
  ivory: "text-[#68645D]",
  sand: "text-[#68645D]",
  graphite: "text-white/70",
};

export default function EditorialMediaSlot({
  category,
  title,
  description,
  aspectRatio,
  priority,
  tone,
  className = "",
}: EditorialMediaSlotProps) {
  const registered = getWebsiteMediaSlot(category);
  const resolvedTitle = title ?? registered?.title ?? "Fotografía oficial";
  const resolvedDescription =
    description ??
    registered?.publicDescription ??
    "Espacio reservado para una fotografía oficial de Aurum Nova.";
  const resolvedRatio = aspectRatio ?? registered?.aspectRatio ?? "4:5";
  const resolvedPriority = priority ?? registered?.priority ?? "P1";
  const resolvedTone = tone ?? registered?.tone ?? "ivory";
  const approvedImage =
    registered?.status === "approved" && registered.src ? registered.src : null;
  const dark = resolvedTone === "graphite";

  return (
    <figure
      data-media-slot={category}
      data-photo-priority={resolvedPriority}
      data-photo-ratio={resolvedRatio}
      data-photo-status={approvedImage ? "approved" : "pending"}
      className={`relative overflow-hidden rounded-2xl border shadow-[0_28px_70px_-50px_rgba(21,23,20,0.52)] ${ratioClass[resolvedRatio]} ${toneClass[resolvedTone]} ${className}`}
    >
      {approvedImage && registered ? (
        <>
          <Image
            src={approvedImage}
            alt={registered.alt}
            fill
            sizes={registered.sizes}
            preload={Boolean(registered.preload)}
            className="object-cover"
            style={{ objectPosition: registered.focalPoint }}
          />
          <figcaption className="sr-only">{resolvedTitle}</figcaption>
        </>
      ) : (
        <>
          <div
            className="aurum-tech-grid pointer-events-none absolute inset-0 opacity-70"
            aria-hidden="true"
          />
          <div
            className="absolute inset-x-6 top-6 h-px bg-gradient-to-r from-[#B99B55] via-[#B99B55]/35 to-transparent"
            aria-hidden="true"
          />
          <div className="flex h-full flex-col p-5">
            <div className="flex items-center justify-between gap-4">
              <span
                className={`text-[10px] font-semibold uppercase tracking-[0.18em] ${
                  dark ? "text-[#D8C78D]" : "text-[#6F581F]"
                }`}
              >
                Fotografía oficial pendiente
              </span>
              <span
                className={`flex h-8 w-8 items-center justify-center rounded-full border ${
                  dark
                    ? "border-white/15 text-[#D8C78D]"
                    : "border-[#E6E0D5] text-[#7A5A12]"
                }`}
              >
                <Camera className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </div>

            <figcaption
              className={`relative mt-auto max-w-sm rounded-2xl border p-4 backdrop-blur-sm ${
                dark ? "border-white/10 bg-black/10" : "border-white/50 bg-white/60"
              }`}
            >
              <p className="text-lg font-semibold leading-tight">{resolvedTitle}</p>
              <p className={`mt-3 text-sm leading-relaxed ${mutedText[resolvedTone]}`}>
                {resolvedDescription}
              </p>
            </figcaption>
          </div>
        </>
      )}
    </figure>
  );
}
