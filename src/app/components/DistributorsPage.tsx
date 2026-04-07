import { PageHeader } from "./PageShell";
import { MapPin, Phone, Search, ShoppingCart } from "lucide-react";
import { useState } from "react";
import { motion } from "motion/react";

const regions = [
  { name: "South", states: "TX, OK, AR, LA, MS, AL, TN, KY" },
  { name: "Southeast", states: "GA, FL, SC, NC, VA" },
  { name: "Northeast", states: "NY, NJ, PA, CT, MA, MD, DE" },
  { name: "Midwest", states: "IL, OH, MI, IN, WI, MN, IA, MO" },
  { name: "West", states: "CA, AZ, NV, NM, CO, UT" },
  { name: "Northwest", states: "WA, OR, ID, MT" },
];

export function DistributorsPage() {
  const [search, setSearch] = useState("");
  const filtered = regions.filter((r) =>
    r.name.toLowerCase().includes(search.toLowerCase()) ||
    r.states.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <PageHeader title="Where to Buy" subtitle="Find Tower Sealants products at a dealer near you, or shop online at our store." accent="Find Us" />
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-md mx-auto mb-12">
            <div className="relative">
              <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Enter your zip code or city"
                className="w-full pl-12 pr-4 py-4 rounded-lg border border-border bg-muted text-[14px]"
              />
            </div>
          </div>

          {/* Shop Online Card */}
          <motion.a
            href="/store"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0 }}
            className="block mb-8 p-6 rounded-lg border border-primary/30 bg-primary/5 hover:border-primary/50 hover:shadow-lg transition-all"
          >
            <div className="flex items-center gap-3 mb-2">
              <ShoppingCart size={22} className="text-primary" />
              <h3 className="text-secondary text-[17px]" style={{ fontWeight: 600 }}>Shop Online</h3>
            </div>
            <p className="text-muted-foreground text-[13px]">Order Tower Sealants products directly from our online store. Fast shipping available.</p>
          </motion.a>

          {/* Private Label Note */}
          <p className="text-muted-foreground text-[13px] mb-8 text-center italic">
            Locations listed may also carry Tower private labeled items. Contact us for cross-references.
          </p>

          {/* Regional Distributor Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filtered.map((r, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="p-6 rounded-lg border border-border hover:border-primary/20 hover:shadow-lg transition-all"
              >
                <h3 className="text-secondary text-[17px] mb-3" style={{ fontWeight: 600 }}>{r.name}</h3>
                <div className="space-y-2 text-[13px] text-muted-foreground">
                  <div className="flex items-center gap-2"><MapPin size={14} className="text-primary" /> {r.states}</div>
                  <div className="flex items-center gap-2"><Phone size={14} className="text-primary" /> Contact us at (866) 897-7568 for dealer locations in your area.</div>
                </div>
                <span className="inline-block mt-3 text-[11px] bg-accent/10 text-accent-foreground px-2 py-1 rounded" style={{ fontWeight: 600 }}>{r.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
