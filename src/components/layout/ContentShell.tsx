import Link from "next/link";

export default function ContentShell({ title, eyebrow, intro, children }: { title: string; eyebrow?: string; intro?: string; children: React.ReactNode }) {
  return (
    <div>
      <section className="bg-gradient-to-br from-sand to-blush">
        <div className="container-k py-12 md:py-16">
          <nav className="mb-3 text-xs text-muted" aria-label="Breadcrumb">
            <Link href="/" className="hover:underline">Home</Link> / {title}
          </nav>
          {eyebrow && <p className="text-xs font-bold uppercase tracking-[0.3em] text-kanak-dark">{eyebrow}</p>}
          <h1 className="mt-2 font-display text-4xl font-semibold md:text-5xl">{title}</h1>
          {intro && <p className="mt-3 max-w-2xl text-ink/70">{intro}</p>}
        </div>
      </section>
      <div className="container-k prose-k max-w-3xl py-10">{children}</div>
    </div>
  );
}
