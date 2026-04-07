import { PageHeader } from "./PageShell";
import { Calculator, ArrowRight, RotateCcw } from "lucide-react";
import { useState } from "react";
import { motion } from "motion/react";

export function CaulkulatorPage() {
  const [jointLength, setJointLength] = useState("");
  const [jointWidth, setJointWidth] = useState("");
  const [jointDepth, setJointDepth] = useState("");
  const [waste, setWaste] = useState("10");
  const [result, setResult] = useState<null | { tubes: number; sausages: number; gallons: number; cases: number; volume: number }>(null);

  const calculate = () => {
    const l = parseFloat(jointLength) || 0; // in feet
    const w = parseFloat(jointWidth) || 0; // in inches
    const d = parseFloat(jointDepth) || 0; // in inches
    const wasteFactor = 1 + (parseFloat(waste) || 10) / 100;

    // Volume in cubic inches
    const volumeCI = l * 12 * w * d * wasteFactor;
    // 10.1 oz cartridge = ~17.7 cubic inches
    const cartridgeVolume = 17.7;
    // 20 oz sausage = 34.4 cubic inches
    const sausageVolume = 34.4;
    // 1 gallon = 231 cubic inches
    const gallonVolume = 231;

    const tubes = Math.ceil(volumeCI / cartridgeVolume);
    const sausages = Math.ceil(volumeCI / sausageVolume);
    const gallons = Math.round((volumeCI / gallonVolume) * 100) / 100;
    const cases = Math.ceil(tubes / 12);

    setResult({ tubes, sausages, gallons, cases, volume: Math.round(volumeCI * 10) / 10 });
  };

  const reset = () => {
    setJointLength("");
    setJointWidth("");
    setJointDepth("");
    setWaste("10");
    setResult(null);
  };

  return (
    <div>
      <PageHeader title="Sealant Usage Calculator" subtitle="Calculate how much sealant you need for your project" accent="Tool" />
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-muted p-8 sm:p-10 rounded-lg border border-border">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                <Calculator size={24} className="text-white" />
              </div>
              <div>
                <h2 className="text-secondary text-[20px]" style={{ fontWeight: 700 }}>Sealant Calculator</h2>
                <p className="text-muted-foreground text-[13px]">Enter your joint dimensions below</p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-[13px] text-secondary mb-1.5 block" style={{ fontWeight: 500 }}>Project Length (feet)</label>
                  <input
                    type="number"
                    value={jointLength}
                    onChange={(e) => setJointLength(e.target.value)}
                    className="w-full px-4 py-3 rounded border border-border bg-white text-[14px]"
                    placeholder="e.g. 500"
                  />
                </div>
                <div>
                  <label className="text-[13px] text-secondary mb-1.5 block" style={{ fontWeight: 500 }}>Joint Width (inches)</label>
                  <input
                    type="number"
                    value={jointWidth}
                    onChange={(e) => setJointWidth(e.target.value)}
                    className="w-full px-4 py-3 rounded border border-border bg-white text-[14px]"
                    placeholder="e.g. 0.5"
                    step="0.125"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-[13px] text-secondary mb-1.5 block" style={{ fontWeight: 500 }}>Joint Depth (inches)</label>
                  <input
                    type="number"
                    value={jointDepth}
                    onChange={(e) => setJointDepth(e.target.value)}
                    className="w-full px-4 py-3 rounded border border-border bg-white text-[14px]"
                    placeholder="e.g. 0.375"
                    step="0.125"
                  />
                </div>
                <div>
                  <label className="text-[13px] text-secondary mb-1.5 block" style={{ fontWeight: 500 }}>Waste Factor (%)</label>
                  <select
                    value={waste}
                    onChange={(e) => setWaste(e.target.value)}
                    className="w-full px-4 py-3 rounded border border-border bg-white text-[14px]"
                  >
                    <option value="5">5%</option>
                    <option value="10">10% (Recommended)</option>
                    <option value="15">15%</option>
                    <option value="20">20%</option>
                  </select>
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  onClick={calculate}
                  className="flex-1 bg-primary hover:bg-primary/90 text-white py-3.5 rounded text-[15px] flex items-center justify-center gap-2 transition-all"
                  style={{ fontWeight: 600 }}
                >
                  Calculate <ArrowRight size={16} />
                </button>
                <button
                  onClick={reset}
                  className="px-5 py-3.5 bg-white border border-border rounded text-[15px] text-secondary hover:bg-muted transition-all flex items-center gap-2"
                  style={{ fontWeight: 500 }}
                >
                  <RotateCcw size={16} /> Reset
                </button>
              </div>
            </div>

            {result && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-8 p-6 bg-secondary rounded-lg"
              >
                <h3 className="text-accent text-[16px] mb-4" style={{ fontWeight: 600 }}>Estimated Sealant Required</h3>
                <div className="grid grid-cols-5 gap-4">
                  <div className="text-center">
                    <div className="text-white text-[32px]" style={{ fontWeight: 700 }}>{result.volume}</div>
                    <div className="text-white/60 text-[12px]">Cubic Inches</div>
                  </div>
                  <div className="text-center border-x border-white/10">
                    <div className="text-white text-[32px]" style={{ fontWeight: 700 }}>{result.tubes}</div>
                    <div className="text-white/60 text-[12px]">10.1 oz Cartridges</div>
                  </div>
                  <div className="text-center border-r border-white/10">
                    <div className="text-white text-[32px]" style={{ fontWeight: 700 }}>{result.sausages}</div>
                    <div className="text-white/60 text-[12px]">20 oz Sausages</div>
                  </div>
                  <div className="text-center border-r border-white/10">
                    <div className="text-white text-[32px]" style={{ fontWeight: 700 }}>{result.gallons}</div>
                    <div className="text-white/60 text-[12px]">Gallons</div>
                  </div>
                  <div className="text-center">
                    <div className="text-accent text-[32px]" style={{ fontWeight: 700 }}>{result.cases}</div>
                    <div className="text-white/60 text-[12px]">Cases of 12</div>
                  </div>
                </div>
                <p className="text-white/40 text-[11px] mt-4 text-center">
                  * Estimates based on standard cartridge and sausage sizes. Actual usage may vary based on application technique and joint geometry.
                </p>
              </motion.div>
            )}
          </div>

          {/* Tips */}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { title: "Backer Rod", desc: "Use backer rod for joints deeper than 1/2\" to control depth and save material." },
              { title: "Joint Design", desc: "Ideal depth-to-width ratio is 1:2 for maximum movement capability." },
              { title: "Temperature", desc: "Apply between 40°F-100°F for optimal adhesion and cure performance." },
            ].map((tip, i) => (
              <div key={i} className="p-5 bg-muted rounded-lg border border-border">
                <h4 className="text-secondary text-[14px] mb-1" style={{ fontWeight: 600 }}>{tip.title}</h4>
                <p className="text-muted-foreground text-[12px] leading-relaxed">{tip.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
