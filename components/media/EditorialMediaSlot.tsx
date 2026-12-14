import Image from "next/image";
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

export default function EditorialMediaSlot({
  category,
  title,
  aspectRatio,
  priority,
  tone,
  className = "",
}: EditorialMediaSlotProps) {
  const registered = getWebsiteMediaSlot(category);

  // Until an official photo is approved the slot renders nothing: public
  // pages never show "photo pending" frames. Parents that reserve a column
  // for the photo check hasApprovedMedia() and collapse to text-only.
  if (!registered || registered.status !== "approved" || !registered.src) return null;

  const resolvedTitle = title ?? registered.title ?? "Fotografía oficial";
  const resolvedRatio = aspectRatio ?? registered.aspectRatio ?? "4:5";
  const resolvedPriority = priority ?? registered.priority ?? "P1";
  const resolvedTone = tone ?? registered.tone ?? "ivory";

  return (
    <figure
      data-media-slot={category}
      data-photo-priority={resolvedPriority}
      data-photo-ratio={resolvedRatio}
      data-photo-status="approved"
      className={`relative overflow-hidden rounded-2xl border shadow-[0_28px_70px_-50px_rgba(21,23,20,0.52)] ${ratioClass[resolvedRatio]} ${toneClass[resolvedTone]} ${className}`}
    >
      <Image
        src={registered.src}
        alt={registered.alt}
        fill
        sizes={registered.sizes}
        preload={Boolean(registered.preload)}
        className="object-cover"
        style={{ objectPosition: registered.focalPoint }}
      />
      <figcaption className="sr-only">{resolvedTitle}</figcaption>
    </figure>
  );
}
