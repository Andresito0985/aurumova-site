"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

// Rutas con identidad propia: traen su navegación y su pie, así que no llevan
// el header, el footer ni los botones flotantes de Aurum Nova.
const STANDALONE_ROUTES = ["/visae"];

export default function SiteChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const standalone = STANDALONE_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`),
  );

  return standalone ? null : children;
}
