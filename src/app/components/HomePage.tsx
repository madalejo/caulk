import { Link } from "react-router";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import {
  Pipette, ShieldCheck, FlaskConical, Flag, Target, Recycle,
  Building2, HardHat, Paintbrush, Home, Waves, Box,
  ArrowRight, CheckCircle2, MapPin, Phone, Mail, Send,
  ChevronRight, Star
} from "lucide-react";
import { motion } from "motion/react";
import { useState, useEffect, useRef } from "react";

const IMG_COMMERCIAL = "https://images.unsplash.com/photo-1770198689898-3602c6105b19?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21tZXJjaWFsJTIwYnVpbGRpbmclMjBleHRlcmlvciUyMG1vZGVybnxlbnwxfHx8fDE3NzU0NTIxMjl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";
const IMG_WINDOW = "https://images.unsplash.com/photo-1662394027253-dc37506c2587?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aW5kb3clMjBpbnN0YWxsYXRpb24lMjBjb250cmFjdG9yfGVufDF8fHx8MTc3NTUzMDQwMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";
const IMG_RESIDENTIAL = "https://images.unsplash.com/photo-1763218161026-dd8bcfa832de?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXNpZGVudGlhbCUyMGhvdXNlJTIwcmVub3ZhdGlvbnxlbnwxfHx8fDE3NzU1MzA4NDR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";
const IMG_WATERPROOF = "https://images.unsplash.com/photo-1591645321243-3adc1e75cfdc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXRlcnByb29maW5nJTIwY29uc3RydWN0aW9uJTIwYnVpbGRpbmd8ZW58MXx8fHwxNzc1NTMwODQ0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";
const IMG_MODULAR = "https://images.unsplash.com/photo-1658929904357-3804be4b4de5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2R1bGFyJTIwY29uc3RydWN0aW9uJTIwcHJlZmFiJTIwYnVpbGRpbmd8ZW58MXx8fHwxNzc1NDU0NzM2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";
const IMG_PAINTING = "https://images.unsplash.com/photo-1775235288784-57296a26b75c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYWludGluZyUyMGNvbnRyYWN0b3IlMjBwcm9mZXNzaW9uYWwlMjB3YWxsfGVufDF8fHx8MTc3NTUzMDg0NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";
const IMG_SIDING = "https://images.unsplash.com/photo-1676591492880-1b82ec5c330b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaWRpbmclMjBpbnN0YWxsYXRpb24lMjBleHRlcmlvciUyMGhvbWV8ZW58MXx8fHwxNzc1NTMwODQ1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";
const IMG_CAULK = "https://images.unsplash.com/photo-1607400201515-c2c41c07d307?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXVsa2luZyUyMHNlYWxhbnQlMjBjb25zdHJ1Y3Rpb24lMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzc1NTMwODQzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";

function AnimatedCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 2000;
          const steps = 60;
          const increment = target / steps;
          let current = 0;
          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              setCount(target);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return <div ref={ref}>{count.toLocaleString()}{suffix}</div>;
}

