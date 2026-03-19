"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import StarField from "@/components/ui/StarField";

const timeline = [
  { year: "2020", event: "Founded with a vision to democratize space access" },
  { year: "2021", event: "First engine test — 3D printed LOX/Kerosene" },
  { year: "2022", event: "VEGA-1 suborbital test flight successful" },
  { year: "2023", event: "First orbital mission — AURORA-1 satellite deployed" },
  { year: "2024", event: "Booster landing program initiated" },
  { year: "2025", event: "47 successful launches, 12 booster recoveries" },
  { year: "2026", event: "TITAN-H super heavy vehicle in development" },
];

const values = [
  { title: "Relentless Innovation", desc: "We push boundaries in propulsion, materials, and autonomy to make spaceflight routine." },
  { title: "Radical Reusability", desc: "Every gram of hardware that returns is a gram we don't rebuild. Reusability is non-negotiable." },
  { title: "Mission First", desc: "Customer payloads define our schedule. We optimize for reliability, then cost, then speed." },
  { title: "Open Frontier", desc: "Space belongs to everyone. We publish mission data and open-source non-critical tooling." },
];

const leaders = [
  {
    name: "Dr. Aria Chen",
    role: "CEO & Co-Founder",
    image: "/images/leader-aria.jpg",
  },
  {
    name: "Marcus Rivera",
    role: "CTO & Co-Founder",
    image: "/images/leader-marcus.jpg",
  },
  {
    name: "Priya Nandakumar",
    role: "VP Propulsion",
    image: "/images/leader-priya.jpg",
  },
  {
    name: "James Park",
    role: "VP Mission Ops",
    image: "/images/leader-james.jpg",
  },
];

export default function AboutPage() {
  return (
    <div>
      <StarField count={60} />

      {/* Hero */}
      <section className="relative pt-28 sm:pt-40 pb-16 sm:pb-24 px-4 sm:px-6 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <Image
            src="/images/space-station.jpg"
            alt="Space facility"
            fill
            className="object-cover"
            sizes="100vw"
            priority
          />
          <div className="absolute inset-0 bg-[#06060f]/80" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#06060f]/60 via-transparent to-[#06060f]" />
        </div>

        <div className="max-w-5xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="text-[10px] tracking-[0.3em] uppercase text-white/25 mb-6 block">
              About AstraMile
            </span>
            <h1 className="text-3xl sm:text-5xl md:text-7xl lg:text-8xl text-display mb-6 sm:mb-8">
              We Build the
              <br />
              <span className="gradient-text-cool">Road to Space</span>
            </h1>
            <p className="text-base text-white/35 max-w-xl leading-relaxed">
              AstraMile was born from a simple belief: space shouldn&apos;t be
              exclusive. We engineer reliable, reusable launch vehicles that
              bring the cost of orbit down by orders of magnitude.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="py-12 sm:py-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <SectionHeading label="Our Values" title="What Drives Us" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            {values.map((v, i) => (
              <GlassCard key={v.title} delay={i * 0.08}>
                <h3 className="text-lg font-semibold text-white/80 mb-2">{v.title}</h3>
                <p className="text-sm text-white/30 leading-relaxed">{v.desc}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-12 sm:py-24 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <SectionHeading label="Our Journey" title="From Garage to Orbit" />
          <div className="relative">
            <div className="absolute left-[7px] top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-white/[0.06] to-transparent" />
            {timeline.map((item, i) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: -15 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="relative pl-12 pb-10"
              >
                <div className="absolute left-0 top-[6px] w-[15px] h-[15px] rounded-full border border-white/[0.08] bg-[#06060f] flex items-center justify-center">
                  <div className="w-[5px] h-[5px] rounded-full bg-[var(--accent)]/50" />
                </div>
                <span className="text-[11px] font-mono text-[var(--accent)]/60 tracking-wider">
                  {item.year}
                </span>
                <p className="text-white/50 mt-1 text-sm leading-relaxed">{item.event}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-12 sm:py-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <SectionHeading label="Leadership" title="The Team" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {leaders.map((l, i) => (
              <motion.div
                key={l.name}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="glass gradient-border rounded-2xl overflow-hidden group"
              >
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={l.image}
                    alt={l.name}
                    fill
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#06060f] via-transparent to-transparent" />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-sm text-white/80">{l.name}</h3>
                  <p className="text-xs text-white/30 mt-0.5">{l.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
