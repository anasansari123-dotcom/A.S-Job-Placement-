"use client";

import { NAV_LINKS, SITE } from "@/lib/constants";
import { cn, telLink, whatsappLink } from "@/lib/utils";
import { useScrolled } from "@/hooks/useScroll";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  Menu,
  MessageCircle,
  Moon,
  Phone,
  Sun,
  X,
} from "lucide-react";
import { useTheme } from "next-themes";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export function Navbar() {
  const scrolled = useScrolled(20);
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  const [desktopServices, setDesktopServices] = useState(false);
  const [mobileServices, setMobileServices] = useState(false);

  useEffect(() => setMounted(true), []);
  useEffect(() => {
    setOpen(false);
    setMobileServices(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  if (pathname.startsWith("/admin")) return null;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-[100] w-full border-b border-gold/20 bg-[#0B1F4D] shadow-md transition-shadow duration-300",
        (scrolled || open) && "shadow-soft-lg"
      )}
    >
      <nav className="relative z-[101] mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:h-20 sm:px-6 lg:px-8">
        <Link href="/" className="relative z-10 flex min-w-0 items-center gap-2.5">
          <Image
            src="/images/logo.png"
            alt={SITE.name}
            width={56}
            height={56}
            className="h-10 w-10 shrink-0 rounded-full object-cover ring-2 ring-gold/40 sm:h-12 sm:w-12 md:h-14 md:w-14"
            priority
          />
          <div className="min-w-0">
            <p className="truncate font-display text-xs font-bold leading-tight text-white sm:text-sm md:text-base">
              AS JOB PLACEMENT
            </p>
            <p className="text-[10px] font-medium tracking-wider text-gold sm:text-xs">
              & FINANCE
            </p>
          </div>
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);

            if ("children" in link && link.children) {
              return (
                <li
                  key={link.label}
                  className="relative"
                  onMouseEnter={() => setDesktopServices(true)}
                  onMouseLeave={() => setDesktopServices(false)}
                >
                  <button
                    type="button"
                    className={cn(
                      "flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition",
                      active || desktopServices
                        ? "text-gold"
                        : "text-white/90 hover:text-gold"
                    )}
                  >
                    {link.label}
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 transition",
                        desktopServices && "rotate-180"
                      )}
                    />
                  </button>
                  <AnimatePresence>
                    {desktopServices && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        className="absolute left-0 top-full w-56 rounded-2xl border border-white/10 bg-navy-800 p-2 shadow-soft-lg"
                      >
                        {link.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            className="block rounded-xl px-4 py-2.5 text-sm text-white/90 transition hover:bg-white/5 hover:text-gold"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            }

            return (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className={cn(
                    "rounded-lg px-3 py-2 text-sm font-medium transition",
                    active ? "text-gold" : "text-white/90 hover:text-gold"
                  )}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-1.5 sm:gap-2">
          {mounted && (
            <button
              type="button"
              aria-label="Toggle theme"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="hidden rounded-xl p-2.5 text-white/90 transition hover:bg-white/10 hover:text-gold sm:inline-flex"
            >
              {theme === "dark" ? (
                <Sun className="h-5 w-5" />
              ) : (
                <Moon className="h-5 w-5" />
              )}
            </button>
          )}
          <a
            href={telLink()}
            className="hidden items-center gap-2 rounded-xl border border-white/25 bg-white/15 px-3 py-2 text-sm font-semibold text-white transition hover:border-gold hover:bg-gold hover:text-navy md:inline-flex"
          >
            <Phone className="h-4 w-4" />
            Call Now
          </a>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-xl bg-[#25D366] px-3 py-2 text-sm font-semibold text-white transition hover:brightness-110 md:inline-flex"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp
          </a>
          <button
            type="button"
            className="inline-flex rounded-xl border border-gold/40 p-2 text-white lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="max-h-[calc(100svh-4rem)] overflow-y-auto border-t border-white/10 bg-[#071433] lg:hidden"
          >
            <div className="space-y-1 px-4 py-4 pb-28">
              {NAV_LINKS.map((link) => {
                if ("children" in link && link.children) {
                  return (
                    <div key={link.label} className="rounded-xl">
                      <button
                        type="button"
                        onClick={() => setMobileServices((v) => !v)}
                        className="flex w-full items-center justify-between rounded-xl px-4 py-3.5 text-left text-sm font-medium text-white hover:bg-white/5"
                        aria-expanded={mobileServices}
                      >
                        <span className={mobileServices ? "text-gold" : ""}>
                          {link.label}
                        </span>
                        <ChevronDown
                          className={cn(
                            "h-5 w-5 text-gold transition-transform",
                            mobileServices && "rotate-180"
                          )}
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {mobileServices && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.22 }}
                            className="overflow-hidden"
                          >
                            <div className="mb-2 ml-2 space-y-0.5 border-l border-gold/30 pl-3">
                              {link.children.map((child) => (
                                <Link
                                  key={child.href}
                                  href={child.href}
                                  onClick={() => setOpen(false)}
                                  className="block rounded-lg px-3 py-2.5 text-sm text-white/75 transition hover:bg-white/5 hover:text-gold"
                                >
                                  {child.label}
                                </Link>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-xl px-4 py-3.5 text-sm font-medium text-white hover:bg-white/5 hover:text-gold"
                  >
                    {link.label}
                  </Link>
                );
              })}

              <div className="grid grid-cols-2 gap-3 pt-4">
                <a
                  href={telLink()}
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gold-gradient text-sm font-semibold text-navy shadow-gold"
                >
                  <Phone className="h-4 w-4 shrink-0" />
                  Call
                </a>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] text-sm font-semibold text-white"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" />
                  WhatsApp
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
