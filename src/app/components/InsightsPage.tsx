import { PageHeader } from "./PageShell";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Calendar, ArrowRight, Tag } from "lucide-react";
import { motion } from "motion/react";

const articles = [
  { title: "Why Plasticizer-Free Sealants Prevent Paint Shiners", date: "Mar 28, 2026", category: "Technical", img: "https://images.unsplash.com/photo-1607400201515-c2c41c07d307?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXVsa2luZyUyMHNlYWxhbnQlMjBjb25zdHJ1Y3Rpb24lMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzc1NTMwODQzfDA&ixlib=rb-4.1.0&q=80&w=1080", excerpt: "Learn how plasticizers in conventional caulks migrate into paint films causing unsightly shine-through, and why Tower\u2019s plasticizer-free formulations like AU-1 and Tower Tech 2 eliminate this problem entirely." },
  { title: "TCBSAT-30: The Gold Standard in Adhesion Testing", date: "Mar 15, 2026", category: "Innovation", img: "https://images.unsplash.com/photo-1658929904357-3804be4b4de5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2R1bGFyJTIwY29uc3RydWN0aW9uJTIwcHJlZmFiJTIwYnVpbGRpbmd8ZW58MXx8fHwxNzc1NDU0NzM2fDA&ixlib=rb-4.1.0&q=80&w=1080", excerpt: "ASTM C-920 tests adhesion on just 3 substrates. Tower\u2019s proprietary TCBSAT-30 test validates performance across 30 real-world materials \u2014 from vinyl and Kynar to concrete and EIFS." },
  { title: "Vacuum-Filled vs. Standard Tubes: What Contractors Need to Know", date: "Feb 22, 2026", category: "Best Practices", img: "https://images.unsplash.com/photo-1591645321243-3adc1e75cfdc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXRlcnByb29maW5nJTIwY29uc3RydWN0aW9uJTIwYnVpbGRpbmd8ZW58MXx8fHwxNzc1NTMwODQ0fDA&ixlib=rb-4.1.0&q=80&w=1080", excerpt: "Air pockets in caulk tubes cause run-out, air pops, and wasted product. Discover how Tower\u2019s advanced vacuum filling technology delivers consistent, air-free product every time." },
  { title: "AU-1 Hybrid: Cold-Weather Sealing Down to 21\u00B0F", date: "Feb 10, 2026", category: "Products", img: "https://images.unsplash.com/photo-1770198689898-3602c6105b19?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21tZXJjaWFsJTIwYnVpbGRpbmclMjBleHRlcmlvciUyMG1vZGVybnxlbnwxfHx8fDE3NzU0NTIxMjl8MA&ixlib=rb-4.1.0&q=80&w=1080", excerpt: "When temperatures drop, most sealants fail. AU-1 Hybrid\u2019s silyl-terminated polyether technology applies in wet conditions and below freezing, curing to a water-ready state in just 1 hour." },
  { title: "Benjamin Moore Compatibility: Choosing the Right Sealant", date: "Jan 30, 2026", category: "Guides", img: "https://images.unsplash.com/photo-1662394027253-dc37506c2587?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aW5kb3clMjBpbnN0YWxsYXRpb24lMjBjb250cmFjdG9yfGVufDF8fHx8MTc3NTUzMDQwMHww&ixlib=rb-4.1.0&q=80&w=1080", excerpt: "Not all sealants work with every paint system. Our compatibility guide helps you match Tower products with Benjamin Moore primers and topcoats for guaranteed performance." },
  { title: "The Reusable Caulk Tube: 85% Less Waste on Every Job", date: "Jan 15, 2026", category: "Sustainability", img: "https://images.unsplash.com/photo-1676591492880-1b82ec5c330b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaWRpbmclMjBpbnN0YWxsYXRpb24lMjBleHRlcmlvciUyMGhvbWV8ZW58MXx8fHwxNzc1NTMwODQ1fDA&ixlib=rb-4.1.0&q=80&w=1080", excerpt: "Tower\u2019s innovative Reusable Caulk Tube is changing the industry. More cost-effective per usable ounce and dramatically reducing jobsite waste \u2014 here\u2019s how it works." },
];

export function InsightsPage() {
  return (
    <div>
      <PageHeader title="Insights & Articles" subtitle="Expert knowledge from Tower Sealants on caulks, sealants, and professional applications" accent="Knowledge Base" />
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((a, i) => (
              <motion.article
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="rounded-lg border border-border overflow-hidden hover:shadow-xl transition-all group cursor-pointer"
              >
                <div className="h-48 overflow-hidden">
                  <ImageWithFallback src={a.img} alt={a.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-[11px] text-primary bg-primary/10 px-2 py-1 rounded" style={{ fontWeight: 600 }}>{a.category}</span>
                    <span className="text-[12px] text-muted-foreground flex items-center gap-1"><Calendar size={12} /> {a.date}</span>
                  </div>
                  <h3 className="text-secondary text-[17px] mb-2" style={{ fontWeight: 600 }}>{a.title}</h3>
                  <p className="text-muted-foreground text-[13px] leading-relaxed mb-4">{a.excerpt}</p>
                  <span className="text-primary text-[13px] flex items-center gap-1" style={{ fontWeight: 600 }}>
                    Read More <ArrowRight size={14} />
                  </span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
