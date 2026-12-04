import { Suspense } from "react";
import { notFound } from "next/navigation";
import { portfolioData } from "@/data/portfolio";
import { formatDate } from "@/lib/format";
import { CtaSection, TextLink } from "@/components/Sections";

export function generateStaticParams() {
  return portfolioData.journal.map((p) => ({ slug: p.slug }));
}

async function Post({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = portfolioData.journal.find((p) => p.slug === slug);
  if (!post) notFound();
  return (
    <>
      <article className="mx-auto max-w-3xl px-6 pt-16 md:pt-24">
        <p className="text-foreground-soft flex gap-x-2 text-sm">
          <span>{post.category}</span>
          <span aria-hidden="true">-</span>
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span aria-hidden="true">-</span>
          <span>{post.readTime} read</span>
        </p>
        <h1 className="text-foreground mt-6 text-[40px] leading-[1.05] tracking-tight text-balance md:text-[56px]">
          {post.title}
        </h1>
        <p className="text-foreground-muted mt-8 text-xl leading-relaxed">{post.excerpt}</p>
        <div className="mt-12">
          <TextLink href="/journal">Back to the journal</TextLink>
        </div>
      </article>
      <CtaSection />
    </>
  );
}

export default function Page({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense>
      <Post params={params} />
    </Suspense>
  );
}