// US Map SVG with pins
function USMapSection() {
  const locations = [
    { name: "Gainesville, GA (HQ, R&D, Manufacturing)", x: "70%", y: "62%" },
    { name: "Kent, WA (West Coast Distribution)", x: "15%", y: "18%" },
    { name: "Milton, Ontario, CA (Canadian Distribution)", x: "72%", y: "22%" },
    { name: "Oklahoma City, OK (Sales & Marketing)", x: "45%", y: "62%" },
  ];

  return (
    <div className="relative w-full max-w-4xl mx-auto">
      {/* Simple US outline */}
      <svg viewBox="0 0 960 600" className="w-full h-auto" fill="none">
        <path
          d="M 120 80 L 200 60 L 280 70 L 350 50 L 420 55 L 500 40 L 580 50 L 650 30 L 720 40 L 790 35 L 850 50 L 870 80 L 880 130 L 870 180 L 860 230 L 850 280 L 870 330 L 860 380 L 840 410 L 800 420 L 760 450 L 730 480 L 700 500 L 660 490 L 620 500 L 580 510 L 540 500 L 500 490 L 460 500 L 420 490 L 380 480 L 340 470 L 300 460 L 260 440 L 220 420 L 180 400 L 150 380 L 130 350 L 110 300 L 100 250 L 95 200 L 100 150 L 110 110 Z"
          fill="#2a2a2a"
          stroke="#444"
          strokeWidth="2"
        />
        {/* Location pins */}
        {locations.map((loc, i) => (
          <g key={i}>
            <circle
              cx={`${parseFloat(loc.x) / 100 * 960}`}
              cy={`${parseFloat(loc.y) / 100 * 600}`}
              r="8"
              fill="#C8102E"
              stroke="#fff"
              strokeWidth="2"
            />
            <circle
              cx={`${parseFloat(loc.x) / 100 * 960}`}
              cy={`${parseFloat(loc.y) / 100 * 600}`}
              r="16"
              fill="#C8102E"
              fillOpacity="0.2"
            />
          </g>
        ))}
      </svg>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        {locations.map((loc, i) => (
          <span key={i} className="flex items-center gap-1.5 text-[13px] text-white/70 bg-white/5 px-3 py-1.5 rounded-full">
            <MapPin size={12} className="text-primary" />
            {loc.name}
          </span>
        ))}
      </div>
    </div>
  );
}

