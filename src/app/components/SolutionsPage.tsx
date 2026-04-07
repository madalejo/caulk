import { PageHeader } from "./PageShell";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Paintbrush, Building2, Home, Waves, Box, HardHat, ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { motion } from "motion/react";

const solutions = [
  { title: "Professional Painting", desc: "Tower Sealants are developed with formulations that deliver productivity and efficiencies to the professional painter. Our plasticizer-free products like Tower Tech 2 and Accelerator prevent paint shiners and cracking, ensuring a flawless finish every time.", products: "Tower Tech 2, Accelerator, Accura Plus, Accura", icon: Paintbrush, img: "https://images.unsplash.com/photo-1775235288784-57296a26b75c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYWludGluZyUyMGNvbnRyYWN0b3IlMjBwcm9mZXNzaW9uYWwlMjB3YWxsfGVufDF8fHx8MTc3NTUzMDg0NXww&ixlib=rb-4.1.0&q=80&w=1080" },
  { title: "Commercial Development", desc: "AU-1 Commercial Construction Sealant provides 70% joint movement and exceeds ASTM C-920 for demanding commercial applications. From expansion joints to curtain walls, our products deliver lifetime performance on every project.", products: "AU-1, AU-1 Hybrid, AU-1 LAB", icon: Building2, img: "https://images.unsplash.com/photo-1770198689898-3602c6105b19?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21tZXJjaWFsJTIwYnVpbGRpbmclMjBleHRlcmlvciUyMG1vZGVybnxlbnwxfHx8fDE3NzU0NTIxMjl8MA&ixlib=rb-4.1.0&q=80&w=1080" },
  { title: "Residential Construction", desc: "Tower Residential sealant is designed for use with Tyvek Weatherization Systems and all house wraps. Combined with our full line of residential products, we provide complete sealing solutions for every home.", products: "Tower Residential, Ex-Cell, Tub & Tile, Tower Silicone", icon: Home, img: "https://images.unsplash.com/photo-1763218161026-dd8bcfa832de?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXNpZGVudGlhbCUyMGhvdXNlJTIwcmVub3ZhdGlvbnxlbnwxfHx8fDE3NzU1MzA4NDR8MA&ixlib=rb-4.1.0&q=80&w=1080" },
  { title: "Waterproofing", desc: "AU-1 LAB Liquid Applied Barrier provides permanent protection against moisture intrusion around building openings. Spray, brush, or roll — no primer needed. Meets AAMA 714-22 and ABAA requirements.", products: "AU-1 LAB, AU-1, AU-1 Hybrid", icon: Waves, img: "https://images.unsplash.com/photo-1591645321243-3adc1e75cfdc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXRlcnByb29maW5nJTIwY29uc3RydWN0aW9uJTIwYnVpbGRpbmd8ZW58MXx8fHwxNzc1NTMwODQ0fDA&ixlib=rb-4.1.0&q=80&w=1080" },
  { title: "Modular Construction", desc: "Our high-performance sealants meet the unique demands of modular and prefabricated construction. Fast cure times, extreme flexibility, and reliable adhesion ensure modules arrive job-ready.", products: "AU-1, AU-1 Hybrid, Tower Tech 2", icon: Box, img: "https://images.unsplash.com/photo-1658929904357-3804be4b4de5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2R1bGFyJTIwY29uc3RydWN0aW9uJTIwcHJlZmFiJTIwYnVpbGRpbmd8ZW58MXx8fHwxNzc1NDU0NzM2fDA&ixlib=rb-4.1.0&q=80&w=1080" },
  { title: "Window, Door & Siding", desc: "AU-1 provides molecular-level bonding for window, door, and siding installations. No primer required, 17 colors available, and fast lead times of approximately 5 days for stock orders.", products: "AU-1, AU-1 Hybrid, Tower Residential", icon: HardHat, img: "https://images.unsplash.com/photo-1676591492880-1b82ec5c330b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaWRpbmclMjBpbnN0YWxsYXRpb24lMjBleHRlcmlvciUyMGhvbWV8ZW58MXx8fHwxNzc1NTMwODQ1fDA&ixlib=rb-4.1.0&q=80&w=1080" },
];

export function SolutionsPage() {
  return (
    <div>
      <PageHeader title="Solutions" subtitle="Tower Sealants delivers tailored solutions for every industry and application." accent="Industry Solutions" />
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {solutions.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${i % 2 === 1 ? "lg:direction-rtl" : ""}`}
            >
              <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <s.icon size={24} className="text-primary" />
                  </div>
                  <h3 className="text-secondary text-[24px]" style={{ fontWeight: 700 }}>{s.title}</h3>
                </div>
                <p className="text-muted-foreground text-[15px] leading-relaxed mb-4">{s.desc}</p>
                <p className="text-muted-foreground text-[13px] mb-6"><span className="text-secondary" style={{ fontWeight: 600 }}>Related Products:</span> {s.products}</p>
                <Link to="/products" className="inline-flex items-center gap-2 text-primary text-[14px] hover:gap-3 transition-all" style={{ fontWeight: 600 }}>
                  View Related Products <ArrowRight size={16} />
                </Link>
              </div>
              <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                <ImageWithFallback src={s.img} alt={s.title} className="rounded-lg w-full h-72 object-cover" />
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
