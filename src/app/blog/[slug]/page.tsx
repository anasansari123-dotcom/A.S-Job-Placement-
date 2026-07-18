import { PageHero } from "@/components/shared/PageHero";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { BLOG_POSTS } from "@/lib/constants";
import { formatDate } from "@/lib/utils";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return { title: "Article" };
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: { images: [post.image] },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <>
      <PageHero
        title={post.title}
        description={post.excerpt}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "News", href: "/#news" },
          { label: post.category },
        ]}
      />
      <article className="section-padding">
        <Container className="max-w-3xl">
          <div className="relative mb-8 aspect-[16/9] overflow-hidden rounded-3xl">
            <Image
              src={post.image}
              alt={post.title}
              fill
              className="object-cover"
              priority
            />
          </div>
          <div className="mb-6 flex items-center gap-3 text-sm text-ink/50">
            <span className="rounded-full bg-gold/15 px-3 py-1 font-medium text-gold">
              {post.category}
            </span>
            <time>{formatDate(post.date)}</time>
          </div>
          <div className="prose prose-lg max-w-none dark:prose-invert">
            <p className="leading-relaxed text-ink/75 dark:text-slate-300">
              {post.excerpt}
            </p>
            <p className="mt-4 leading-relaxed text-ink/75 dark:text-slate-300">
              At AS Job Placement & Finance, we help clients navigate complex
              immigration processes with clear guidance, accurate documentation,
              and dedicated support. For personalized advice on this topic, book
              a free consultation with our experts in Muzaffarnagar.
            </p>
            <p className="mt-4 leading-relaxed text-ink/75 dark:text-slate-300">
              Requirements and timelines can change based on embassy rules and
              individual profiles. Always verify the latest criteria with our
              consultants before applying.
            </p>
          </div>
          <div className="mt-10">
            <Button href="/contact#inquiry" variant="gold">
              Book Free Consultation
            </Button>
          </div>
        </Container>
      </article>
    </>
  );
}
