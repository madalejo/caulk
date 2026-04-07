import { PageHeader } from "./PageShell";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";
import { motion } from "motion/react";

const faqs = [
  {
    question: "What is the shelf life of Tower Sealants products? How do I read the date code?",
    answer:
      "Tower Sealants products have a 2-year shelf life from date of manufacture when stored properly. Date codes use the Julian format YYDDD \u2014 for example, 23150 means the 150th day of 2023 (May 30, 2023). Store products between 40\u00b0F and 100\u00b0F in a dry location.",
  },
  {
    question: "How soon can I paint over Tower Sealants products?",
    answer:
      "Paintability varies by product. Accelerator can be spray painted immediately or brush/rolled in 30 minutes. Tower Tech 2 and AU-1 are paintable in 6-8 hours under normal conditions. AU-1 Hybrid is paintable in just 1 hour. Always ensure the sealant has skinned over before painting.",
  },
  {
    question: "Can Tower Sealants products withstand freeze-thaw cycles?",
    answer:
      "Yes. All Tower Sealants products are tested to withstand a minimum of 5 freeze-thaw cycles in the tube before application. Once cured, our products maintain their flexibility and adhesion through extreme temperature fluctuations. Store unopened products above 40\u00b0F for best results.",
  },
  {
    question: "What makes Tower Sealants different from competitors?",
    answer:
      "Three key differentiators set us apart: (1) Vacuum-filled tubes eliminate air pockets for consistent, air-free product with no run-out or air pops. (2) Extended mixing processes ensure thorough blending of premium ingredients. (3) Our plasticizer-free formulations prevent paint shiners and long-term degradation. We also test adhesion across 30 real-world substrates (TCBSAT-30), far exceeding the industry standard of 3.",
  },
  {
    question: "What is TCBSAT-30 testing?",
    answer:
      "TCBSAT-30 (Tower Caulk Bond Strength Adhesion Test - 30 Substrates) is our proprietary adhesion test. While ASTM C-920 only requires testing on 3 substrates (glass, aluminum, and morite), our TCBSAT-30 validates adhesion on 30 real-world materials including vinyl, Kynar, EIFS, concrete, brick, wood, and more. This ensures our products perform reliably on virtually any surface you encounter on the job.",
  },
  {
    question: "What colors are available?",
    answer:
      "Color availability varies by product. Our flagship AU-1 is available in 17 colors: White, Almond, Aluminum Gray, Black, Bronze, Clear, Off-White, Limestone, Redwood Tan, Stone, Tan, Sierra White, Woodtone, Clay, Brown, Stone White, and Pebble Gray. Tower Tech 2 comes in 12 colors. We also offer custom color matching \u2014 contact tech@towersealants.com for details.",
  },
  {
    question: "Do you offer technical support?",
    answer:
      "Yes! Our technical team is available to assist with product selection, application questions, and troubleshooting. Email tech@towersealants.com or call (866) 897-7568. We also provide on-site job support, product training, and dealer education programs.",
  },
  {
    question: "Are Tower Sealants products VOC compliant?",
    answer:
      "Yes. All Tower Sealants products are VOC compliant in all 50 states, including strict California (CARB) and South Coast Air Quality Management District (SCAQMD) regulations. Our products contain less than 1.5% exempt solvents and less than 50 g/L VOC content.",
  },
  {
    question: "What is a plasticizer and why should I care?",
    answer:
      "Plasticizers are chemical additives used in many caulks to make them flexible at lower cost. The problem: plasticizers migrate out of the caulk over time, causing 'paint shiners' (glossy spots where paint meets caulk), paint adhesion failure, and eventual hardening and cracking of the sealant. Tower's premium products like AU-1 and Tower Tech 2 are 100% plasticizer-free, ensuring long-term flexibility and a perfect painted finish.",
  },
];

export function FAQsPage() {
  const [openItems, setOpenItems] = useState<Set<number>>(new Set());

  const toggle = (index: number) => {
    setOpenItems((prev) => {
      const next = new Set(prev);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  };

  return (
    <div>
      <PageHeader
        title="Frequently Asked Questions"
        subtitle="Expert answers to common questions about Tower Sealants products"
        accent="Support"
      />

      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-4">
            {faqs.map((faq, i) => {
              const isOpen = openItems.has(i);
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="rounded-lg border border-border overflow-hidden"
                >
                  <button
                    onClick={() => toggle(i)}
                    className="w-full flex items-center justify-between p-5 text-left hover:bg-muted/50 transition-colors"
                  >
                    <span className="text-secondary text-[15px] pr-4" style={{ fontWeight: 600 }}>
                      {faq.question}
                    </span>
                    <ChevronDown
                      size={20}
                      className={`text-muted-foreground shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-300 ${isOpen ? "max-h-96" : "max-h-0"}`}
                  >
                    <div className="px-5 pb-5">
                      <p className="text-muted-foreground text-[14px] leading-relaxed">{faq.answer}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
