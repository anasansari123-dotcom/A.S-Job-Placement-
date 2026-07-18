"use client";

import { FadeIn } from "@/components/shared/Motion";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { FaqItem } from "@/lib/content";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useMemo, useState } from "react";

export function FaqSection({
  faqs,
  limit,
  showSearch = false,
}: {
  faqs: FaqItem[];
  limit?: number;
  showSearch?: boolean;
}) {
  const [open, setOpen] = useState<number | null>(0);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(faqs.map((f) => f.category)))],
    [faqs]
  );

  const filtered = faqs
    .filter((f) => {
      const matchCat = category === "All" || f.category === category;
      const matchQ =
        !query ||
        f.question.toLowerCase().includes(query.toLowerCase()) ||
        f.answer.toLowerCase().includes(query.toLowerCase());
      return matchCat && matchQ;
    })
    .slice(0, limit || faqs.length);

  return (
    <section className="section-padding bg-surface dark:bg-navy-800/40">
      <Container>
        <SectionHeading
          eyebrow="FAQ"
          title="Frequently Asked Questions"
          description="Quick answers to common questions about visas, passports, and our services."
        />

        {showSearch && (
          <FadeIn className="mx-auto mb-8 max-w-2xl space-y-4">
            <input
              type="search"
              placeholder="Search questions..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full rounded-xl border border-navy/15 bg-white px-4 py-3 outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 dark:border-white/15 dark:bg-navy-800"
            />
            <div className="flex flex-wrap gap-2">
              {categories.map((c) => (
                <button
                  key={c}
                  onClick={() => setCategory(c)}
                  className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                    category === c
                      ? "bg-navy text-white"
                      : "bg-white text-navy hover:bg-navy/5 dark:bg-navy-800 dark:text-white"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </FadeIn>
        )}

        <div className="mx-auto max-w-3xl space-y-3">
          {filtered.map((faq, i) => {
            const isOpen = open === i;
            return (
              <FadeIn key={`${faq.question}-${i}`} delay={i * 0.04}>
                <div className="overflow-hidden rounded-2xl border border-navy/8 bg-white shadow-soft dark:border-white/10 dark:bg-navy-800">
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="font-display font-semibold text-navy dark:text-white">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-gold transition ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <p className="border-t border-navy/5 px-5 py-4 text-sm leading-relaxed text-ink/70 dark:border-white/10 dark:text-slate-300">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </FadeIn>
            );
          })}
        </div>

        {limit && (
          <div className="mt-10 text-center">
            <Button href="/faq" variant="outline">
              View All FAQs
            </Button>
          </div>
        )}
      </Container>
    </section>
  );
}
