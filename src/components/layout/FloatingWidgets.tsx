"use client";

import { useScrollProgress, useScrolled } from "@/hooks/useScroll";
import { telLink, whatsappLink } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, MessageCircle, Phone } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export function ScrollProgress() {
  const pathname = usePathname();
  const progress = useScrollProgress();
  if (pathname.startsWith("/admin")) return null;
  return (
    <div className="pointer-events-none fixed left-0 top-0 z-[60] h-1 w-full">
      <div
        className="h-full bg-gold-gradient"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}

export function FloatingWidgets() {
  const pathname = usePathname();
  const scrolled = useScrolled(400);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
  }, []);

  if (pathname.startsWith("/admin")) return null;

  return (
    <>
      {/* CSS-visible sticky CTA — no JS delay / no layout pop-in */}
      <div className="mobile-sticky-cta fixed inset-x-0 bottom-0 z-40 flex border-t border-navy/10 bg-white/95 p-3 backdrop-blur dark:bg-navy-900/95 md:hidden">
        <a
          href={telLink()}
          className="mr-2 flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-navy text-sm font-semibold text-white"
        >
          <Phone className="h-4 w-4 shrink-0" />
          Call
        </a>
        <Link
          href="/contact#inquiry"
          className="flex h-12 flex-1 items-center justify-center rounded-xl bg-gold-gradient text-sm font-semibold text-navy"
        >
          Apply Now
        </Link>
      </div>

      <div className="fixed bottom-[4.75rem] right-3 z-40 flex flex-col items-end gap-3 md:bottom-6 md:right-6">
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp chat"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-soft-lg transition hover:scale-105 sm:h-14 sm:w-14"
        >
          <MessageCircle className="h-6 w-6 sm:h-7 sm:w-7" />
        </a>
        <a
          href={telLink()}
          aria-label="Call now"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-navy text-gold shadow-soft-lg ring-2 ring-gold/40 transition hover:scale-105 sm:h-14 sm:w-14"
        >
          <Phone className="h-5 w-5 sm:h-6 sm:w-6" />
        </a>
        <AnimatePresence>
          {ready && scrolled && (
            <motion.button
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.2 }}
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Back to top"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-navy/15 bg-white text-navy shadow-soft dark:bg-navy-800 dark:text-white"
            >
              <ArrowUp className="h-5 w-5" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}

export function CookieConsent() {
  const pathname = usePathname();
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (pathname.startsWith("/admin")) return;
    if (localStorage.getItem("as_cookie_ok")) return;
    // Show after idle — no layout shift of page content (fixed overlay)
    const t = setTimeout(() => setShow(true), 4000);
    return () => clearTimeout(t);
  }, [pathname]);

  if (pathname.startsWith("/admin") || !show) return null;

  return (
    <div className="fixed bottom-24 left-4 right-4 z-50 mx-auto max-w-lg rounded-2xl border border-navy/10 bg-white p-4 shadow-soft-lg md:bottom-6 md:left-6 md:right-auto dark:bg-navy-800">
      <p className="text-sm text-ink/80 dark:text-slate-200">
        We use cookies to improve your experience. By continuing you agree to
        our{" "}
        <Link href="/privacy-policy" className="text-gold underline">
          Privacy Policy
        </Link>
        .
      </p>
      <button
        type="button"
        onClick={() => {
          localStorage.setItem("as_cookie_ok", "1");
          setShow(false);
        }}
        className="mt-3 rounded-xl bg-navy px-4 py-2 text-sm font-semibold text-white"
      >
        Accept
      </button>
    </div>
  );
}

export function ConsultationPopup() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (pathname.startsWith("/admin")) return;
    if (sessionStorage.getItem("as_popup_shown")) return;
    const t = setTimeout(() => {
      setOpen(true);
      sessionStorage.setItem("as_popup_shown", "1");
    }, 20000);
    return () => clearTimeout(t);
  }, [pathname]);

  if (pathname.startsWith("/admin") || !open) return null;

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-navy/60 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-md rounded-3xl bg-white p-6 shadow-soft-lg sm:p-8 dark:bg-navy-800">
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="absolute right-4 top-4 text-ink/40 hover:text-navy dark:text-white/50"
          aria-label="Close"
        >
          ✕
        </button>
        <p className="text-sm font-semibold uppercase tracking-widest text-gold">
          Free Consultation
        </p>
        <h3 className="mt-2 font-display text-2xl font-bold text-navy dark:text-white">
          Need Visa Assistance?
        </h3>
        <p className="mt-2 text-sm text-ink/70 dark:text-slate-300">
          Book a free consultation with our experts and take the first step
          toward your global career.
        </p>
        <div className="mt-6 flex flex-col gap-2 sm:flex-row">
          <Link
            href="/contact#inquiry"
            onClick={() => setOpen(false)}
            className="flex-1 rounded-xl bg-gold-gradient py-3 text-center text-sm font-semibold text-navy"
          >
            Apply Now
          </Link>
          <a
            href={whatsappLink("Hi, I want a free consultation.")}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 rounded-xl border border-navy/15 py-3 text-center text-sm font-semibold text-navy dark:text-white"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
