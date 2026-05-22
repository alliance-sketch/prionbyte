import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Prionbyte Systems" },
      {
        name: "description",
        content:
          "Founded in Austin, Texas, Prionbyte Systems builds cloud-native interior visualization on AWS. Meet the team and our product story.",
      },
      { property: "og:title", content: "About — Prionbyte Systems" },
      { property: "og:description", content: "Cloud-native interior visualization, built in Austin." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

const timeline = [
  { year: "2025", title: "Founded in Austin", body: "Three engineers from AWS, three designers from local studios — one shared frustration with static 3D mockups." },
  { year: "2025", title: "Prion-Map engine v1", body: "Our spatial inference pipeline lands on EC2 GPU instances. First private beta with Austin interior firms." },
  { year: "2026", title: "Public launch", body: "Virtual Home Decor Planner ships to consumers. 12,000 rooms rendered in the first month." },
  { year: "2026", title: "AWS Marketplace partner", body: "Prionbyte joins the AWS Partner Network as a Spatial Computing ISV." },
  { year: "2026", title: "Design-collab dashboard", body: "Multi-user real-time co-design lands, backed by AWS AppSync." },
];

const team = [
  { name: "Maya Okafor", role: "CEO & Co-founder", bio: "Formerly AWS Solutions Architect. Believes a sofa is a load-bearing decision." },
  { name: "Daniel Reyes", role: "Head of Engineering", bio: "Built rendering pipelines at two game studios before catching the interior-design bug." },
  { name: "Priya Kothari", role: "Lead Designer", bio: "Ran a boutique Austin design firm for nine years. Co-architect of the Prion-Map UI." },
  { name: "Jordan Ashbrook", role: "Cloud Architect", bio: "Lives in EC2 and dreams in IAM policies. Keeps everything under 12ms." },
];

function AboutPage() {
  return (
    <SiteLayout>
      <section className="max-w-7xl mx-auto px-6 md:px-8 pt-20 pb-20">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary">Our story</span>
        <h1 className="mt-6 text-5xl md:text-7xl font-extrabold tracking-tight leading-[0.95] max-w-4xl">
          We're building the way rooms should be{" "}
          <span className="font-serif italic font-normal text-primary">decided.</span>
        </h1>
        <p className="mt-8 max-w-2xl text-lg text-muted-foreground">
          Prionbyte Systems is an Austin-based product studio at the intersection of
          spatial computing and interior design. Our mission: replace guesswork with
          render-accurate previews — for every home, on any device, instantly.
        </p>
      </section>

      <section className="border-y border-border bg-surface py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-8 grid lg:grid-cols-3 gap-12">
          {[
            { t: "Mission", b: "Make the cost of trying-it-out essentially zero, so people commit to rooms they actually love." },
            { t: "Vision", b: "Every furniture purchase begins with a render. Every render is indistinguishable from reality." },
            { t: "Principle", b: "Cloud where it earns its keep — speed, scale, security. Craft everywhere else." },
          ].map((c) => (
            <div key={c.t}>
              <h3 className="font-serif italic text-3xl text-primary mb-4">{c.t}.</h3>
              <p className="text-muted-foreground leading-relaxed">{c.b}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="max-w-7xl mx-auto px-6 md:px-8 py-24">
        <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">Milestones</h2>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            2025 — Present
          </span>
        </div>
        <ol className="relative border-l border-border ml-3">
          {timeline.map((t) => (
            <li key={t.year} className="ml-8 pb-12 group">
              <span className="absolute -left-[7px] size-3 bg-primary rounded-full ring-4 ring-background" />
              <div className="font-mono text-xs text-primary uppercase tracking-widest">{t.year}</div>
              <h4 className="mt-2 text-xl font-bold tracking-tight group-hover:translate-x-1 transition-transform">
                {t.title}
              </h4>
              <p className="mt-2 text-sm text-muted-foreground max-w-2xl">{t.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Team */}
      <section className="border-t border-border bg-surface py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-12">The team</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
            {team.map((m) => (
              <div key={m.name} className="group">
                <div className="aspect-[3/4] bg-foreground/10 mb-4 overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-foreground/40 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute inset-0 grid place-items-center font-serif italic text-5xl text-primary/30 group-hover:scale-110 transition-transform">
                    {m.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                </div>
                <h4 className="font-bold tracking-tight">{m.name}</h4>
                <p className="font-mono text-[10px] uppercase tracking-widest text-primary mt-1">{m.role}</p>
                <p className="text-xs text-muted-foreground mt-3 leading-relaxed">{m.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
