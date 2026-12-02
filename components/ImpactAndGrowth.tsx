"use client";

import { Leaf, Fuel, CloudOff, TrendingUp, Sparkles, ArrowUpRight } from "lucide-react";
import CountUp from "react-countup";
import { motion } from "framer-motion";
import Link from "next/link";

const environmentalMetrics = [
  {
    icon: Leaf,
    value: 71,
    unit: "Lakh+",
    label: "Green Kilometers Operated",
    subtext: "Zero-emission electric transit distance covered across regional corridors",
    barPercent: 100,
    accent: "bg-emerald-600",
    lightBg: "bg-emerald-50",
    textAccent: "text-emerald-700",
  },
  {
    icon: CloudOff,
    value: 48,
    unit: "Lakh+ kg",
    label: "Carbon Emissions Saved",
    subtext: "Direct CO₂ reduction advancing clean air and urban sustainability",
    barPercent: 68,
    accent: "bg-teal-600",
    lightBg: "bg-teal-50",
    textAccent: "text-teal-700",
  },
  {
    icon: Fuel,
    value: 18,
    unit: "Lakh+ Ltr",
    label: "Fossil Fuel Saved",
    subtext: "Diesel consumption eliminated through electrified public bus fleets",
    barPercent: 26,
    accent: "bg-emerald-700",
    lightBg: "bg-emerald-50",
    textAccent: "text-emerald-800",
  },
];

const turnoverBars = [
  { year: "2021", heightPercent: 50, tag: "18 Cr" },
  { year: "2022", heightPercent: 64, tag: "23 Cr" },
  { year: "2023", heightPercent: 78, tag: "28 Cr" },
  { year: "2024", heightPercent: 90, tag: "28+ Cr" },
  { year: "2025", heightPercent: 100, tag: "Peak Scale" },
];

