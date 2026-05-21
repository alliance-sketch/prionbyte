import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { useMemo, useState } from "react";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Field Notes — Prionbyte Systems Blog" },
      {
        name: "description",
        content:
          "Essays on home decor, virtual planning, and design trends from the Prionbyte Systems team in Austin.",
      },
      { property: "og:title", content: "Field Notes — Prionbyte Systems" },
      { property: "og:description", content: "Writing on cloud-rendered interior design." },
      { property: "og:url", content: "/blog" },
    ],
    links: [{ rel: "canonical", href: "/blog" }],
  }),
  component: BlogPage,
});

type Post = { slug: string; title: string; tag: string; date: string; excerpt: string };

const posts: Post[] = [
  {
    slug: "rendering-fidelity-2026",
    title: "Why fidelity is finally good enough to commit",
    tag: "Rendering",
    date: "2026-04-12",
    excerpt: "The compute envelope crossed a threshold this year. Here's what changed and what it means for buying decisions.",
  },
  {
    slug: "austin-design-trends",
    title: "What Austin homes are doing differently in 2026",
    tag: "Trends",
    date: "2026-03-28",
    excerpt: "Warm minimalism, modular workspaces, and the return of the wood-paneled accent wall.",
  },
  {
    slug: "aws-cost-of-a-render",
    title: "What does a single room render actually cost on AWS?",
    tag: "Engineering",
    date: "2026-03-15",
    excerpt: "We pulled six months of billing data. The breakdown will surprise no one — and everyone.",
  },
  {
    slug: "designing-for-light",
    title: "Designing for the light you actually have",
    tag: "Design",
    date: "2026-02-22",
    excerpt: "Your west-facing window changes everything. Plan around it, not despite it.",
  },
  {
    slug: "fabric-matters-most",
    title: "Why fabric matters more than form",
    tag: "Design",
    date: "2026-02-04",
    excerpt: "We A/B tested 240 sofa configurations. Material won every comparison.",
  },
  {
    slug: "cognito-deep-dive",
    title: "How we set up Cognito for per-user S3 design vaults",
    tag: "Engineering",
    date: "2026-01-19",
    excerpt: "A reference architecture for fine-grained, signed-URL design sharing.",
  },
];

const tags = ["All", "Design", "Engineering", "Rendering", "Trends"] as const;

function BlogPage() {
  const [query, setQuery] = useState("");
  const [tag, setTag] = useState<(typeof tags)[number]>("All");

  const filtered = useMemo(
    () =>
      posts.filter((p) => {
        const matchTag = tag === "All" || p.tag === tag;
        const q = query.trim().toLowerCase();
        const matchQ = !q || p.title.toLowerCase().includes(q) || p.excerpt.toLowerCase().includes(q);
        return matchTag && matchQ;
      }),
    [query, tag],
  );

  return (
    <SiteLayout>
      <section className="max-w-7xl mx-auto px-6 md:px-8 pt-20 pb-12">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary">Field notes</span>
        <h1 className="mt-6 text-5xl md:text-7xl font-extrabold tracking-tight leading-[0.95] max-w-4xl">
          Writing on rooms,{" "}
          <span className="font-serif italic font-normal text-primary">rendering, and the cloud.</span>
        </h1>
      </section>

      <section className="max-w-7xl mx-auto px-6 md:px-8 pb-24">
        <div className="flex flex-col md:flex-row gap-4 md:items-center md:justify-between mb-10 border-y border-border py-4">
          <div className="flex gap-1 overflow-x-auto no-scrollbar">
            {tags.map((t) => (
              <button
                key={t}
                onClick={() => setTag(t)}
                className={`px-3 py-1.5 text-[10px] font-mono uppercase tracking-widest transition-colors whitespace-nowrap ${
                  t === tag ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles…"
            className="bg-transparent border-b border-border focus:border-primary focus:outline-none px-2 py-1.5 text-sm w-full md:w-64"
          />
        </div>

        <div className="grid md:grid-cols-2 gap-x-10 gap-y-2">
          {filtered.length === 0 && (
            <p className="text-sm text-muted-foreground py-12">No articles match.</p>
          )}
          {filtered.map((p) => (
            <article
              key={p.slug}
              className="group border-b border-border py-8 cursor-pointer"
            >
              <div className="flex justify-between items-baseline gap-4 mb-3">
                <span className="font-mono text-[10px] uppercase tracking-widest text-primary">
                  {p.tag}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  {new Date(p.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                </span>
              </div>
              <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight leading-tight group-hover:text-primary transition-colors">
                {p.title}
              </h3>
              <p className="mt-3 text-sm text-muted-foreground max-w-prose">{p.excerpt}</p>
              <span className="mt-4 inline-block font-mono text-[10px] uppercase tracking-widest text-foreground/60 group-hover:text-primary transition-colors">
                Read essay →
              </span>
            </article>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
