import { PageHeader } from "./PageShell";
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";

export function ContactPage() {
  return (
    <div>
      <PageHeader title="Contact Tower Sealants" subtitle="We'll respond within 24 hours. We're happy to answer questions about our products and Private Label Programs." accent="Get In Touch" />
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 bg-muted p-8 rounded-lg">
              <h2 className="text-secondary text-[24px] mb-6" style={{ fontWeight: 700 }}>Send Us a Message</h2>
              <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[13px] text-secondary mb-1.5 block" style={{ fontWeight: 500 }}>First Name *</label>
                    <input type="text" className="w-full px-4 py-3 rounded border border-border bg-white text-[14px]" required />
                  </div>
                  <div>
                    <label className="text-[13px] text-secondary mb-1.5 block" style={{ fontWeight: 500 }}>Last Name *</label>
                    <input type="text" className="w-full px-4 py-3 rounded border border-border bg-white text-[14px]" required />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[13px] text-secondary mb-1.5 block" style={{ fontWeight: 500 }}>Email *</label>
                    <input type="email" className="w-full px-4 py-3 rounded border border-border bg-white text-[14px]" required />
                  </div>
                  <div>
                    <label className="text-[13px] text-secondary mb-1.5 block" style={{ fontWeight: 500 }}>Phone</label>
                    <input type="tel" className="w-full px-4 py-3 rounded border border-border bg-white text-[14px]" />
                  </div>
                </div>
                <div>
                  <label className="text-[13px] text-secondary mb-1.5 block" style={{ fontWeight: 500 }}>Subject *</label>
                  <select className="w-full px-4 py-3 rounded border border-border bg-white text-[14px]">
                    <option>Product Inquiry</option>
                    <option>Technical Support</option>
                    <option>Become a Dealer</option>
                    <option>Private Label Programs</option>
                    <option>Wholesale Inquiry</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="text-[13px] text-secondary mb-1.5 block" style={{ fontWeight: 500 }}>Message *</label>
                  <textarea rows={5} className="w-full px-4 py-3 rounded border border-border bg-white text-[14px] resize-none" required />
                </div>
                <button className="bg-primary hover:bg-primary/90 text-white px-8 py-3.5 rounded text-[15px] flex items-center gap-2 transition-all" style={{ fontWeight: 600 }}>
                  Send Message <Send size={16} />
                </button>
              </form>
            </div>
            <div className="space-y-8">
              {[
                { icon: Phone, title: "Phone", lines: ["(866) 897-7568 (Toll Free)", "Fax: (866) 897-7569"] },
                { icon: Mail, title: "Email", lines: ["tech@towersealants.com", "info@towersealants.com"] },
                { icon: MapPin, title: "Headquarters", lines: ["2095 Memorial Park Dr", "Gainesville, Georgia 30504"] },
                { icon: Clock, title: "Business Hours", lines: ["Monday - Friday: 8AM - 5PM EST", "Saturday - Sunday: Closed"] },
              ].map((c, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                    <c.icon size={22} className="text-primary" />
                  </div>
                  <div>
                    <h4 className="text-secondary text-[15px] mb-1" style={{ fontWeight: 600 }}>{c.title}</h4>
                    {c.lines.map((l, j) => (
                      <p key={j} className="text-muted-foreground text-[13px]">{l}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
