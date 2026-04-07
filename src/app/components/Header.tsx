import { useState } from "react";
import { Link, useLocation } from "react-router";
import { Menu, X, ChevronDown } from "lucide-react";

const navItems = [
  { label: "Products", path: "/products" },
  { label: "Solutions", path: "/solutions" },
  { label: "About", path: "/about" },
  { label: "Resources", path: "/resources" },
  { label: "Where to Buy", path: "/where-to-buy" },
  { label: "Store", path: "/store" },
  { label: "Calculator", path: "/calculator" },
  { label: "Compatibility Guide", path: "/compatibility-guide" },
  { label: "Contact", path: "/contact" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 bg-secondary shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded flex items-center justify-center">
              <span className="text-white text-[20px]" style={{ fontWeight: 800 }}>T</span>
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-white text-[18px] tracking-tight" style={{ fontWeight: 700 }}>TOWER</span>
              <span className="text-accent text-[10px] tracking-[0.2em] uppercase" style={{ fontWeight: 500 }}>Sealants</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`px-3 py-2 text-[13px] rounded transition-colors ${
                  location.pathname === item.path
                    ? "text-accent"
                    : "text-white/80 hover:text-white hover:bg-white/10"
                } ${item.label === "Calculator" ? "!text-accent bg-accent/10 border border-accent/30" : ""}`}
                style={{ fontWeight: 500 }}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <Link
              to="/store"
              className="hidden md:inline-flex bg-primary hover:bg-primary/90 text-white px-5 py-2.5 rounded text-[13px] transition-colors"
              style={{ fontWeight: 600 }}
            >
              Shop Now
            </Link>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden text-white p-2"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="lg:hidden bg-secondary border-t border-white/10">
          <nav className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMobileOpen(false)}
                className={`px-4 py-3 rounded text-[14px] transition-colors ${
                  location.pathname === item.path
                    ? "text-accent bg-white/5"
                    : "text-white/80 hover:text-white hover:bg-white/5"
                }`}
                style={{ fontWeight: 500 }}
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/store"
              onClick={() => setMobileOpen(false)}
              className="mt-2 bg-primary text-white px-4 py-3 rounded text-center text-[14px]"
              style={{ fontWeight: 600 }}
            >
              Shop Now
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
