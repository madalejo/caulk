import { Link } from "react-router";
import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin, Youtube } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-secondary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-primary rounded flex items-center justify-center">
                <span className="text-white text-[20px]" style={{ fontWeight: 800 }}>T</span>
              </div>
              <div className="flex flex-col leading-tight">
                <span className="text-white text-[18px] tracking-tight" style={{ fontWeight: 700 }}>TOWER</span>
                <span className="text-accent text-[10px] tracking-[0.2em] uppercase" style={{ fontWeight: 500 }}>Sealants</span>
              </div>
            </div>
            <p className="text-white/60 text-[14px] leading-relaxed">
              Manufacturer of top quality caulks and sealants. Unmatched service and quality since 2006. 100% Made in USA.
            </p>
            <div className="flex gap-3 mt-4">
              <a href="#" className="text-white/60 hover:text-white transition-colors"><Facebook size={18} /></a>
              <a href="#" className="text-white/60 hover:text-white transition-colors"><Instagram size={18} /></a>
              <a href="#" className="text-white/60 hover:text-white transition-colors"><Linkedin size={18} /></a>
              <a href="#" className="text-white/60 hover:text-white transition-colors"><Youtube size={18} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-accent mb-4 text-[14px]" style={{ fontWeight: 600 }}>Quick Links</h4>
            <div className="flex flex-col gap-2">
              {[
                { label: "Products", path: "/products" },
                { label: "Solutions", path: "/solutions" },
                { label: "Where to Buy", path: "/where-to-buy" },
                { label: "About Us", path: "/about" },
                { label: "Store", path: "/store" },
              ].map((item) => (
                <Link key={item.path} to={item.path} className="text-white/60 hover:text-white text-[14px] transition-colors">
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-accent mb-4 text-[14px]" style={{ fontWeight: 600 }}>Resources</h4>
            <div className="flex flex-col gap-2">
              {[
                { label: "Resources", path: "/resources" },
                { label: "FAQs", path: "/resources#faqs" },
                { label: "Calculator", path: "/calculator" },
                { label: "Compatibility Guide", path: "/compatibility-guide" },
                { label: "Contact Us", path: "/contact" },
              ].map((item) => (
                <Link key={item.path} to={item.path} className="text-white/60 hover:text-white text-[14px] transition-colors">
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-accent mb-4 text-[14px]" style={{ fontWeight: 600 }}>Contact</h4>
            <div className="flex flex-col gap-3 text-[14px]">
              <div className="flex items-center gap-2 text-white/60">
                <Phone size={16} className="text-primary" />
                <span>(866) 897-7568</span>
              </div>
              <div className="flex items-center gap-2 text-white/60">
                <Mail size={16} className="text-primary" />
                <span>tech@towersealants.com</span>
              </div>
              <div className="flex items-start gap-2 text-white/60">
                <MapPin size={16} className="text-primary mt-0.5" />
                <span>2095 Memorial Park Dr,<br />Gainesville, GA 30504</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/40 text-[13px]">&copy; 2026 Tower Sealants. All rights reserved.</p>
          <div className="flex gap-6 text-[13px]">
            <a href="#" className="text-white/40 hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="text-white/40 hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
