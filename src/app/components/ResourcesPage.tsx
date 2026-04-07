import { PageHeader } from "./PageShell";
import { FileText, Video, BookOpen, ShieldAlert, Building2, HelpCircle, ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { motion } from "motion/react";

const resources = [
  { type: "TDS", icon: FileText, title: "Technical Data Sheets", desc: "Detailed product specifications, performance data, and application guidelines for all Tower Sealants products.", count: "135+ Documents", linkText: "View TDS Library", linkTo: "#" },
  { type: "SDS", icon: ShieldAlert, title: "Safety Data Sheets", desc: "Complete safety information, handling procedures, and compliance documentation for all products.", count: "45+ Documents", linkText: "View SDS Library", linkTo: "#" },
  { type: "Dealer", icon: Building2, title: "Dealer Resources", desc: "In-store merchandising solutions, marketing materials, color cards, demo tools, and product training for our dealer partners.", count: "Full Support Package", linkText: "Dealer Portal", linkTo: "#" },
  { type: "FAQ", icon: HelpCircle, title: "FAQs", desc: "Answers to common questions about shelf life, paintability, storage, VOC compliance, color matching, and technical support.", count: "9 Topics", linkText: "Browse FAQs", linkTo: "/faqs" },
  { type: "Guide", icon: BookOpen, title: "Guides & Troubleshooting", desc: "Step-by-step installation guides for AU-1 Window & Door, Expansion Joints, and AU-1 LAB applications.", count: "3+ Guides", linkText: "View Guides", linkTo: "#" },
  { type: "Video", icon: Video, title: "Videos & Training", desc: "Application videos, product demonstrations, and training programs for professional contractors and painters.", count: "30+ Videos", linkText: "Watch Videos", linkTo: "#" },
];

export function ResourcesPage() {
  return (
    <div>
      <PageHeader title="Resources" subtitle="Everything you need to specify, install, and succeed with Tower Sealants products." accent="Technical Library" />
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {resources.map((r, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 rounded-lg border border-border hover:border-primary/20 hover:shadow-xl transition-all group cursor-pointer"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center mb-5 group-hover:bg-primary transition-colors">
                  <r.icon size={26} className="text-primary group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-secondary text-[18px] mb-2" style={{ fontWeight: 600 }}>{r.title}</h3>
                <p className="text-muted-foreground text-[13px] leading-relaxed mb-4">{r.desc}</p>
                <div className="flex items-center justify-between">
                  <span className="text-[12px] text-accent bg-accent/10 px-2 py-1 rounded" style={{ fontWeight: 600 }}>{r.count}</span>
                  <Link to={r.linkTo} className="text-primary text-[13px] flex items-center gap-1" style={{ fontWeight: 600 }}>
                    {r.linkText} <ArrowRight size={14} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
