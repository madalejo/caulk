import { PageHeader } from "./PageShell";
import { Paintbrush, CheckCircle, FlaskConical, Phone } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";
import { motion } from "motion/react";

const primers = ["Select Primer...", "Insl-X Stix", "Fresh Start", "Coronado PVA", "None / Direct to Surface"];
const topcoatLines = ["Select Topcoat Line...", "Aura", "Regal Select", "Ben", "Ultra Spec 500"];
const finishes = ["Select Finish...", "Flat/Matte", "Eggshell/Satin", "Semi-Gloss", "High Gloss"];

interface Recommendation {
  product: string;
  badge: string;
  badgeColor: string;
  note: string;
}

function getRecommendations(primer: string, topcoat: string, finish: string): Recommendation[] {
  const results: Recommendation[] = [
    {
      product: "Tower Tech 2",
      badge: "Recommended",
      badgeColor: "bg-green-100 text-green-700",
      note: "Premium plasticizer-free sealant with excellent paint adhesion across all Benjamin Moore systems.",
    },
    {
      product: "Accura Plus",
      badge: "Also Compatible",
      badgeColor: "bg-blue-100 text-blue-700",
      note: "Versatile acrylic latex caulk ideal for interior trim and detail work with any topcoat.",
    },
  ];

  if (topcoat === "Aura" || topcoat === "Regal Select") {
    results.push({
      product: "Accelerator",
      badge: "Best for Fast Recoat",
      badgeColor: "bg-accent/15 text-accent",
      note: "Spray-paintable immediately — perfect for fast-paced recoat schedules with premium paint lines.",
    });
  }

  if (finish === "Semi-Gloss" || finish === "High Gloss") {
    results.push({
      product: "Accura TT-S",
      badge: "Best for High-Sheen Finishes",
      badgeColor: "bg-purple-100 text-purple-700",
      note: "Superior smooth finish that won't telegraph through high-sheen topcoats.",
    });
  }

  return results;
}

export function CompatibilityGuidePage() {
  const [primer, setPrimer] = useState("");
  const [topcoat, setTopcoat] = useState("");
  const [finish, setFinish] = useState("");

  const allSelected = primer && topcoat && finish;
  const recommendations = allSelected ? getRecommendations(primer, topcoat, finish) : [];

  return (
    <div>
      <PageHeader
        title="Benjamin Moore Compatibility Guide"
        subtitle="Find the right Tower Sealants product for your Benjamin Moore paint system"
        accent="Tool"
      />

      {/* Interactive Tool Section */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-muted p-8 sm:p-10 rounded-lg border border-border">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                <Paintbrush size={24} className="text-white" />
              </div>
              <div>
                <h2 className="text-secondary text-[20px]" style={{ fontWeight: 700 }}>Paint System Selector</h2>
                <p className="text-muted-foreground text-[13px]">Select your Benjamin Moore system below</p>
              </div>
            </div>

            <div className="space-y-5">
              <div>
                <label className="text-[13px] text-secondary mb-1.5 block" style={{ fontWeight: 500 }}>Primer</label>
                <select
                  value={primer}
                  onChange={(e) => setPrimer(e.target.value)}
                  className="w-full px-4 py-3 rounded border border-border bg-white text-[14px]"
                >
                  {primers.map((p) => (
                    <option key={p} value={p === "Select Primer..." ? "" : p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-[13px] text-secondary mb-1.5 block" style={{ fontWeight: 500 }}>Topcoat Line</label>
                <select
                  value={topcoat}
                  onChange={(e) => setTopcoat(e.target.value)}
                  className="w-full px-4 py-3 rounded border border-border bg-white text-[14px]"
                >
                  {topcoatLines.map((t) => (
                    <option key={t} value={t === "Select Topcoat Line..." ? "" : t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-[13px] text-secondary mb-1.5 block" style={{ fontWeight: 500 }}>Topcoat Finish</label>
                <select
                  value={finish}
                  onChange={(e) => setFinish(e.target.value)}
                  className="w-full px-4 py-3 rounded border border-border bg-white text-[14px]"
                >
                  {finishes.map((f) => (
                    <option key={f} value={f === "Select Finish..." ? "" : f}>
                      {f}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Results */}
            {allSelected && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-8">
                <h3 className="text-secondary text-[16px] mb-4" style={{ fontWeight: 600 }}>Recommended Tower Products</h3>
                <div className="space-y-4">
                  {recommendations.map((rec, i) => (
                    <motion.div
                      key={rec.product}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="p-5 bg-white rounded-lg border border-border"
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <h4 className="text-secondary text-[15px]" style={{ fontWeight: 600 }}>{rec.product}</h4>
                        <span className={`text-[11px] px-2 py-0.5 rounded ${rec.badgeColor}`} style={{ fontWeight: 600 }}>
                          {rec.badge}
                        </span>
                      </div>
                      <p className="text-muted-foreground text-[13px] leading-relaxed">{rec.note}</p>
                    </motion.div>
                  ))}
                </div>
                <p className="text-muted-foreground text-[12px] mt-5 text-center italic">
                  All Tower Sealants products are plasticizer-free and compatible with all premium paint systems.
                </p>
              </motion.div>
            )}
          </div>

          {/* Info Section */}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              {
                icon: CheckCircle,
                title: "Plasticizer-Free",
                desc: "Tower products won't cause paint shiners or bleed-through with any Benjamin Moore system",
              },
              {
                icon: FlaskConical,
                title: "Lab Tested",
                desc: "Compatibility verified through rigorous testing with Benjamin Moore's full product line",
              },
              {
                icon: Phone,
                title: "Technical Support",
                desc: "Questions? Contact tech@towersealants.com or call (866) 897-7568",
              },
            ].map((card, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-5 bg-muted rounded-lg border border-border"
              >
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center mb-3">
                  <card.icon size={20} className="text-primary" />
                </div>
                <h4 className="text-secondary text-[14px] mb-1" style={{ fontWeight: 600 }}>{card.title}</h4>
                <p className="text-muted-foreground text-[12px] leading-relaxed">{card.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