export default function ImpactAndGrowth() {
  return (
    <section className="relative overflow-hidden bg-[#f3fbf6] py-16 sm:py-20 border-t border-emerald-200/70">
      <div className="pointer-events-none absolute -right-28 top-10 h-80 w-80 rounded-full bg-emerald-300/20 blur-3xl" />
      <div className="pointer-events-none absolute -left-28 bottom-10 h-80 w-80 rounded-full bg-emerald-400/15 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">

          {/* LEFT: KEY ENVIRONMENTAL SAVINGS (7 Cols) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 flex flex-col justify-between rounded-3xl bg-white p-6 sm:p-8 border border-emerald-200/90 shadow-sm"
          >
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-600/20 bg-emerald-100/80 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-emerald-900">
                <Leaf size={13} className="text-emerald-700" />
                <span>Environmental Impact</span>
              </div>

              <h2 className="mt-4 text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
                Measurable zero-emission savings.
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                Every kilometer operated by Dada Green replaces diesel transit with clean electric mobility across Gujarat and Maharashtra.
              </p>

              {/* Animated Stat Bars */}
              <div className="mt-7 space-y-5">
                {environmentalMetrics.map((metric, idx) => {
                  const Icon = metric.icon;
                  return (
                    <div
                      key={metric.label}
                      className="rounded-2xl bg-[#f7fcf9] p-4 sm:p-5 border border-emerald-100"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-start gap-3">
                          <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${metric.lightBg} ${metric.textAccent} border border-emerald-200/60`}>
                            <Icon size={18} />
                          </div>
                          <div>
                            <h3 className="text-sm sm:text-base font-bold text-slate-950">
                              {metric.label}
                            </h3>
                            <p className="text-xs text-slate-600 mt-0.5">
                              {metric.subtext}
                            </p>
                          </div>
                        </div>

                        <div className="text-right shrink-0">
                          <div className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-950">
                            <CountUp end={metric.value} duration={1.8} enableScrollSpy scrollSpyOnce />
                            <span className="ml-1 text-sm sm:text-base font-bold text-emerald-700">
                              {metric.unit}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Progress Bar */}
                      <div className="mt-3.5 h-2 w-full rounded-full bg-emerald-100 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${metric.barPercent}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.9, delay: idx * 0.15, ease: "easeOut" }}
                          className={`h-full rounded-full ${metric.accent}`}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
              <span className="font-semibold text-emerald-800 flex items-center gap-1.5">
                <Sparkles size={13} /> Clean Energy. Smart Mobility.
              </span>
              <Link
                href="/projects"
                className="font-bold text-emerald-700 hover:text-emerald-900 inline-flex items-center gap-1 transition"
              >
                <span>Explore Fleet Impact</span>
                <ArrowUpRight size={14} />
              </Link>
            </div>
          </motion.div>

          {/* RIGHT: CONSISTENT TURNOVER GROWTH (5 Cols) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="lg:col-span-5 flex flex-col justify-between rounded-3xl bg-white p-6 sm:p-8 border border-emerald-200/90 shadow-sm"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-600/20 bg-emerald-100/80 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-emerald-900">
                  <TrendingUp size={13} className="text-emerald-700" />
                  <span>Growth Trajectory</span>
                </div>
                <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-800 border border-emerald-200/70">
                  2021 – 2025
                </span>
              </div>

              <h2 className="mt-4 text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
                Annual Turnover Growth
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                Consistent multi-year revenue expansion (in Crores ₹) driven by fleet scaling, OEM trust, and operational reliability.
              </p>

              {/* Animated Bar Chart */}
              <div className="mt-8 rounded-2xl bg-[#f7fcf9] p-5 border border-emerald-100">
                <div className="flex items-center justify-between text-[11px] font-bold text-emerald-900 mb-4">
                  <span>Amount in Crores (₹)</span>
                  <span className="text-emerald-700">Consistent YoY Rise ↑</span>
                </div>

                <div className="relative flex items-end justify-between gap-3 h-52 pt-6 pb-2 border-b border-emerald-200">
                  {/* Subtle horizontal guide lines */}
                  <div className="pointer-events-none absolute inset-x-0 top-6 bottom-2 flex flex-col justify-between">
                    {[0, 1, 2, 3].map((line) => (
                      <div key={line} className="w-full border-t border-dashed border-emerald-200/70" />
                    ))}
                  </div>

                  {turnoverBars.map((bar, index) => (
                    <div key={bar.year} className="relative z-10 flex-1 flex flex-col items-center h-full justify-end group">
                      <span className="mb-1.5 text-[10px] sm:text-[11px] font-bold text-emerald-800 bg-white px-1.5 py-0.5 rounded-md border border-emerald-100 shadow-2xs whitespace-nowrap">
                        {bar.tag}
                      </span>
                      <div className="w-full max-w-[42px] h-full flex items-end justify-center">
                        <motion.div
                          initial={{ height: 0 }}
                          whileInView={{ height: `${bar.heightPercent}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.75, delay: index * 0.1, ease: "easeOut" }}
                          className="w-full rounded-t-xl bg-gradient-to-t from-emerald-600 to-emerald-400 group-hover:from-emerald-700 group-hover:to-emerald-500 transition-colors shadow-xs"
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* X-Axis Years */}
                <div className="mt-2.5 flex items-center justify-between gap-3">
                  {turnoverBars.map((bar) => (
                    <div key={bar.year} className="flex-1 text-center text-xs font-bold text-slate-800">
                      {bar.year}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Summary */}
            <div className="mt-6 rounded-2xl bg-emerald-50/80 p-4 border border-emerald-200/70 flex items-center justify-between gap-3">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-emerald-900">
                  Registered LLP
                </div>
                <div className="text-xs text-slate-700 mt-0.5">
                  LLPIN: <strong>ABA-9928</strong> • GSTIN Verified
                </div>
              </div>
              <Link
                href="/about"
                className="shrink-0 rounded-full bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700 transition"
              >
                Company Profile →
              </Link>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
