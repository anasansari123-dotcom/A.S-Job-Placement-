"use client";

import { BLOG_POSTS } from "@/lib/constants";
import { formatDate } from "@/lib/utils";
import { Stagger, StaggerItem } from "@/components/shared/Motion";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import Image from "next/image";
import Link from "next/link";

export function BlogPreview() {
  return (
    <section className="section-padding bg-white dark:bg-navy-900">
      <Container>
        <SectionHeading
          eyebrow="Latest News"
          title="Insights & Immigration Updates"
          description="Stay informed with expert guides and the latest visa news."
        />
        <Stagger className="grid gap-6 md:grid-cols-3">
          {BLOG_POSTS.map((post) => (
            <StaggerItem key={post.slug}>
              <article className="group overflow-hidden rounded-2xl border border-navy/8 bg-white shadow-soft transition hover:-translate-y-1 hover:shadow-soft-lg dark:border-white/10 dark:bg-navy-800">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-gold px-3 py-1 text-xs font-semibold text-navy">
                    {post.category}
                  </span>
                </div>
                <div className="p-5">
                  <time className="text-xs text-ink/50 dark:text-slate-400">
                    {formatDate(post.date)}
                  </time>
                  <h3 className="mt-2 font-display text-lg font-semibold text-navy dark:text-white">
                    <Link href={`/blog/${post.slug}`} className="hover:text-gold">
                      {post.title}
                    </Link>
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm text-ink/65 dark:text-slate-300">
                    {post.excerpt}
                  </p>
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
