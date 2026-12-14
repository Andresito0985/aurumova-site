"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronRight,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  X,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { callLink, siteConfig } from "@/content/site";
import { getIntentForPath, getWhatsAppUrl } from "@/lib/whatsapp-intents";

type NavItem = {
  label: string;
  href: string;
  activeHrefs?: string[];
};

const navItems: NavItem[] = [
  { label: "Inicio", href: "/" },
  {
    label: "Servicios",
    href: "/servicios",
    activeHrefs: ["/servicios", "/programa-metabolico", "/laser-diodo", "/estetica-faciales"],
  },
  { label: "Nuestro enfoque", href: "/nuestro-enfoque" },
  { label: "Conócenos", href: "/equipo" },
  { label: "Preguntas", href: "/preguntas-frecuentes" },
  { label: "Agendar", href: "/agendar-evaluacion" },
];

function isActive(pathname: string, href: string, activeHrefs?: string[]) {
  if (activeHrefs?.some((activeHref) => pathname === activeHref || pathname.startsWith(`${activeHref}/`))) {
    return true;
  }
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Header() {
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [openPathname, setOpenPathname] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const whatsappHref = getWhatsAppUrl(getIntentForPath(pathname));
  const menuOpen = isOpen && openPathname === pathname;

  const closeMenu = () => setIsOpen(false);
  const toggleMenu = () => {
    if (menuOpen) {
      closeMenu();
      return;
    }

    setOpenPathname(pathname);
    setIsOpen(true);
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;

    mobileMenuRef.current
      ?.querySelector<HTMLElement>("a[href]")
      ?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        menuButtonRef.current?.focus();
        return;
      }

      if (event.key !== "Tab") return;
      const focusable = Array.from(
        mobileMenuRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        ) ?? []
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  return (
    <>
      <header
        className="fixed left-0 right-0 top-0 z-50 px-3 pt-3 transition-all duration-300 sm:px-5"
      >
        <div className={`container-max rounded-2xl border px-4 transition-all duration-300 sm:px-5 ${scrolled || menuOpen ? "border-black/10 bg-white/90 shadow-[0_20px_55px_-34px_rgba(21,23,20,0.55)] backdrop-blur-xl" : "border-white/40 bg-white/55 backdrop-blur-lg"}`}>
          <div className="flex h-14 items-center justify-between gap-4 md:h-16">
            <Link
              href="/"
              className="group flex shrink-0 items-center gap-2.5 leading-none"
              onClick={closeMenu}
            >
              <Image
                src="/brand/aurum-nova-monogram-512.png"
                alt=""
                width={32}
                height={32}
                priority
                className="h-8 w-8 shrink-0 object-contain"
              />
              <span className="flex min-w-0 flex-col leading-none">
                <span className="whitespace-nowrap text-lg font-semibold text-[#171717] transition-colors group-hover:text-[#7A5A12] md:text-xl">
                  Aurum Nova
                </span>
                <span className="text-[10px] font-medium uppercase text-[#7A5A12] md:text-xs">
                  Wellness Clinic
                </span>
              </span>
            </Link>

            <nav
              aria-label="Navegación principal"
              className="hidden items-center gap-3 xl:flex 2xl:gap-5"
            >
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={
                    isActive(pathname, item.href, item.activeHrefs) ? "page" : undefined
                  }
                  className={`relative whitespace-nowrap rounded-full px-3 py-2 text-[13px] font-medium text-[#5E625C] transition-colors hover:bg-[#F2F3EF] hover:text-[#354438] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B99B55] 2xl:text-sm ${
                    isActive(pathname, item.href, item.activeHrefs) ? "bg-[#EEF1EC] text-[#354438]" : ""
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="hidden items-center gap-2 xl:flex">
              <a
                href={callLink()}
                aria-label={`Llamar a la clínica ${siteConfig.callDisplay}`}
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#E6E0D5] text-[#68645D] transition-colors hover:border-[#B99B55] hover:text-[#7A5A12] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B99B55] focus-visible:ring-offset-2 focus-visible:ring-offset-white 2xl:w-auto 2xl:px-4"
              >
                <Phone className="h-4 w-4" />
                <span className="ml-2 hidden whitespace-nowrap text-sm font-medium 2xl:inline">
                  {siteConfig.callDisplay}
                </span>
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                data-tracking-source="header_primary"
                className="inline-flex min-h-10 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#1B211D] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#354438] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B99B55] 2xl:px-5"
              >
                <MessageCircle className="h-4 w-4" />
                Coordinar evaluación
              </a>
            </div>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={toggleMenu}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[#171717] transition-colors hover:text-[#7A5A12] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B99B55] focus-visible:ring-offset-2 focus-visible:ring-offset-white xl:hidden"
              aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={menuOpen}
              aria-controls="menu-movil"
            >
              <AnimatePresence mode="wait" initial={false}>
                {menuOpen ? (
                  <motion.span
                    key="close"
                    initial={reduce ? { opacity: 0 } : { rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={reduce ? { opacity: 0 } : { rotate: 90, opacity: 0 }}
                    transition={reduce ? { duration: 0 } : { duration: 0.15 }}
                  >
                    <X className="h-6 w-6" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="open"
                    initial={reduce ? { opacity: 0 } : { rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={reduce ? { opacity: 0 } : { rotate: -90, opacity: 0 }}
                    transition={reduce ? { duration: 0 } : { duration: 0.15 }}
                  >
                    <Menu className="h-6 w-6" />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            ref={mobileMenuRef}
            id="menu-movil"
            role="dialog"
            aria-modal="true"
            aria-label="Menú de navegación"
            initial={reduce ? { opacity: 0 } : { opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, x: "100%" }}
            transition={
              reduce
                ? { duration: 0.12 }
                : { type: "tween", duration: 0.28, ease: "easeInOut" }
            }
            className="fixed inset-0 z-40 flex flex-col bg-white xl:hidden"
          >
            <div className="h-[4.5rem] shrink-0 border-b border-[#E6E0D5] md:h-[5.25rem]" />
            <div className="flex-1 overflow-y-auto px-4 py-5">
              <p className="mb-3 px-3 text-[11px] font-semibold uppercase text-[#68645D]">
                Navegación principal
              </p>
              <nav aria-label="Navegación móvil" className="space-y-1">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={
                      isActive(pathname, item.href, item.activeHrefs) ? "page" : undefined
                    }
                    onClick={closeMenu}
                    className={`flex min-h-12 items-center justify-between rounded-lg px-3 py-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B99B55] focus-visible:ring-offset-2 focus-visible:ring-offset-white ${
                      isActive(pathname, item.href, item.activeHrefs)
                        ? "bg-[#B99B55]/10 text-[#7A5A12]"
                        : "text-[#171717] hover:bg-[#F7F5F0]"
                    }`}
                  >
                    <span className="text-base font-medium">{item.label}</span>
                    <ChevronRight className="h-4 w-4 shrink-0 text-[#B99B55]" />
                  </Link>
                ))}
              </nav>
              <div className="mt-6 rounded-lg border border-[#E6E0D5] bg-[#F7F5F0] p-3">
                <p className="mb-2 text-[11px] font-semibold uppercase text-[#68645D]">
                  Servicios
                </p>
                <div className="grid gap-1.5">
                  {siteConfig.activeServices.map((service) => (
                    <Link
                      key={service.href}
                      href={service.href}
                      onClick={closeMenu}
                      className="flex min-h-10 items-center justify-between rounded-md bg-white px-3 py-2 text-sm font-medium text-[#171717] transition-colors hover:text-[#7A5A12]"
                    >
                      {service.shortLabel}
                      <ChevronRight className="h-3.5 w-3.5 text-[#B99B55]" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="shrink-0 border-t border-[#E6E0D5] bg-[#F7F5F0] p-4">
              <div className="mb-3 rounded-lg border border-[#E6E0D5] bg-white p-3 text-xs leading-relaxed text-[#68645D]">
                <p>
                  <span className="font-semibold text-[#171717]">WhatsApp:</span>{" "}
                  {siteConfig.whatsappDisplay}
                </p>
                <p>
                  <span className="font-semibold text-[#171717]">Llamadas:</span>{" "}
                  {siteConfig.callDisplay}
                </p>
                <p className="mt-1">{siteConfig.addressShort}</p>
              </div>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                data-tracking-source="mobile_menu_primary"
                className="mb-3 flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#B99B55] px-5 py-3 text-sm font-semibold text-[#171717] transition-colors hover:bg-[#8F7331] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171717] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F5F0]"
              >
                <MessageCircle className="h-4 w-4" />
                Coordinar evaluación
              </a>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={callLink()}
                  className="flex min-h-11 items-center justify-center gap-2 rounded-full border border-[#E6E0D5] bg-white px-4 py-2.5 text-sm font-medium text-[#68645D] transition-colors hover:border-[#B99B55] hover:text-[#7A5A12]"
                >
                  <Phone className="h-4 w-4" />
                  Llamar
                </a>
                <a
                  href={siteConfig.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-11 items-center justify-center gap-2 rounded-full border border-[#E6E0D5] bg-white px-4 py-2.5 text-sm font-medium text-[#68645D] transition-colors hover:border-[#B99B55] hover:text-[#7A5A12]"
                >
                  <MapPin className="h-4 w-4" />
                  Ubicación
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
