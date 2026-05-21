import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { useState } from "react";
import { z } from "zod";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Prionbyte Systems" },
      {
        name: "description",
        content:
          "Reach Prionbyte Systems in Austin, Texas for inquiries, consultations, and partnerships around the Virtual Home Decor Planner.",
      },
      { property: "og:title", content: "Contact — Prionbyte Systems" },
      { property: "og:description", content: "Get in touch with our Austin team." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

const schema = z.object({
  name: z.string().trim().min(1, "Name required").max(100),
  email: z.string().trim().email("Valid email required").max(255),
  topic: z.enum(["inquiry", "consultation", "partnership"]),
  message: z.string().trim().min(10, "Tell us a little more").max(1500),
});

function ContactPage() {
  const [status, setStatus] = useState<"idle" | "sent" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const parsed = schema.safeParse({
      name: fd.get("name"),
      email: fd.get("email"),
      topic: fd.get("topic"),
      message: fd.get("message"),
    });
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      parsed.error.issues.forEach((i) => {
        errs[i.path[0] as string] = i.message;
      });
      setErrors(errs);
      setStatus("error");
      return;
    }
    setErrors({});
    // In production, this submits to a server function that forwards via AWS SES.
    const mailto = `mailto:hello@prionbyte.systems?subject=${encodeURIComponent(
      `[${parsed.data.topic}] ${parsed.data.name}`,
    )}&body=${encodeURIComponent(parsed.data.message + "\n\n— " + parsed.data.name + " (" + parsed.data.email + ")")}`;
    window.location.href = mailto;
    setStatus("sent");
    e.currentTarget.reset();
  }

  return (
    <SiteLayout>
      <section className="max-w-7xl mx-auto px-6 md:px-8 pt-20 pb-12">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary">Contact</span>
        <h1 className="mt-6 text-5xl md:text-7xl font-extrabold tracking-tight leading-[0.95] max-w-4xl">
          Tell us about{" "}
          <span className="font-serif italic font-normal text-primary">your space.</span>
        </h1>
      </section>

      <section className="max-w-7xl mx-auto px-6 md:px-8 pb-24 grid lg:grid-cols-[1fr_400px] gap-12">
        {/* Form */}
        <form onSubmit={onSubmit} className="space-y-6 border border-border bg-surface p-8">
          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <label className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                Name
              </label>
              <input
                name="name"
                maxLength={100}
                className="mt-2 w-full bg-background border border-border px-3 py-2.5 text-sm focus:outline-none focus:border-primary"
              />
              {errors.name && <p className="mt-1 text-xs text-destructive">{errors.name}</p>}
            </div>
            <div>
              <label className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                Email
              </label>
              <input
                name="email"
                type="email"
                maxLength={255}
                className="mt-2 w-full bg-background border border-border px-3 py-2.5 text-sm focus:outline-none focus:border-primary"
              />
              {errors.email && <p className="mt-1 text-xs text-destructive">{errors.email}</p>}
            </div>
          </div>
          <div>
            <label className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              Topic
            </label>
            <select
              name="topic"
              defaultValue="inquiry"
              className="mt-2 w-full bg-background border border-border px-3 py-2.5 text-sm focus:outline-none focus:border-primary"
            >
              <option value="inquiry">General inquiry</option>
              <option value="consultation">Design consultation</option>
              <option value="partnership">Partnership</option>
            </select>
          </div>
          <div>
            <label className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              Message
            </label>
            <textarea
              name="message"
              rows={6}
              maxLength={1500}
              className="mt-2 w-full bg-background border border-border px-3 py-2.5 text-sm focus:outline-none focus:border-primary resize-none"
            />
            {errors.message && <p className="mt-1 text-xs text-destructive">{errors.message}</p>}
          </div>
          <button
            type="submit"
            className="w-full py-4 bg-primary text-primary-foreground font-bold uppercase tracking-widest text-sm hover:ring-4 ring-primary/20 transition-all"
          >
            Send message
          </button>
          {status === "sent" && (
            <p className="text-xs text-primary font-mono uppercase tracking-widest">
              Opening your mail client…
            </p>
          )}
        </form>

        {/* Location */}
        <aside className="space-y-8">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary">
              Headquarters
            </span>
            <p className="mt-3 font-serif italic text-3xl text-foreground leading-tight">
              Austin, Texas
              <br />
              United States
            </p>
            <p className="mt-4 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              30.2672° N · 97.7431° W
            </p>
          </div>
          <div className="aspect-square w-full bg-surface border border-border overflow-hidden">
            <iframe
              title="Austin, Texas map"
              className="w-full h-full grayscale-[40%]"
              src="https://www.openstreetmap.org/export/embed.html?bbox=-97.81%2C30.22%2C-97.67%2C30.32&layer=mapnik&marker=30.2672%2C-97.7431"
              loading="lazy"
            />
          </div>
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary">
              Email
            </span>
            <p className="mt-2 text-sm">
              <a className="hover:text-primary" href="mailto:hello@prionbyte.systems">
                hello@prionbyte.systems
              </a>
            </p>
          </div>
        </aside>
      </section>
    </SiteLayout>
  );
}
