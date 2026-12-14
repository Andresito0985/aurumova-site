"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { trackEvent, trackWhatsAppClick } from "@/lib/tracking";

const compactLabel = (anchor: HTMLAnchorElement) => {
  const explicit = anchor.dataset.trackingSource;
  if (explicit) return explicit;

  const label =
    anchor.getAttribute("aria-label")?.trim() ||
    anchor.textContent?.replace(/\s+/g, " ").trim() ||
    "link";

  return label.slice(0, 80);
};

const ACTIVE_SERVICE_PATHS = new Set([
  "/programa-metabolico",
  "/laser-diodo",
  "/estetica-faciales",
]);

export default function ConversionTracker() {
  const pathname = usePathname();
  const previousPath = useRef(pathname);

  useEffect(() => {
    if (pathname === previousPath.current) return;

    window.gtag?.("event", "page_view", {
      page_path: pathname,
      page_location: window.location.href,
    });
    window.fbq?.("track", "PageView");
    previousPath.current = pathname;
  }, [pathname]);

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const anchor = target.closest<HTMLAnchorElement>("a[href]");
      if (!anchor) return;

      const href = anchor.href;
      const source = `${window.location.pathname}:${compactLabel(anchor)}`;

      if (/https?:\/\/(wa\.me|api\.whatsapp\.com)\//i.test(href)) {
        trackWhatsAppClick(source);
        return;
      }

      if (href.startsWith("tel:")) {
        trackEvent("call_click", { source });
        return;
      }

      if (/https?:\/\/(maps\.app\.goo\.gl|www\.google\.com\/maps|maps\.google\.com)\//i.test(href)) {
        trackEvent("map_click", { source });
        return;
      }

      if (/https?:\/\/(www\.)?instagram\.com\//i.test(href)) {
        trackEvent("instagram_click", { source });
        return;
      }

      const destination = new URL(href, window.location.origin);
      if (
        destination.origin === window.location.origin &&
        destination.pathname === "/agendar-evaluacion"
      ) {
        trackEvent("booking_start", { source });
        return;
      }

      if (
        destination.origin === window.location.origin &&
        ACTIVE_SERVICE_PATHS.has(destination.pathname)
      ) {
        trackEvent("service_select", {
          source,
          service: destination.pathname.slice(1),
        });
      }
    };

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return null;
}
