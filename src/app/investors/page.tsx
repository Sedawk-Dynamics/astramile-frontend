"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import StarField from "@/components/ui/StarField";
import Button from "@/components/ui/Button";

const metrics = [
  { label: "Revenue Growth", value: "340%", sub: "Year-over-year" },
  { label: "Launches FY25", value: "47", sub: "Successful missions" },
  { label: "Backlog", value: "$2.8B", sub: "Contracted revenue" },
  { label: "Employees", value: "850+", sub: "Across 4 facilities" },
];

const whyInvest = [
  {
    title: "Market Opportunity",
    desc: "The global space economy is projected to exceed $1T by 2040. AstraMile is positioned at the center of this growth with next-gen launch infrastructure.",
  },
  {
    title: "Competitive Moat",
    desc: "Our proprietary combination of full-stage reusability and 3D-printed propulsion systems delivers 60% lower cost-per-kg than legacy providers.",
  },
  {
    title: "Revenue Diversification",
    desc: "Balanced revenue across government defense contracts, commercial satellite operators, and rideshare programs ensures resilience.",
  },
  {
    title: "Leadership Team",
    desc: "Our executive team brings decades of experience from SpaceX, ISRO, and NASA, with deep domain expertise in launch operations and vehicle design.",
  },
];

const quarters = [
  { quarter: "Q4 2025", revenue: "$218M", missions: 14, highlight: "Record quarter" },
  { quarter: "Q3 2025", revenue: "$189M", missions: 12, highlight: "First TITAN-H contract" },
  { quarter: "Q2 2025", revenue: "$164M", missions: 11, highlight: "Booster reuse milestone" },
  { quarter: "Q1 2025", revenue: "$142M", missions: 10, highlight: "ESA partnership signed" },
];

const events = [
  { date: "April 15, 2026", title: "Q1 2026 Earnings Call", type: "Earnings" },
  { date: "May 22, 2026", title: "Annual Investor Day", type: "Investor Day" },
  { date: "June 10, 2026", title: "Space Economy Conference Keynote", type: "Conference" },
  { date: "July 17, 2026", title: "Q2 2026 Earnings Call", type: "Earnings" },
];

export default function InvestorsPage() {
  return (
    <>
      <StarField count={60} />

      {/* Hero */}
      <section className="relative pt-28 sm:pt-40 pb-16 sm:pb-24 px-4 sm:px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#06060f]/60 via-transparent to-[#06060f]" />

        <div className="max-w-5xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="text-[10px] tracking-[0.3em] uppercase text-white/25 mb-6 block">
              Investors
            </span>
            <h1 className="text-3xl sm:text-5xl md:text-7xl lg:text-8xl text-display mb-6 sm:mb-8">
              Investor
              <br />
              <span className="gradient-text-cool">Relations</span>
            </h1>
            <p className="text-base text-white/35 max-w-xl leading-relaxed">
              AstraMile is building the infrastructure layer of the space economy.
              Explore our financial performance, growth trajectory, and investment thesis.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Key Metrics */}
      <section className="px-4 sm:px-6 pb-16 sm:pb-24">
        <div className="max-w-6xl mx-auto">
          <SectionHeading label="At a Glance" title="Key Metrics" />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {metrics.map((m, i) => (
              <GlassCard key={m.label} delay={i * 0.08} className="text-center p-6 sm:p-8">
                <motion.span
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="block text-3xl sm:text-4xl md:text-5xl font-bold gradient-text-cool"
                >
                  {m.value}
                </motion.span>
                <span className="block text-sm text-white/60 mt-2 font-medium">{m.label}</span>
                <span className="block text-[11px] text-white/20 mt-1">{m.sub}</span>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Why Invest */}
      <section className="py-12 sm:py-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <SectionHeading
            label="Investment Thesis"
            title="Why Invest in AstraMile"
            description="Four pillars that define our competitive advantage and long-term value creation."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            {whyInvest.map((item, i) => (
              <GlassCard key={item.title} delay={i * 0.08} hover>
                <h3 className="text-lg font-semibold text-white/80 mb-2">{item.title}</h3>
                <p className="text-sm text-white/30 leading-relaxed">{item.desc}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Financial Highlights */}
      <section className="py-12 sm:py-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <SectionHeading
            label="Financials"
            title="Quarterly Results"
            description="Consistent growth across revenue and mission cadence."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {quarters.map((q, i) => (
              <GlassCard key={q.quarter} delay={i * 0.08}>
                <span className="text-[10px] tracking-[0.2em] uppercase text-[var(--accent)]/60 font-mono">
                  {q.quarter}
                </span>
                <div className="mt-4 mb-3">
                  <span className="text-2xl sm:text-3xl font-bold text-white/80">{q.revenue}</span>
                  <span className="block text-[11px] text-white/25 mt-1">Revenue</span>
                </div>
                <div className="pt-3 border-t border-white/[0.04]">
                  <span className="text-xl font-bold text-white/60">{q.missions}</span>
                  <span className="text-[11px] text-white/25 ml-2">Missions</span>
                </div>
                <span className="block text-[10px] text-white/15 mt-3 italic">{q.highlight}</span>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-12 sm:py-24 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <SectionHeading label="Calendar" title="Upcoming Events" />
          <div className="space-y-2">
            {events.map((evt, i) => (
              <motion.div
                key={evt.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="glass rounded-xl p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
              >
                <div>
                  <h3 className="font-semibold text-sm text-white/75">{evt.title}</h3>
                  <p className="text-[11px] text-white/20 mt-0.5">{evt.date}</p>
                </div>
                <span className="text-[10px] tracking-[0.15em] uppercase text-[var(--accent)]/50 font-mono shrink-0">
                  {evt.type}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-32 px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl mx-auto"
        >
          <h2 className="text-2xl sm:text-4xl md:text-5xl text-display mb-4">
            Ready to <span className="gradient-text-cool">invest</span> in the future?
          </h2>
          <p className="text-sm text-white/30 mb-8 max-w-md mx-auto leading-relaxed">
            Request our investor package for detailed financials, growth projections,
            and partnership opportunities.
          </p>
          <Button href="/contact" variant="primary" size="lg">
            Request Investor Package
          </Button>
        </motion.div>
      </section>
    </>
  );
}
