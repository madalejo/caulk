import { Link } from "react-router";
import { PageHeader } from "./PageShell";
import { ExternalLink, Phone, ShoppingCart } from "lucide-react";
import { useState } from "react";
import { motion } from "motion/react";

const categories = ["All", "Commercial", "Professional", "Residential", "Specialty"];

const categoryColors: Record<string, string> = {
  Commercial: "bg-primary",
  Professional: "bg-secondary",
  Residential: "bg-[#0066CC]",
  Specialty: "bg-[#D4600E]",
};

const products = [
  { name: "AU-1 10.1 oz (Case of 12)", price: "From $83.88", desc: "Premium elastomeric acrylic urethane. 17 colors available.", category: "Commercial", url: "https://shop.towersealants.com/products/au-1-10oz" },
  { name: "AU-1 20 oz (Case of 12)", price: "$131.88", desc: "Premium construction sealant in sausage packs. 11 colors.", category: "Commercial", url: "https://shop.towersealants.com/products/au-1-20oz" },
  { name: "AU-1 2 Gallon", price: "$129.99", desc: "Bulk format for large commercial projects. 11 colors.", category: "Commercial", url: "https://shop.towersealants.com/products/au-1-2-gal" },
  { name: "AU-1 5 Gallon", price: "$259.99", desc: "Maximum value for high-volume applications. 11 colors.", category: "Commercial", url: "https://shop.towersealants.com/products/au-1-5-gal" },
  { name: "AU-1 Hybrid 10.1 oz (Case of 12)", price: "$107.99", desc: "STPE technology. Paintable in 1 hour. Applies down to 21\u00B0F.", category: "Commercial", url: "https://shop.towersealants.com/products/au-1-hybrid-10oz" },
  { name: "AU-1 Hybrid 20 oz (Case of 12)", price: "$179.88", desc: "Hybrid sealant in sausage packs for commercial use.", category: "Commercial", url: "https://shop.towersealants.com/products/au-1-hybrid-20oz" },
  { name: "AU-1 LAB 1 Gallon", price: "$55.00", desc: "Liquid applied barrier. Spray, brush, or roll.", category: "Commercial", url: "https://shop.towersealants.com/products/au-1-lab" },
  { name: "AU-1 LAB 5 Gallon", price: "$265.00", desc: "Liquid applied barrier in bulk format.", category: "Commercial", url: "https://shop.towersealants.com/products/au-1-lab" },
  { name: "AU-1 Elastomeric Patching", price: "$45.99", desc: "Extremely flexible patching compound. 4 variants.", category: "Commercial", url: "https://shop.towersealants.com/products/au-1-elastomeric-patching-compound" },
  { name: "Accelerator (Case of 12)", price: "$53.88", desc: "Spray paint immediately. Prevents paint cracking.", category: "Professional", url: "https://shop.towersealants.com/products/accelerator" },
  { name: "Accura Plus (Case of 12)", price: "$47.88", desc: "Siliconized acrylic with elastomeric properties.", category: "Professional", url: "https://shop.towersealants.com/products/accura-plus" },
  { name: "Tower Residential (Case of 12)", price: "$89.99", desc: "For Tyvek systems and house wraps. 800% elongation.", category: "Residential", url: "https://shop.towersealants.com/products/tower-residential" },
  { name: "Tower Silicone (Case of 12)", price: "$107.76", desc: "100% acetoxy cure silicone. FDA compliant.", category: "Residential", url: "https://shop.towersealants.com/products/tower-silicone" },
  { name: "Tub & Tile (Case of 18)", price: "From $71.88", desc: "Siliconized acrylic for sinks, showers, countertops.", category: "Residential", url: "https://shop.towersealants.com/products/tub-tile" },
  { name: "Category 5 Patch (Case of 12)", price: "$89.99", desc: "300% elongation. 60-year warranty. 6 variants.", category: "Specialty", url: "https://shop.towersealants.com/products/category-5-patch" },
  { name: "Concrete Repair (Case of 12)", price: "$89.99", desc: "Textured masonry repair for horizontal surfaces.", category: "Specialty", url: "https://shop.towersealants.com/products/concrete-repair" },
  { name: "Mortar & Stucco Repair (Case of 12)", price: "$89.99", desc: "Textured finish for mortar, stucco, EIFS repair.", category: "Specialty", url: "https://shop.towersealants.com/products/mortar-stucco-repair" },
];

export function StorePage() {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? products : products.filter((p) => p.category === active);

  return (
    <div>
      <PageHeader accent="Shop" title="Tower Sealants Store" subtitle="Professional-grade caulks and sealants shipped directly to you" />

      {/* Store Notice Banner */}
      <section className="bg-muted border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <p className="text-muted-foreground text-[13px] text-center flex items-center justify-center gap-2 flex-wrap">
            <Phone size={14} className="text-primary" />
            Orders ship from Gainesville, GA. For wholesale pricing, visit our{" "}
            <a href="https://shop.towersealants.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline" style={{ fontWeight: 600 }}>
              wholesale portal
            </a>{" "}
            or call <span className="text-secondary" style={{ fontWeight: 600 }}>(866) 897-7568</span>.
          </p>
        </div>
      </section>

      {/* Product Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filters */}
          <div className="flex flex-wrap gap-2 mb-10">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setActive(c)}
                className={`px-5 py-2.5 rounded-full text-[13px] transition-all ${
                  active === c ? "bg-primary text-white" : "bg-muted text-secondary hover:bg-muted/80"
                }`}
                style={{ fontWeight: 600 }}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((p, i) => (
              <motion.div
                key={p.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="bg-white rounded-lg border border-border hover:shadow-xl transition-all overflow-hidden group"
              >
                <div className={`h-3 ${categoryColors[p.category]}`} />
                <div className="p-6">
                  <span className="text-[11px] text-primary bg-primary/10 px-2 py-1 rounded" style={{ fontWeight: 600 }}>{p.category}</span>
                  <h3 className="text-secondary text-[17px] mt-3 mb-2" style={{ fontWeight: 600 }}>{p.name}</h3>
                  <div className="text-[20px] mb-3" style={{ fontWeight: 700, color: "var(--accent)" }}>{p.price}</div>
                  <p className="text-muted-foreground text-[13px] leading-relaxed mb-5">{p.desc}</p>
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-white text-[13px] hover:bg-primary/90 transition-all"
                    style={{ fontWeight: 600 }}
                  >
                    <ShoppingCart size={14} />
                    Shop Now
                    <ExternalLink size={12} />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Wholesale CTA */}
      <section className="py-20" style={{ backgroundColor: "var(--accent)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-secondary text-[28px] mb-4" style={{ fontWeight: 700 }}>Need Wholesale Pricing?</h2>
            <p className="text-secondary/80 text-[15px] leading-relaxed max-w-2xl mx-auto mb-8">
              Contact our sales team for volume discounts and wholesale account setup.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-secondary text-white text-[14px] hover:bg-secondary/90 transition-all"
              style={{ fontWeight: 600 }}
            >
              Contact Sales
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
