import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import heroRoom from "@/assets/hero-room.jpg";
import sofaDetail from "@/assets/sofa-detail.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Prionbyte Systems — Virtual Home Decor Planner" },
      {
        name: "description",
        content:
          "Upload your room, drop in virtual furniture, and preview entire layouts in real time. AWS-powered cloud rendering by Prionbyte Systems, Austin TX.",
      },
      { property: "og:title", content: "Prionbyte Systems — Virtual Home Decor Planner" },
      { property: "og:description", content: "Cloud-rendered home decor visualization built on AWS." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Prionbyte Systems",
          url: "/",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Austin",
            addressRegion: "TX",
            addressCountry: "US",
          },
        }),
      },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <SiteLayout>
      {/* HERO */}
      <section className="max-w-7xl mx-auto px-6 md:px-8 pt-16 pb-24">
        <div className="grid lg:grid-cols-[1fr_420px] gap-12 items-start">
          <div className="animate-entrance">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary">
              Austin, TX · AWS-Native
            </span>
            <h1 className="mt-6 text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight text-balance leading-[0.9]">
              Your space.{" "}
              <br />
              <span className="font-serif italic font-normal text-primary">
                Cloud-rendered.
              </span>
            </h1>
            <p className="mt-8 max-w-[48ch] text-lg text-muted-foreground text-pretty">
              Prionbyte Systems leverages AWS Elastic Compute to simulate lighting,
              texture, and spatial weight in real time. Upload your room, drop our
              tokens, and see the future of your home.
            </p>
            <div className="mt-12 flex flex-wrap gap-4">
              <Link
                to="/product"
                className="px-8 py-4 bg-primary text-primary-foreground font-bold uppercase tracking-widest text-sm hover:ring-4 ring-primary/20 transition-all"
              >
                Start Planning
              </Link>
              <Link
                to="/services"
                className="px-8 py-4 border border-border font-bold uppercase tracking-widest text-sm hover:bg-foreground hover:text-background transition-all"
              >
                View Demo
              </Link>
            </div>
          </div>

          {/* Interactive Canvas */}
          <div className="relative animate-entrance [animation-delay:200ms]">
            <div className="aspect-[4/5] bg-secondary rounded-sm overflow-hidden ring-1 ring-black/5 relative group">
              <img
                src={heroRoom}
                alt="A sunlit minimal living room ready to be decorated virtually"
                width={800}
                height={1000}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-1/4 left-[18%] p-4 bg-background/90 border border-border backdrop-blur shadow-xl cursor-move transition-transform hover:scale-105 active:scale-95 group-hover:translate-x-2">
                <div className="size-12 bg-secondary mb-2 rounded-sm" />
                <span className="font-mono text-[10px] block">Eames Chair</span>
                <span className="font-mono text-[10px] text-primary">$4,200</span>
              </div>
              <div className="absolute bottom-1/3 right-[16%] p-4 bg-background/90 border border-border backdrop-blur shadow-xl cursor-move transition-transform hover:scale-105 active:scale-95 group-hover:-translate-y-4">
                <div className="size-16 bg-foreground/40 mb-2 rounded-sm" />
                <span className="font-mono text-[10px] block">Oak Credenza</span>
                <span className="font-mono text-[10px] text-primary">$2,890</span>
              </div>
              <div className="absolute top-6 right-6 flex items-center gap-2 px-3 py-1 bg-foreground text-background rounded-full">
                <div className="size-1.5 bg-green-400 rounded-full animate-pulse" />
                <span className="font-mono text-[10px] uppercase tracking-tighter">
                  AWS Cloud Sync Active
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AWS BAND */}
      <section className="border-y border-border py-12 bg-surface">
        <div className="max-w-7xl mx-auto px-6 md:px-8 flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-[10px] uppercase text-primary">Infrastructure</span>
            <h3 className="text-xl font-bold tracking-tight">Enterprise AWS Integration</h3>
          </div>
          <div className="flex gap-10 md:gap-16 items-center overflow-x-auto no-scrollbar py-4">
            {[
              { label: "Storage (S3)", delay: "2s" },
              { label: "Compute (EC2)", delay: "2.5s" },
              { label: "AI (Lambda)", delay: "1.8s" },
              { label: "Edge (CloudFront)", delay: "2.2s" },
            ].map((n, i, arr) => (
              <div key={n.label} className="flex items-center gap-10 md:gap-16">
                <div className="flex flex-col items-center gap-2">
                  <div
                    className="size-2 bg-primary rounded-full"
                    style={{ animation: `node-pulse ${n.delay} infinite` }}
                  />
                  <span className="font-mono text-[10px] uppercase text-muted-foreground whitespace-nowrap">
                    {n.label}
                  </span>
                </div>
                {i < arr.length - 1 && <div className="w-12 h-px bg-border" />}
              </div>
            ))}
          </div>
          <div className="hidden lg:block">
            <p className="text-[11px] leading-relaxed text-muted-foreground max-w-[24ch]">
              Sub-second latency for real-time furniture rendering across 12 global AWS regions.
            </p>
          </div>
        </div>
      </section>

      {/* FEATURE */}
      <section className="max-w-7xl mx-auto px-6 md:px-8 py-24 md:py-32">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-8 leading-none">
              Texture-accurate <br />
              spatial modeling.
            </h2>
            <div className="space-y-10">
              {[
                {
                  n: "01",
                  t: "Photogrammetry Import",
                  d: "Snap a photo. Our AWS-powered engine extracts room dimensions and light sources automatically.",
                },
                {
                  n: "02",
                  t: "Physics-Based Rendering",
                  d: "Furniture carries real visual weight. We simulate velvet, wool, and wood against your specific lighting.",
                },
                {
                  n: "03",
                  t: "Designs Saved to AWS",
                  d: "Every layout you create is encrypted and synced to your private S3 vault — accessible from any device.",
                },
              ].map((f) => (
                <div key={f.n} className="flex gap-6">
                  <span className="font-mono text-primary text-sm pt-1">{f.n}</span>
                  <div>
                    <h4 className="font-bold uppercase tracking-widest text-xs mb-2">{f.t}</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">{f.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-7 relative">
            <img
              src={sofaDetail}
              alt="Close detail of designer sofa fabric and walnut frame"
              width={1200}
              height={800}
              loading="lazy"
              className="w-full aspect-[3/2] object-cover outline outline-1 -outline-offset-1 outline-black/5"
            />
            <div className="absolute -bottom-8 -left-4 md:-left-8 p-6 md:p-8 bg-background border border-border shadow-2xl max-w-xs hidden md:block">
              <p className="italic text-lg font-serif mb-4 leading-snug">
                "The fidelity is startling. It feels like the chair is actually there
                before the delivery truck even arrives."
              </p>
              <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                Sarah Jenkins, Interior Director
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* SUCCESS STORIES */}
      <section className="border-t border-border bg-surface py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="flex items-end justify-between mb-12 flex-wrap gap-6">
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight max-w-md">
              Designed by people who actually live in their rooms.
            </h2>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary">
              Field Notes · 2026
            </span>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                k: "1,840",
                l: "Rooms rendered this week",
              },
              { k: "94%", l: "Customers buy what they previewed" },
              { k: "11ms", l: "Median AWS render latency" },
            ].map((s) => (
              <div key={s.l} className="border-t border-foreground/20 pt-6">
                <div className="font-serif text-5xl md:text-6xl italic text-primary">{s.k}</div>
                <p className="mt-4 text-sm text-muted-foreground max-w-[28ch]">{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-6 md:px-8 py-24 md:py-32 text-center">
        <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight max-w-3xl mx-auto leading-tight">
          See your next room <span className="font-serif italic font-normal text-primary">before you buy it.</span>
        </h2>
        <div className="mt-10 flex flex-wrap gap-4 justify-center">
          <Link
            to="/product"
            className="px-8 py-4 bg-primary text-primary-foreground font-bold uppercase tracking-widest text-sm hover:ring-4 ring-primary/20 transition-all"
          >
            Launch Planner
          </Link>
          <Link
            to="/contact"
            className="px-8 py-4 border border-border font-bold uppercase tracking-widest text-sm hover:bg-foreground hover:text-background transition-all"
          >
            Talk to us
          </Link>
        </div>
      </section>
    </SiteLayout>
  );
}
