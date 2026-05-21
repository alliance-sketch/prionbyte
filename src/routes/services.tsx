import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Prionbyte Systems" },
      {
        name: "description",
        content:
          "Virtual decor visualization, cloud-rendered furniture try-ons, and AWS-powered spatial computing services from Prionbyte Systems.",
      },
      { property: "og:title", content: "Services — Prionbyte Systems" },
      { property: "og:description", content: "AWS-powered interior visualization services." },
      { property: "og:url", content: "/services" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: ServicesPage,
});

const services = [
  {
    n: "01",
    title: "Room Photogrammetry",
    desc: "Phone photo in, geometric reconstruction out. We extract floor plane, walls, light direction, and existing furniture mass.",
    aws: "AWS Lambda + Rekognition",
  },
  {
    n: "02",
    title: "Real-time Furniture Try-on",
    desc: "Drag items from a 12,000-piece catalog into your room. Scale, rotate, swap finishes — all rendered with physical lighting.",
    aws: "EC2 G5 GPU Render Fleet",
  },
  {
    n: "03",
    title: "Palette & Material Studies",
    desc: "Sweep through wall colors, flooring, and accent materials. Save and compare side-by-side studies.",
    aws: "CloudFront Edge Cache",
  },
  {
    n: "04",
    title: "Secure Cloud Vault",
    desc: "Designs encrypted at rest and in transit. Per-user S3 buckets with fine-grained IAM and signed-URL sharing.",
    aws: "S3 + Cognito + KMS",
  },
  {
    n: "05",
    title: "Designer Collaboration",
    desc: "Invite your interior designer or partner. Real-time co-editing, comment threads, version history.",
    aws: "AWS AppSync",
  },
  {
    n: "06",
    title: "Retail Integrations",
    desc: "One-tap shoppable links to partner retailers. Sync your design directly to order with delivery tracking.",
    aws: "API Gateway + EventBridge",
  },
];

function ServicesPage() {
  return (
    <SiteLayout>
      <section className="max-w-7xl mx-auto px-6 md:px-8 pt-20 pb-16">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary">Solutions</span>
        <h1 className="mt-6 text-5xl md:text-7xl font-extrabold tracking-tight leading-[0.95] max-w-4xl">
          Everything to render a room,{" "}
          <span className="font-serif italic font-normal text-primary">on the cloud.</span>
        </h1>
        <p className="mt-8 max-w-2xl text-lg text-muted-foreground">
          Six tightly-integrated services, each backed by a specific AWS capability —
          composed into one calm, fast product surface.
        </p>
      </section>

      {/* Services as numbered editorial rows */}
      <section className="border-t border-border">
        {services.map((s, i) => (
          <div
            key={s.n}
            className="border-b border-border hover:bg-surface transition-colors group"
          >
            <div className="max-w-7xl mx-auto px-6 md:px-8 py-10 grid md:grid-cols-[80px_1fr_1fr_200px] gap-6 items-baseline">
              <span className="font-mono text-primary">{s.n}</span>
              <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight group-hover:translate-x-1 transition-transform">
                {s.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              <span className="font-mono text-[10px] uppercase tracking-widest text-primary md:text-right">
                {s.aws}
              </span>
            </div>
          </div>
        ))}
      </section>

      {/* AWS pipeline infographic */}
      <section className="bg-surface py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary">
            Cloud pipeline
          </span>
          <h2 className="mt-4 text-3xl md:text-5xl font-extrabold tracking-tight max-w-2xl">
            From your phone to a finished render in under a second.
          </h2>
          <div className="mt-16 relative">
            <div className="hidden md:block absolute top-1/2 left-0 right-0 h-px border-t border-dashed border-border" />
            <div className="grid md:grid-cols-5 gap-8 relative">
              {[
                { l: "Upload", s: "Mobile / web client" },
                { l: "Detect", s: "Lambda + Rekognition" },
                { l: "Render", s: "EC2 G5 GPU fleet" },
                { l: "Deliver", s: "CloudFront edge" },
                { l: "Store", s: "Encrypted S3 vault" },
              ].map((n, idx) => (
                <div key={n.l} className="flex flex-col items-center text-center">
                  <div className="size-14 rounded-full bg-background border-2 border-primary grid place-items-center font-mono text-xs text-primary z-10">
                    0{idx + 1}
                  </div>
                  <h4 className="mt-4 font-bold uppercase tracking-widest text-xs">{n.l}</h4>
                  <p className="mt-2 text-xs text-muted-foreground">{n.s}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 md:px-8 py-24 text-center">
        <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight max-w-2xl mx-auto">
          Want a deeper walkthrough?
        </h2>
        <Link
          to="/contact"
          className="mt-8 inline-block px-8 py-4 bg-primary text-primary-foreground font-bold uppercase tracking-widest text-sm hover:ring-4 ring-primary/20 transition-all"
        >
          Book a consultation
        </Link>
      </section>
    </SiteLayout>
  );
}
