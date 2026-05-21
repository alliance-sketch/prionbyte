import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="border-t border-border mt-12 px-6 md:px-8 py-16 bg-secondary">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-12">
        <div className="space-y-6 max-w-xs">
          <span className="text-xl font-extrabold tracking-tighter uppercase italic">
            Prionbyte
          </span>
          <p className="text-[11px] font-mono uppercase tracking-widest text-muted leading-relaxed">
            © {new Date().getFullYear()} Prionbyte Systems
            <br />
            Austin, Texas — United States
          </p>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Cloud-rendered interior visualization for the modern home.
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-10">
          <div className="space-y-4">
            <h5 className="text-[10px] font-mono uppercase tracking-widest text-primary">Company</h5>
            <ul className="text-xs space-y-2 text-muted-foreground">
              <li><Link to="/about" className="hover:text-foreground">Story</Link></li>
              <li><Link to="/services" className="hover:text-foreground">AWS Infra</Link></li>
              <li><Link to="/contact" className="hover:text-foreground">Contact</Link></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h5 className="text-[10px] font-mono uppercase tracking-widest text-primary">Platform</h5>
            <ul className="text-xs space-y-2 text-muted-foreground">
              <li><Link to="/product" className="hover:text-foreground">Planner</Link></li>
              <li><Link to="/product" className="hover:text-foreground">Dashboard</Link></li>
              <li><Link to="/blog" className="hover:text-foreground">Resources</Link></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h5 className="text-[10px] font-mono uppercase tracking-widest text-primary">Legal</h5>
            <ul className="text-xs space-y-2 text-muted-foreground">
              <li><a href="#" className="hover:text-foreground">Privacy</a></li>
              <li><a href="#" className="hover:text-foreground">Cloud SLA</a></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
