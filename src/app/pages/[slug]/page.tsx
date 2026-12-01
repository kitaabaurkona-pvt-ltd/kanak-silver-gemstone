import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ContentShell from "@/components/layout/ContentShell";
import { PAGES } from "@/lib/data/content";

export function generateStaticParams() {
  return Object.keys(PAGES).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/pages/[slug]">): Promise<Metadata> {
  const p = PAGES[(await params).slug];
  return p ? { title: p.title } : {};
}

export default async function ContentPage({ params }: PageProps<"/pages/[slug]">) {
  const p = PAGES[(await params).slug];
  if (!p) notFound();
  return (
    <ContentShell title={p.title} eyebrow={p.eyebrow} intro={p.intro}>
      {p.body}
    </ContentShell>
  );
}
