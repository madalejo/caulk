import { Link } from "react-router";
import { PageHeader } from "./PageShell";
import { ArrowRight, Filter } from "lucide-react";
import { useState } from "react";
import { motion } from "motion/react";

const categories = ["All", "Commercial", "Professional", "Residential", "Repair & Specialty"];

const products = [
  // Commercial
  { name: "AU-1 Commercial Construction Sealant", category: "Commercial", desc: "Premium elastomeric acrylic urethane with Aqueous PUD technology. 70% joint movement, 800% elongation. Joints up to 2\". Exceeds ASTM C-920. 17 colors. Lifetime warranty.", color: "bg-primary" },
  { name: "AU-1 Hybrid Commercial Construction Sealant", category: "Commercial", desc: "Silyl-terminated polyether (STPE) technology. Water-ready and paintable in 1 hour. 50% joint movement. Applies down to 21\u00B0F. Low-VOC, 100% solids.", color: "bg-primary" },
  { name: "AU-1 LAB \u2013 Liquid Applied Barrier", category: "Commercial", desc: "High-performance elastomeric liquid weather resistive barrier and flashing membrane. Spray, brush, or roll. No primer needed. Meets AAMA 714-22.", color: "bg-primary" },
  { name: "AU-1 Elastomeric Patching Compound", category: "Commercial", desc: "Extremely flexible patch for permanent crack repairs. 4 variants: Smooth/Textured, Knife/Brush. Works on concrete, stucco, brick, wood siding, EIFS.", color: "bg-primary" },
  { name: "Tower Residential", category: "Commercial", desc: "Proprietary polymer for use with Tyvek Weatherization Systems. 800% elongation, \u00B125% joint movement. ASTM C-920 Class 25.", color: "bg-primary" },
  // Professional
  { name: "Tower Tech 2", category: "Professional", desc: "Urethane modified acrylic sealant. 800% elongation, 50% joint movement. Won\u2019t yellow, prevents paint shiners. No plasticizers. 12 colors. Lifetime warranty.", color: "bg-secondary" },
  { name: "Accelerator", category: "Professional", desc: "Modified siliconized acrylic. Spray paint immediately or brush/roll in 30 minutes. Prevents paint cracking over caulk. Exceeds ASTM C-834.", color: "bg-secondary" },
  { name: "Accura TT-S", category: "Professional", desc: "100% acrylic elastomeric government specification sealant. 300% elongation. ASTM C-920 Class 12.5. 60-year guarantee.", color: "bg-secondary" },
  { name: "Accura Plus", category: "Professional", desc: "Siliconized acrylic with elastomeric properties. ASTM C-834 -18C. ASTM E84 Class A fire rated. 50-year guarantee.", color: "bg-secondary" },
  { name: "Accura", category: "Professional", desc: "Acrylic latex caulk \u2014 the Pro Painter\u2019s Choice. ASTM C-834 -18C. 7 colors. 45-year guarantee.", color: "bg-secondary" },
  // Residential
  { name: "Ex-Cell", category: "Residential", desc: "General purpose builder\u2019s caulk. ASTM C-834 Type OP. 40-year guarantee.", color: "bg-[#0066CC]" },
  { name: "Tower Silicone", category: "Residential", desc: "100% acetoxy cure silicone. ASTM C-920 Class 25. FDA compliant for incidental food contact. 60-year guarantee. White and Clear.", color: "bg-[#0066CC]" },
  { name: "Tub & Tile", category: "Residential", desc: "Siliconized acrylic adhesive caulk for sinks, showers, countertops. ASTM C-834 -18C. Mildew resistant. 40-year guarantee.", color: "bg-[#0066CC]" },
  // Repair & Specialty
  { name: "Category 5 Patch", category: "Repair & Specialty", desc: "Extremely flexible patch with 300% elongation. 60-year warranty. 6 variants: Knife/Brush/Gun grade in smooth or textured.", color: "bg-[#D4600E]" },
  { name: "Mortar & Stucco Repair", category: "Repair & Specialty", desc: "100% acrylic textured finish for cracks in mortar, stucco, EIFS, stone, brick, or block. Grey and Beige.", color: "bg-[#D4600E]" },
  { name: "Concrete Repair", category: "Repair & Specialty", desc: "Textured masonry repair for horizontal surfaces \u2014 driveways, sidewalks, garage floors, patios. Grey.", color: "bg-[#D4600E]" },
  { name: "Lite Wall Spackling", category: "Repair & Specialty", desc: "Water-based premixed spackling. Paintable in 30 minutes, one-coat coverage.", color: "bg-[#D4600E]" },
  { name: "Reusable Caulk Tube", category: "Repair & Specialty", desc: "Innovative eco-friendly dispenser. Reduces waste by 85%. More cost-effective per usable ounce.", color: "bg-[#D4600E]" },
];

export function ProductsPage() {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? products : products.filter((p) => p.category === active);

  return (
    <div>
      <PageHeader title="Our Products" subtitle="High-performance caulks and sealants for every application." accent="Product Catalog" />
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((p, i) => (
              <motion.div
                key={p.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="bg-white rounded-lg border border-border hover:shadow-xl transition-all overflow-hidden group"
              >
                <div className={`h-40 ${p.color} flex items-center justify-center`}>
                  <div className="w-14 h-36 bg-white/20 rounded-full" />
                </div>
                <div className="p-6">
                  <span className="text-[11px] text-primary bg-primary/10 px-2 py-1 rounded" style={{ fontWeight: 600 }}>{p.category}</span>
                  <h3 className="text-secondary text-[17px] mt-3 mb-2" style={{ fontWeight: 600 }}>{p.name}</h3>
                  <p className="text-muted-foreground text-[13px] leading-relaxed mb-4">{p.desc}</p>
                  <button className="text-primary text-[13px] flex items-center gap-1 hover:gap-2 transition-all" style={{ fontWeight: 600 }}>
                    View Details <ArrowRight size={14} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
