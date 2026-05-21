import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { useState, useRef, type DragEvent } from "react";
import heroRoom from "@/assets/hero-room.jpg";
import bedroom from "@/assets/room-bedroom.jpg";
import office from "@/assets/room-office.jpg";

export const Route = createFileRoute("/product")({
  head: () => ({
    meta: [
      { title: "Product — Virtual Home Decor Planner | Prionbyte Systems" },
      {
        name: "description",
        content:
          "The Virtual Home Decor Planner: drag and drop furniture into a photo of your room, preview palettes, save designs to your AWS cloud vault.",
      },
      { property: "og:title", content: "Virtual Home Decor Planner — Prionbyte Systems" },
      { property: "og:description", content: "Drag-and-drop interior visualization in your browser." },
      { property: "og:url", content: "/product" },
    ],
    links: [{ rel: "canonical", href: "/product" }],
  }),
  component: ProductPage,
});

type Furniture = { id: string; label: string; price: string; tone: string };

const catalog: Furniture[] = [
  { id: "f1", label: "Eames Lounge", price: "$4,200", tone: "bg-amber-900" },
  { id: "f2", label: "Bouclé Sofa", price: "$3,800", tone: "bg-amber-100" },
  { id: "f3", label: "Oak Credenza", price: "$2,890", tone: "bg-amber-700" },
  { id: "f4", label: "Marble Coffee", price: "$1,650", tone: "bg-stone-200" },
  { id: "f5", label: "Floor Lamp", price: "$640", tone: "bg-stone-800" },
  { id: "f6", label: "Wool Rug 8x10", price: "$1,200", tone: "bg-orange-200" },
];

const rooms = [
  { id: "living", label: "Living Room", img: heroRoom },
  { id: "bedroom", label: "Bedroom", img: bedroom },
  { id: "office", label: "Home Office", img: office },
];

type Placed = { id: string; furniture: Furniture; x: number; y: number };

