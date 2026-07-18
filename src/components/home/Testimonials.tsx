"use client";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { TestimonialItem } from "@/lib/content";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

export function Testimonials({
  testimonials,
}: {
  testimonials: TestimonialItem[];
}) {
  const [index, setIndex] = useState(0);
  const list = testimonials.length ? testimonials : [];

  useEffect(() => {
    if (list.length < 2) return;
    const t = setInterval(
      () => setIndex((i) => (i + 1) % list.length),
      5000
    );
    return () => clearInterval(t);
  }, [list.length]);

  if (!list.length) return null;

  const item = list[index % list.length];

  return (
    <section className="section-padding bg-navy-gradient text-white">
      <Container>
        <SectionHeading
          light
          eyebrow="Testimonials"
          title="What Our Clients Say"
          description="Real success stories from people who trusted AS Job Placement & Finance."
        />
        <div className="relative mx-auto max-w-3xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${item.name}-${index}`}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.4 }}
              className="rounded-3xl border border-white/15 bg-white/10 p-8 shadow-glass backdrop-blur-xl md:p-10"
            >
              <div className="mb-4 flex gap-1">
                {Array.from({ length: item.rating || 5 }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-gold text-gold" />
                ))}
              </div>
              <p className="text-lg leading-relaxed text-white/90 md:text-xl">
                “{item.comment}”
              </p>
              <div className="mt-6 flex items-center gap-4">
                {item.image && (
                  <Image
                    src={item.image}
                    alt={item.name}
                    width={56}
                    height={56}
                    className="h-14 w-14 rounded-full object-cover ring-2 ring-gold/50"
                  />
                )}
                <div>
                  <p className="font-display font-semibold">{item.name}</p>
                  <p className="text-sm text-gold">{item.role}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
          {list.length > 1 && (
            <div className="mt-6 flex items-center justify-center gap-3">
              <button
                aria-label="Previous"
                onClick={() =>
                  setIndex((i) => (i - 1 + list.length) % list.length)
                }
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 hover:bg-gold hover:text-navy"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              {list.map((_, i) => (
                <button
                  key={i}
                  aria-label={`Go to slide ${i + 1}`}
                  onClick={() => setIndex(i)}
                  className={`h-2.5 rounded-full transition-all ${
                    i === index ? "w-8 bg-gold" : "w-2.5 bg-white/30"
                  }`}
                />
              ))}
              <button
                aria-label="Next"
                onClick={() => setIndex((i) => (i + 1) % list.length)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 hover:bg-gold hover:text-navy"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
