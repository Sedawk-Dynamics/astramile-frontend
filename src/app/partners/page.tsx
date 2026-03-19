"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import StarField from "@/components/ui/StarField";
import Button from "@/components/ui/Button";

const partners = [
  { name: "NASA", sector: "Government" },
  { name: "ESA", sector: "Government" },
  { name: "ISRO", sector: "Government" },
  { name: "Lockheed Martin", sector: "Aerospace" },
  { name: "Northrop Grumman", sector: "Aerospace" },
  { name: "Arianespace", sector: "Launch Services" },
  { name: "Boeing", sector: "Aerospace" },
  { name: "AWS", sector: "Cloud / Infrastructure" },
];

const partnershipTypes = [
  {
    title: "Launch Services Partners",
    desc: "Organizations that co-manifest payloads, share launch infrastructure, or integrate their spacecraft with AstraMile vehicles. We provide dedicated and rideshare options with industry-leading reliability.",
  },
  {
    title: "Technology Partners",
    desc: "Companies collaborating on propulsion, avionics, materials science, and ground systems. Joint development programs accelerate innovation while sharing risk and IP.",
  },
  {
    title: "Research Collaborators",
    desc: "Universities, national labs, and space agencies conducting on-orbit experiments, hosting payloads, and advancing fundamental space science through our platform.",
  },
];

const benefits = [
  { title: "Priority Scheduling", desc: "Guaranteed manifest slots and flexible launch windows for committed partners." },
  { title: "Custom Integration", desc: "Dedicated engineering teams for bespoke payload adapters and mission profiles." },
  { title: "Shared R&D", desc: "Joint research programs with shared IP and co-funded technology development." },
  { title: "Dedicated Support", desc: "24/7 mission operations support with a named account team from contract to orbit." },
];

export default function PartnersPage() {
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
              Partnerships
            </span>
            <h1 className="text-3xl sm:text-5xl md:text-7xl lg:text-8xl text-display mb-6 sm:mb-8">
              Our
              <br />
              <span className="gradient-text-cool">Partners</span>
            </h1>
            <p className="text-base text-white/35 max-w-xl leading-relaxed">
              We work with the world&apos;s leading space agencies, defense contractors,
              and technology companies to push the boundaries of what&apos;s possible.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Partner Logos */}
      <section className="px-4 sm:px-6 pb-16 sm:pb-24">
        <div className="max-w-6xl mx-auto">
          <SectionHeading label="Ecosystem" title="Trusted By Industry Leaders" />
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            {partners.map((p, i) => (
              <GlassCard key={p.name} delay={i * 0.06} hover className="text-center p-6 sm:p-8">
                <motion.span
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.08 }}
                  className="block text-lg sm:text-xl font-bold text-white/50 tracking-wide"
                >
                  {p.name}
                </motion.span>
                <span className="block text-[10px] tracking-[0.15em] uppercase text-white/15 mt-2">
                  {p.sector}
                </span>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Partnership Types */}
      <section className="py-12 sm:py-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <SectionHeading
            label="How We Collaborate"
            title="Partnership Types"
            description="Multiple engagement models designed around your mission requirements."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
            {partnershipTypes.map((pt, i) => (
              <GlassCard key={pt.title} delay={i * 0.1} hover>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-white/[0.04] border border-white/[0.06] flex items-center justify-center">
                    <span className="text-[var(--accent)]/60 text-sm font-mono">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-white/80">{pt.title}</h3>
                </div>
                <p className="text-sm text-white/30 leading-relaxed">{pt.desc}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Partner With Us */}
      <section className="py-12 sm:py-24 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <SectionHeading
            label="Benefits"
            title="Partner With Us"
            description="What you get when you join the AstraMile partner ecosystem."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            {benefits.map((b, i) => (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="glass rounded-xl p-5 flex gap-4 items-start"
              >
                <div className="shrink-0 w-1.5 h-1.5 rounded-full bg-[var(--accent)]/40 mt-2" />
                <div>
                  <h3 className="font-semibold text-sm text-white/70 mb-1">{b.title}</h3>
                  <p className="text-xs text-white/30 leading-relaxed">{b.desc}</p>
                </div>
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
            Let&apos;s build the <span className="gradient-text-cool">future</span> together
          </h2>
          <p className="text-sm text-white/30 mb-8 max-w-md mx-auto leading-relaxed">
            Whether you&apos;re a launch customer, technology provider, or research institution,
            we&apos;d love to explore how we can collaborate.
          </p>
          <Button href="/contact" variant="primary" size="lg">
            Become a Partner
          </Button>
        </motion.div>
      </section>
    </>
  );
}
