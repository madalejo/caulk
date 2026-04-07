import { ReactNode } from "react";
import { motion } from "motion/react";

export function PageHeader({ title, subtitle, accent }: { title: string; subtitle: string; accent?: string }) {
  return (
    <section className="bg-secondary py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          {accent && (
            <span className="text-accent text-[13px] tracking-widest uppercase mb-3 block" style={{ fontWeight: 600 }}>{accent}</span>
          )}
          <h1 className="text-white text-[36px] sm:text-[48px]" style={{ fontWeight: 700 }}>{title}</h1>
          <p className="text-white/60 text-[16px] mt-4 max-w-2xl mx-auto">{subtitle}</p>
        </motion.div>
      </div>
      <div className="h-1 bg-gradient-to-r from-primary via-accent to-primary mt-10" />
    </section>
  );
}
