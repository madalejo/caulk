import { PageHeader } from "./PageShell";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { CheckCircle2, Users, Award, Globe, Factory } from "lucide-react";
import { motion } from "motion/react";

export function AboutPage() {
  return (
    <div>
      <PageHeader title="About Tower Sealants" subtitle="Manufacturer of top quality caulks and sealants since 2006" accent="Our Story" />

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-secondary text-[28px] mb-6" style={{ fontWeight: 700 }}>Built on <span className="text-primary">Performance</span></h2>
              <p className="text-muted-foreground text-[15px] leading-relaxed mb-4">
                Founded in 2005 as a division of M-D Building Products (Macklanburg-Duncan), Tower Sealants carries forward a legacy of innovation. Our parent company was the first to place caulk in tubes and introduced the first caulk tube delivery system to consumers in 1949.
              </p>
              <p className="text-muted-foreground text-[15px] leading-relaxed mb-4">
                All of our products are 100% Made in the USA at our facility in Gainesville, Georgia. We use advanced mixing and vacuum filling technologies to ensure every product is de-aerated and air-free, delivering consistent quality in every tube.
              </p>
              <p className="text-muted-foreground text-[15px] leading-relaxed">
                Our mission is simple: &quot;To consistently make the highest quality products that will result in zero callbacks for the professional user.&quot;
              </p>
            </div>
            <ImageWithFallback src="https://images.unsplash.com/photo-1770198689898-3602c6105b19?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21tZXJjaWFsJTIwYnVpbGRpbmclMjBleHRlcmlvciUyMG1vZGVybnxlbnwxfHx8fDE3NzU0NTIxMjl8MA&ixlib=rb-4.1.0&q=80&w=1080" alt="Tower Sealants facility" className="rounded-lg w-full h-80 object-cover" />
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mt-20">
            {[
              { icon: Factory, value: "100%", label: "Made in USA Manufacturing" },
              { icon: Users, value: "90+", label: "Team Members" },
              { icon: Award, value: "17+", label: "Product Lines" },
              { icon: Globe, value: "All 50", label: "States Served (VOC compliant)" },
            ].map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center p-6 rounded-lg bg-muted"
              >
                <s.icon size={32} className="text-primary mx-auto mb-3" />
                <div className="text-secondary text-[24px]" style={{ fontWeight: 700 }}>{s.value}</div>
                <div className="text-muted-foreground text-[13px] mt-1">{s.label}</div>
              </motion.div>
            ))}
          </div>

          <div className="mt-20">
            <h2 className="text-secondary text-[28px] mb-8 text-center" style={{ fontWeight: 700 }}>Our <span className="text-primary">Values</span></h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { title: "Quality First", desc: "Advanced vacuum filling and extended mixing processes ensure every tube is air-free and consistent. Our TCBSAT-30 test validates adhesion across 30 real-world substrates." },
                { title: "Innovation", desc: "From the first caulk tube in 1949 to today's Reusable Caulk Tube reducing waste by 85%, we continuously push the boundaries of sealant technology." },
                { title: "Partnership", desc: "We provide in-store merchandising, product training, job site support, and comprehensive dealer resources to help our partners succeed." },
              ].map((v, i) => (
                <div key={i} className="p-8 border border-border rounded-lg text-center">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 size={24} className="text-white" />
                  </div>
                  <h3 className="text-secondary text-[18px] mb-2" style={{ fontWeight: 600 }}>{v.title}</h3>
                  <p className="text-muted-foreground text-[14px]">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