function ProductPage() {
  const [room, setRoom] = useState(rooms[0]);
  const [placed, setPlaced] = useState<Placed[]>([]);
  const dragItem = useRef<Furniture | null>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<"signin" | "signup">("signin");

  function onDragStart(f: Furniture) {
    dragItem.current = f;
  }
  function onDrop(e: DragEvent<HTMLDivElement>) {
    e.preventDefault();
    const f = dragItem.current;
    if (!f || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setPlaced((p) => [...p, { id: crypto.randomUUID(), furniture: f, x, y }]);
    dragItem.current = null;
  }
  function clear() {
    setPlaced([]);
  }

  return (
    <SiteLayout>
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 md:px-8 pt-20 pb-12">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary">Platform</span>
        <h1 className="mt-6 text-5xl md:text-7xl font-extrabold tracking-tight leading-[0.95] max-w-4xl">
          The Virtual Home Decor{" "}
          <span className="font-serif italic font-normal text-primary">Planner.</span>
        </h1>
        <p className="mt-8 max-w-2xl text-lg text-muted-foreground">
          Pick a room. Drag in furniture. Iterate until it feels right. Everything you
          save lives in your private AWS cloud vault.
        </p>
      </section>

      {/* Interactive planner */}
      <section className="max-w-7xl mx-auto px-6 md:px-8 pb-24">
        <div className="grid lg:grid-cols-[1fr_320px] gap-6">
          {/* Canvas */}
          <div className="bg-surface border border-border p-3">
            <div className="flex items-center justify-between mb-3 px-2">
              <div className="flex gap-1">
                {rooms.map((r) => (
                  <button
                    key={r.id}
                    onClick={() => {
                      setRoom(r);
                      setPlaced([]);
                    }}
                    className={`px-3 py-1.5 text-[10px] font-mono uppercase tracking-widest transition-colors ${
                      r.id === room.id
                        ? "bg-foreground text-background"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {r.label}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-3">
                <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground hidden sm:flex items-center gap-2">
                  <span className="size-1.5 bg-green-500 rounded-full animate-pulse" />
                  AWS sync · {placed.length} items
                </span>
                <button
                  onClick={clear}
                  className="font-mono text-[10px] uppercase tracking-widest text-primary hover:text-foreground"
                >
                  Clear
                </button>
              </div>
            </div>
            <div
              ref={canvasRef}
              onDragOver={(e) => e.preventDefault()}
              onDrop={onDrop}
              className="relative aspect-[4/3] overflow-hidden ring-1 ring-black/5 select-none"
            >
              <img
                src={room.img}
                alt={room.label}
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
              />
              {placed.length === 0 && (
                <div className="absolute inset-0 grid place-items-center pointer-events-none">
                  <span className="bg-background/80 backdrop-blur px-4 py-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                    Drag furniture from the library →
                  </span>
                </div>
              )}
              {placed.map((p) => (
                <div
                  key={p.id}
                  className="absolute p-3 bg-background/90 border border-border backdrop-blur shadow-xl -translate-x-1/2 -translate-y-1/2 animate-float-up"
                  style={{ left: `${p.x}%`, top: `${p.y}%` }}
                >
                  <div className={`size-10 mb-1.5 ${p.furniture.tone}`} />
                  <span className="font-mono text-[9px] block">{p.furniture.label}</span>
                  <span className="font-mono text-[9px] text-primary">{p.furniture.price}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Library */}
          <aside className="border border-border bg-background p-4">
            <h3 className="font-mono text-[10px] uppercase tracking-widest text-primary mb-4">
              Furniture Library
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {catalog.map((f) => (
                <div
                  key={f.id}
                  draggable
                  onDragStart={() => onDragStart(f)}
                  className="p-3 border border-border bg-surface cursor-grab active:cursor-grabbing hover:border-primary transition-colors"
                >
                  <div className={`h-10 w-full mb-2 ${f.tone}`} />
                  <div className="font-mono text-[9px] uppercase tracking-wider">{f.label}</div>
                  <div className="font-mono text-[9px] text-primary mt-0.5">{f.price}</div>
                </div>
              ))}
            </div>
            <div className="mt-6 p-3 bg-foreground text-background">
              <div className="font-mono text-[9px] uppercase tracking-widest opacity-70">
                Tip
              </div>
              <p className="text-xs mt-1 leading-relaxed">
                Drag any item onto the canvas. Switch rooms to start fresh.
              </p>
            </div>
          </aside>
        </div>
      </section>

      {/* Dashboard preview */}
      <section className="border-y border-border bg-surface py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary">
              Dashboard
            </span>
            <h2 className="mt-4 text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
              Every design,{" "}
              <span className="font-serif italic font-normal text-primary">
                always with you.
              </span>
            </h2>
            <p className="mt-6 text-muted-foreground max-w-md">
              Saved layouts, version history, palette studies, and shopping lists —
              synced across every device through your private AWS account.
            </p>
            <ul className="mt-8 space-y-3 text-sm text-muted-foreground">
              {["Unlimited saved designs", "Version timeline with rollback", "Shoppable export to retail partners", "Designer-collaboration invites"].map((t) => (
                <li key={t} className="flex gap-3">
                  <span className="font-mono text-primary">→</span> {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-background border border-border p-4 shadow-2xl">
            <div className="flex items-center justify-between px-2 py-1 border-b border-border">
              <div className="flex gap-1.5">
                <span className="size-2 rounded-full bg-foreground/20" />
                <span className="size-2 rounded-full bg-foreground/20" />
                <span className="size-2 rounded-full bg-foreground/20" />
              </div>
              <span className="font-mono text-[9px] uppercase tracking-widest text-muted-foreground">
                prionbyte.app/dashboard
              </span>
              <span />
            </div>
            <div className="grid grid-cols-3 gap-2 p-3">
              {[heroRoom, bedroom, office, heroRoom, bedroom, office].map((src, i) => (
                <div key={i} className="aspect-square overflow-hidden bg-secondary">
                  <img src={src} alt="" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
            <div className="border-t border-border px-3 py-2 flex justify-between font-mono text-[9px] uppercase tracking-widest text-muted-foreground">
              <span>24 designs · 3 rooms</span>
              <span className="text-primary">Synced to AWS</span>
            </div>
          </div>
        </div>
      </section>

      {/* Sign in / Sign up */}
      <section className="max-w-md mx-auto px-6 md:px-8 py-24" id="signin">
        <div className="border border-border bg-background p-8">
          <div className="flex border-b border-border mb-6">
            {(["signin", "signup"] as const).map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                className={`flex-1 pb-3 font-mono text-[10px] uppercase tracking-widest transition-colors ${
                  mode === m ? "border-b-2 border-primary text-foreground" : "text-muted-foreground"
                }`}
              >
                {m === "signin" ? "Sign in" : "Create account"}
              </button>
            ))}
          </div>
          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              alert(`${mode === "signin" ? "Sign in" : "Sign up"} flow connects to AWS Cognito in production.`);
            }}
          >
            {mode === "signup" && (
              <div>
                <label className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  Name
                </label>
                <input
                  required
                  className="mt-2 w-full bg-surface border border-border px-3 py-2.5 text-sm focus:outline-none focus:border-primary"
                />
              </div>
            )}
            <div>
              <label className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                Email
              </label>
              <input
                type="email"
                required
                className="mt-2 w-full bg-surface border border-border px-3 py-2.5 text-sm focus:outline-none focus:border-primary"
              />
            </div>
            <div>
              <label className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                Password
              </label>
              <input
                type="password"
                required
                minLength={8}
                className="mt-2 w-full bg-surface border border-border px-3 py-2.5 text-sm focus:outline-none focus:border-primary"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 bg-primary text-primary-foreground font-bold uppercase tracking-widest text-xs hover:ring-4 ring-primary/20 transition-all"
            >
              {mode === "signin" ? "Sign in" : "Create account"}
            </button>
            <p className="text-[10px] text-muted-foreground text-center font-mono uppercase tracking-widest">
              Secured by AWS Cognito
            </p>
          </form>
        </div>
      </section>
    </SiteLayout>
  );
}
