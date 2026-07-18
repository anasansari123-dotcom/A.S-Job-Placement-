"use client";

import { FadeIn, Stagger, StaggerItem } from "@/components/shared/Motion";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { OFFICE_IMAGES } from "@/lib/office";
import Image from "next/image";

type OfficeGalleryProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
  className?: string;
};

export function OfficeGallery({
  eyebrow = "Visit Us",
  title = "Our Muzaffarnagar Office",
  description = "Shop N-11, First Floor, Maple Complex, Ansari Road — walk in for a free consultation.",
  className = "section-padding bg-surface dark:bg-navy-800/40",
}: OfficeGalleryProps) {
  const [hero, ...rest] = OFFICE_IMAGES;

  return (
    <section className={className}>
      <Container>
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          description={description}
        />

        <div className="mt-10 grid gap-4 md:grid-cols-12 md:gap-5">
          <FadeIn className="relative min-h-[280px] overflow-hidden rounded-3xl md:col-span-7 md:min-h-[420px]">
            <Image
              src={hero.src}
              alt={hero.alt}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 58vw"
              priority={false}
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/80 to-transparent px-5 py-4">
              <p className="text-sm font-medium text-white">{hero.caption}</p>
            </div>
          </FadeIn>

          <Stagger className="grid grid-cols-2 gap-4 md:col-span-5 md:grid-cols-1 md:gap-5">
            {rest.slice(0, 2).map((img) => (
              <StaggerItem key={img.src}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-3xl md:aspect-auto md:min-h-[200px]">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 50vw, 30vw"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/75 to-transparent px-4 py-3">
                    <p className="text-xs font-medium text-white sm:text-sm">
                      {img.caption}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>

        <Stagger className="mt-4 grid gap-4 sm:grid-cols-2 md:mt-5">
          {rest.slice(2).map((img) => (
            <StaggerItem key={img.src}>
              <div className="relative aspect-[16/10] overflow-hidden rounded-3xl">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, 50vw"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/75 to-transparent px-4 py-3">
                  <p className="text-sm font-medium text-white">{img.caption}</p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
