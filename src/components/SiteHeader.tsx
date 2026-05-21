import { Link } from "@tanstack/react-router";
import logo from "@/assets/logo.png";
import { useState } from "react";

const nav = [
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/product", label: "Product" },
  { to: "/blog", label: "Blog" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between px-6 md:px-8 py-5 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="flex items-center gap-8">
        <Link to="/" className="flex items-center gap-2 group">
          <img src={logo} alt="Prionbyte Systems" width={28} height={28} className="size-7" />
          <span className="text-lg font-extrabold tracking-tighter uppercase italic">Prionbyte</span>
        </Link>
        <div className="hidden md:flex gap-6 text-sm font-medium text-muted">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="hover:text-foreground transition-colors"
              activeProps={{ className: "text-foreground" }}
            >
              {n.label}
            </Link>
          ))}
        </div>
      </div>
      <div className="flex items-center gap-4">
        <span className="font-mono text-[10px] uppercase tracking-widest text-muted hidden sm:block">
          Austin, TX / 30.26°N
        </span>
        <Link
          to="/contact"
          className="px-5 py-2 bg-foreground text-background text-xs font-bold uppercase tracking-widest hover:bg-primary transition-colors"
        >
          Contact
        </Link>
        <button
          className="md:hidden text-xs font-mono uppercase"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      {open && (
        <div className="absolute top-full left-0 right-0 bg-background border-b border-border md:hidden flex flex-col p-6 gap-4">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="text-sm font-medium"
              onClick={() => setOpen(false)}
            >
              {n.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
