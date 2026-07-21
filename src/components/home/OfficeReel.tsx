"use client";

import { FadeIn } from "@/components/shared/Motion";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SITE } from "@/lib/constants";
import { Instagram, MapPin, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const VIDEO_SRC = "/videos/muzaffarnagar-reel.mp4";

export function OfficeReel() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const tryPlay = async () => {
      try {
        video.muted = true;
        await video.play();
        setPlaying(true);
      } catch {
        setPlaying(false);
      }
    };

    tryPlay();
  }, []);

  const handlePlayClick = async () => {
    const video = videoRef.current;
    if (!video) return;
    try {
      video.muted = false;
      await video.play();
      setPlaying(true);
    } catch {
      setPlaying(false);
    }
  };

  return (
    <section className="section-padding relative overflow-hidden bg-navy">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-gold/15 blur-3xl" />
        <div className="absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-accent/10 blur-3xl" />
      </div>

      <Container className="relative">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_minmax(260px,340px)] lg:gap-16">
          <FadeIn>
            <SectionHeading
              align="left"
              light
              eyebrow="Office Reel"
              title="See AS Job Placement in Muzaffarnagar"
              description="A quick look at our Maple Complex office — real guidance, real presence, real opportunities abroad."
              className="mb-6"
            />

            <p className="inline-flex items-start gap-2 text-sm text-white/70">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <span>{SITE.address.full}</span>
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/contact" variant="gold">
                Visit Our Office
              </Button>
              <Button
                href={SITE.social.instagram}
                variant="outline"
                className="border-white/40 text-white hover:border-white hover:bg-white hover:text-navy"
              >
                <Instagram className="h-4 w-4 shrink-0" />
                Follow on Instagram
              </Button>
            </div>
          </FadeIn>

          <FadeIn
            delay={0.1}
            className="mx-auto w-full max-w-[320px] lg:mx-0 lg:justify-self-end"
          >
            <div className="relative overflow-hidden rounded-[1.75rem] border border-white/15 bg-navy-800 shadow-soft-lg ring-1 ring-gold/20">
              <div className="relative aspect-[9/16] w-full bg-navy-900">
                <video
                  ref={videoRef}
                  src={VIDEO_SRC}
                  className="h-full w-full object-cover"
                  playsInline
                  muted
                  loop
                  preload="metadata"
                  controls={playing}
                  onPlay={() => setPlaying(true)}
                  onPause={() => setPlaying(false)}
                  aria-label="AS Job Placement Muzaffarnagar office Instagram reel"
                />

                {!playing && (
                  <button
                    type="button"
                    onClick={handlePlayClick}
                    className="absolute inset-0 flex items-center justify-center bg-navy/35 transition hover:bg-navy/25"
                    aria-label="Play office reel"
                  >
                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-gold text-navy shadow-gold">
                      <Play className="ml-1 h-7 w-7 fill-current" />
                    </span>
                  </button>
                )}
              </div>

              <div className="border-t border-white/10 px-4 py-3.5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">
                  Muzaffarnagar · Instagram Reel
                </p>
                <p className="mt-1 text-sm text-white/80">
                  AS Job Placement & Finance
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
