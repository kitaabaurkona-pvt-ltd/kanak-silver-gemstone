import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ContentShell from "@/components/layout/ContentShell";
import { POLICIES } from "@/lib/data/content";

export function generateStaticParams() {
  return Object.keys(POLICIES).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/policies/[slug]">): Promise<Metadata> {
  const p = POLICIES[(await params).slug];
  return p ? { title: p.title } : {};
}

export default async function PolicyPage({ params }: PageProps<"/policies/[slug]">) {
  const p = POLICIES[(await params).slug];
  if (!p) notFound();
  return (
    <ContentShell title={p.title} eyebrow="Policies" intro="Last updated: 1 December 2026">
      {p.body}
    </ContentShell>
  );
}