export function HomePage() {
  const products = [
    { name: "AU-1 Commercial Construction Sealant", desc: "Premium elastomeric acrylic urethane with 70% joint movement, 800% elongation. Lifetime warranty. 17 colors available.", category: "Commercial", color: "bg-primary" },
    { name: "AU-1 Hybrid", desc: "Silyl-terminated polyether technology. Water-ready and paintable in 1 hour. Applies down to 21\u00B0F.", category: "Hybrid", color: "bg-secondary" },
    { name: "Tower Tech 2", desc: "Urethane modified acrylic. 800% elongation, 50% joint movement. Won't yellow. Lifetime warranty.", category: "Residential", color: "bg-[#0066CC]" },
    { name: "AU-1 LAB (Liquid Applied Barrier)", desc: "High-performance elastomeric liquid weather resistive barrier. Spray, brush, or roll. No primer needed.", category: "Waterproofing", color: "bg-[#1a8a4a]" },
  ];

  const projects = [
    { title: "Professional Painting", desc: "Paintable caulks that deliver seamless finishes for interior and exterior projects.", icon: Paintbrush, img: IMG_PAINTING },
    { title: "Commercial Development", desc: "High-performance sealants for curtain walls, expansion joints, and facades.", icon: Building2, img: IMG_COMMERCIAL },
    { title: "Residential Construction", desc: "Durable solutions for new builds and renovation projects.", icon: Home, img: IMG_RESIDENTIAL },
    { title: "Waterproofing", desc: "Proven waterproofing systems for below-grade and wet environments.", icon: Waves, img: IMG_WATERPROOF },
    { title: "Modular Construction", desc: "Fast-curing sealants designed for prefab and modular building systems.", icon: Box, img: IMG_MODULAR },
    { title: "Window, Door & Siding", desc: "Weather-tight seals for fenestration and exterior cladding.", icon: HardHat, img: IMG_SIDING },
  ];

  return (
    <div>
      {/* ========== HERO ========== */}
      <section className="relative min-h-[90vh] flex items-center bg-secondary overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback src={IMG_CAULK} alt="Hero" className="w-full h-full object-cover opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-r from-secondary via-secondary/95 to-secondary/60" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block bg-accent text-secondary px-4 py-1.5 rounded-full text-[12px] tracking-wide mb-6" style={{ fontWeight: 700 }}>
                AU-1 COMMERCIAL CONSTRUCTION SEALANT
              </span>
              <h1 className="text-white text-[36px] sm:text-[48px] lg:text-[60px] leading-[1.1] mb-6" style={{ fontWeight: 800 }}>
                Latest Innovations in{" "}
                <span className="text-primary">Caulks</span> and{" "}
                <span className="text-accent">Sealants.</span>
              </h1>
              <p className="text-white/60 text-[14px] sm:text-[15px] mb-2" style={{ fontWeight: 600 }}>
                Unmatched Service and Quality Since 2006
              </p>
              <p className="text-white/70 text-[16px] sm:text-[18px] leading-relaxed mb-8 max-w-lg">
                Manufacturer of top quality caulks and sealants developed with the highest quality formulations that deliver productivity and efficiencies to the professional painter.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/store"
                  className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded text-[15px] transition-all hover:shadow-lg hover:shadow-primary/25"
                  style={{ fontWeight: 600 }}
                >
                  Shop Products <ArrowRight size={18} />
                </Link>
                <Link
                  to="/where-to-buy"
                  className="inline-flex items-center gap-2 border-2 border-white/30 hover:border-accent text-white hover:text-accent px-8 py-4 rounded text-[15px] transition-all"
                  style={{ fontWeight: 600 }}
                >
                  Where to Buy <ChevronRight size={18} />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
        {/* Decorative accent bar */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-accent to-primary" />
      </section>

      {/* ========== USP ========== */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-primary text-[13px] tracking-widest uppercase" style={{ fontWeight: 600 }}>Why We're Different</span>
            <h2 className="text-secondary text-[32px] sm:text-[40px] mt-2" style={{ fontWeight: 700 }}>
              Engineered for <span className="text-primary">Performance</span>
            </h2>
            <p className="text-muted-foreground text-[16px] mt-4 max-w-2xl mx-auto">
              Every Tower Sealants product is formulated in-house and rigorously tested to exceed industry standards.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Pipette, title: "Vacuum-Filled Tubes", desc: "Eliminates air pockets for consistent, air-free product with no run-out or air pops." },
              { icon: ShieldCheck, title: "Plasticizer-Free", desc: "Prevents paint shiners and long-term degradation for a flawless professional finish." },
              { icon: FlaskConical, title: "TCBSAT-30 Testing", desc: "Proprietary adhesion test across 30 real-world substrates, far exceeding ASTM C-920's 3 substrates." },
              { icon: Flag, title: "100% Made in USA", desc: "Manufactured in Gainesville, Georgia using advanced mixing and vacuum filling technologies." },
              { icon: Target, title: "Zero Callbacks", desc: "Our mission: consistently make the highest quality products that result in zero callbacks." },
              { icon: Recycle, title: "Eco-Friendly Innovation", desc: "Reusable Caulk Tube reduces waste by 85%, more cost-effective per usable ounce." },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group p-8 rounded-lg border border-border hover:border-primary/20 hover:shadow-xl transition-all duration-300 bg-white"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center mb-5 group-hover:bg-primary group-hover:text-white transition-all">
                  <item.icon size={26} className="text-primary group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-secondary text-[18px] mb-2" style={{ fontWeight: 600 }}>{item.title}</h3>
                <p className="text-muted-foreground text-[14px] leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== FEATURED PRODUCTS ========== */}
      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12">
            <div>
              <span className="text-primary text-[13px] tracking-widest uppercase" style={{ fontWeight: 600 }}>Our Products</span>
              <h2 className="text-secondary text-[32px] sm:text-[40px] mt-2" style={{ fontWeight: 700 }}>Featured Products</h2>
            </div>
            <Link to="/products" className="text-primary hover:text-primary/80 text-[14px] flex items-center gap-1 mt-4 sm:mt-0" style={{ fontWeight: 600 }}>
              View All Products <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((p, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-lg overflow-hidden border border-border hover:shadow-xl transition-all group"
              >
                <div className={`h-48 ${p.color} flex items-center justify-center relative overflow-hidden`}>
                  <div className="w-16 h-40 bg-white/20 rounded-full" />
                  <div className="absolute top-3 right-3 bg-white/20 text-white text-[11px] px-2 py-1 rounded" style={{ fontWeight: 600 }}>
                    {p.category}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-secondary text-[17px] mb-2" style={{ fontWeight: 600 }}>{p.name}</h3>
                  <p className="text-muted-foreground text-[13px] leading-relaxed mb-4">{p.desc}</p>
                  <Link to="/products" className="text-primary text-[13px] flex items-center gap-1 hover:gap-2 transition-all" style={{ fontWeight: 600 }}>
                    Learn More <ArrowRight size={14} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== WHY CHOOSE US ========== */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-primary text-[13px] tracking-widest uppercase" style={{ fontWeight: 600 }}>Why Choose Tower Sealants</span>
              <h2 className="text-secondary text-[32px] sm:text-[40px] mt-2 mb-6" style={{ fontWeight: 700 }}>
                The Professional's <span className="text-primary">Choice</span>
              </h2>
              <p className="text-muted-foreground text-[16px] leading-relaxed mb-8">
                Since 2006, Tower Sealants has been the trusted partner for professional painters and contractors who demand nothing less than perfection. Our products are 100% manufactured in the USA with the highest quality formulations.
              </p>
              <div className="space-y-4">
                {[
                  "Vacuum-filled for air-free consistency",
                  "Plasticizer-free formulations",
                  "TCBSAT-30 adhesion tested",
                  "100% Made in USA",
                  "Lifetime warranty on premium products",
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle2 size={20} className="text-primary mt-0.5 shrink-0" />
                    <span className="text-[15px] text-secondary/80">{item}</span>
                  </div>
                ))}
              </div>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 bg-secondary hover:bg-secondary/90 text-white px-6 py-3 rounded text-[14px] mt-8 transition-all"
                style={{ fontWeight: 600 }}
              >
                About Our Company <ArrowRight size={16} />
              </Link>
            </div>
            <div className="relative">
              <ImageWithFallback src={IMG_WINDOW} alt="Professional contractor" className="rounded-lg w-full h-[500px] object-cover" />
              <div className="absolute -bottom-6 -left-6 bg-accent p-6 rounded-lg shadow-xl">
                <div className="text-secondary text-[36px]" style={{ fontWeight: 800 }}>100%</div>
                <div className="text-secondary/70 text-[14px]" style={{ fontWeight: 500 }}>Made in USA</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== PROJECTS / APPLICATIONS ========== */}
      <section className="py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-accent text-[13px] tracking-widest uppercase" style={{ fontWeight: 600 }}>Applications</span>
            <h2 className="text-white text-[32px] sm:text-[40px] mt-2" style={{ fontWeight: 700 }}>
              Projects We <span className="text-primary">Power</span>
            </h2>
            <p className="text-white/60 text-[16px] mt-4 max-w-2xl mx-auto">
              From high-rise commercial facades to residential renovations, our sealants deliver lasting performance across every application.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((p, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative rounded-lg overflow-hidden h-72 cursor-pointer"
              >
                <ImageWithFallback src={p.img} alt={p.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <p.icon size={20} className="text-accent" />
                    <h3 className="text-white text-[18px]" style={{ fontWeight: 600 }}>{p.title}</h3>
                  </div>
                  <p className="text-white/70 text-[13px] leading-relaxed">{p.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== STATS ========== */}
      <section className="py-20 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-white text-[32px] sm:text-[40px]" style={{ fontWeight: 700 }}>
              By The <span className="text-accent">Numbers</span>
            </h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { value: 17, suffix: "+", label: "Products" },
              { value: 90, suffix: "+", label: "Team Members" },
              { value: 50, suffix: "+", label: "States Served" },
              { value: 135, suffix: "+", label: "Downloadable Resources" },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="text-white text-[40px] sm:text-[52px]" style={{ fontWeight: 800 }}>
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-white/70 text-[14px] mt-1" style={{ fontWeight: 500 }}>{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== WHERE WE SERVE ========== */}
      <section className="py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-accent text-[13px] tracking-widest uppercase" style={{ fontWeight: 600 }}>Coverage</span>
            <h2 className="text-white text-[32px] sm:text-[40px] mt-2" style={{ fontWeight: 700 }}>
              Where We <span className="text-primary">Serve</span>
            </h2>
            <p className="text-white/60 text-[16px] mt-4 max-w-2xl mx-auto">
              With our headquarters in Gainesville, GA and distribution centers across North America, we deliver to your jobsite fast.
            </p>
          </div>
          <USMapSection />
        </div>
      </section>

      {/* ========== CONTACT ========== */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <span className="text-primary text-[13px] tracking-widest uppercase" style={{ fontWeight: 600 }}>Get In Touch</span>
              <h2 className="text-secondary text-[32px] sm:text-[40px] mt-2 mb-6" style={{ fontWeight: 700 }}>
                Ready to <span className="text-primary">Start?</span>
              </h2>
              <p className="text-muted-foreground text-[16px] leading-relaxed mb-8">
                Whether you need product recommendations, technical support, or want to become a distributor, our team is ready to help.
              </p>
              <div className="space-y-5">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Phone size={22} className="text-primary" />
                  </div>
                  <div>
                    <div className="text-[13px] text-muted-foreground">Call Us</div>
                    <div className="text-secondary text-[16px]" style={{ fontWeight: 600 }}>(866) 897-7568</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Mail size={22} className="text-primary" />
                  </div>
                  <div>
                    <div className="text-[13px] text-muted-foreground">Email Us</div>
                    <div className="text-secondary text-[16px]" style={{ fontWeight: 600 }}>tech@towersealants.com</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <MapPin size={22} className="text-primary" />
                  </div>
                  <div>
                    <div className="text-[13px] text-muted-foreground">Visit Us</div>
                    <div className="text-secondary text-[16px]" style={{ fontWeight: 600 }}>2095 Memorial Park Dr, Gainesville, GA 30504</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-muted p-8 rounded-lg">
              <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[13px] text-secondary mb-1.5 block" style={{ fontWeight: 500 }}>First Name</label>
                    <input type="text" className="w-full px-4 py-3 rounded border border-border bg-white text-[14px]" placeholder="John" />
                  </div>
                  <div>
                    <label className="text-[13px] text-secondary mb-1.5 block" style={{ fontWeight: 500 }}>Last Name</label>
                    <input type="text" className="w-full px-4 py-3 rounded border border-border bg-white text-[14px]" placeholder="Smith" />
                  </div>
                </div>
                <div>
                  <label className="text-[13px] text-secondary mb-1.5 block" style={{ fontWeight: 500 }}>Email</label>
                  <input type="email" className="w-full px-4 py-3 rounded border border-border bg-white text-[14px]" placeholder="john@company.com" />
                </div>
                <div>
                  <label className="text-[13px] text-secondary mb-1.5 block" style={{ fontWeight: 500 }}>Company</label>
                  <input type="text" className="w-full px-4 py-3 rounded border border-border bg-white text-[14px]" placeholder="Your company name" />
                </div>
                <div>
                  <label className="text-[13px] text-secondary mb-1.5 block" style={{ fontWeight: 500 }}>Message</label>
                  <textarea rows={4} className="w-full px-4 py-3 rounded border border-border bg-white text-[14px] resize-none" placeholder="Tell us about your project..." />
                </div>
                <button className="w-full bg-primary hover:bg-primary/90 text-white py-3.5 rounded text-[15px] flex items-center justify-center gap-2 transition-all" style={{ fontWeight: 600 }}>
                  Send Message <Send size={16} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 bg-accent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-secondary text-[28px] sm:text-[36px] mb-4" style={{ fontWeight: 700 }}>
            Visit Our Online Store
          </h2>
          <p className="text-secondary/70 text-[16px] mb-8 max-w-xl mx-auto">
            Shop Tower Sealants products directly. Fast shipping on all orders.
          </p>
          <Link
            to="/store"
            className="inline-flex items-center gap-2 bg-secondary hover:bg-secondary/90 text-white px-8 py-4 rounded text-[15px] transition-all hover:shadow-lg"
            style={{ fontWeight: 600 }}
          >
            Shop Now <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
}
