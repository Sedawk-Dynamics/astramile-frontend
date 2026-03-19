"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import StarField from "@/components/ui/StarField";

const departments = ["All", "Engineering", "Operations", "Design", "Business"];

const positions = [
  { title: "Senior Propulsion Engineer", department: "Engineering", location: "Houston, TX", type: "Full-time", description: "Design and optimize our next-gen AM-9V engine. Combustion modeling, injector design, and test campaigns." },
  { title: "Flight Software Engineer", department: "Engineering", location: "Houston, TX", type: "Full-time", description: "Build real-time flight software for the NOVA flight computer. C++ and Rust experience required." },
  { title: "GNC Engineer", department: "Engineering", location: "Houston, TX", type: "Full-time", description: "Guidance, navigation, and control algorithms for autonomous booster landing and orbital insertion." },
  { title: "Mission Operations Lead", department: "Operations", location: "Houston, TX", type: "Full-time", description: "Lead mission control for all AstraMile launches. Coordinate range safety, payload customers, and flight teams." },
  { title: "Launch Site Technician", department: "Operations", location: "Cape Canaveral, FL", type: "Full-time", description: "Vehicle integration, fueling operations, and launch pad maintenance at our primary site." },
  { title: "UX/UI Designer", department: "Design", location: "Remote", type: "Full-time", description: "Mission control interfaces, customer dashboards, and public-facing digital experiences." },
  { title: "Business Development Manager", department: "Business", location: "Washington, DC", type: "Full-time", description: "Government and commercial launch customers. Lead proposals and contract negotiations." },
  { title: "Avionics Engineer", department: "Engineering", location: "Houston, TX", type: "Full-time", description: "Avionics systems including power distribution, telemetry, and communication links." },
];

const perks = [
  { title: "Launch Day Access", desc: "Watch every launch from mission control" },
  { title: "Equity Package", desc: "Meaningful ownership in the company" },
  { title: "Learning Budget", desc: "$5,000/year for conferences and courses" },
  { title: "Health & Wellness", desc: "Premium healthcare + mental health" },
  { title: "Flexible Work", desc: "Hybrid remote for non-hardware roles" },
  { title: "Relocation Support", desc: "Full relocation package for all hires" },
];

export default function CareersPage() {
  const [activeDept, setActiveDept] = useState("All");
  const [expandedIdx, setExpandedIdx] = useState<number | null>(null);
  const filtered = activeDept === "All" ? positions : positions.filter((p) => p.department === activeDept);

  return (
    <>
      <StarField count={60} />

      {/* Hero */}
      <section className="relative pt-28 sm:pt-40 pb-16 sm:pb-24 px-4 sm:px-6 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/lab-tech.jpg"
            alt="Engineering workspace"
            fill
            className="object-cover"
            sizes="100vw"
            priority
          />
          <div className="absolute inset-0 bg-[#06060f]/85" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#06060f]/60 to-[#06060f]" />
        </div>

        <div className="max-w-5xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="text-[10px] tracking-[0.3em] uppercase text-white/25 mb-6 block">
              Careers
            </span>
            <h1 className="text-3xl sm:text-5xl md:text-7xl lg:text-8xl text-display mb-6">
              Build the Future
              <br />
              <span className="gradient-text-cool">of Spaceflight</span>
            </h1>
            <p className="text-base text-white/35 max-w-xl leading-relaxed">
              Join a team of engineers, designers, and operators working on the
              hardest problems in aerospace.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Perks */}
      <section className="px-4 sm:px-6 pb-16 sm:pb-24">
        <div className="max-w-6xl mx-auto">
          <SectionHeading label="Why AstraMile" title="More Than a Job" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {perks.map((p, i) => (
              <GlassCard key={p.title} delay={i * 0.05} className="p-5">
                <h3 className="font-semibold text-sm text-white/70 mb-1">{p.title}</h3>
                <p className="text-xs text-white/30">{p.desc}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Positions */}
      <section className="px-4 sm:px-6 pb-20 sm:pb-32">
        <div className="max-w-4xl mx-auto">
          <SectionHeading
            label="Open Positions"
            title="Find Your Role"
            description={`${positions.length} open positions across ${departments.length - 1} departments`}
          />

          <div className="flex flex-wrap gap-2 mb-10">
            {departments.map((d) => (
              <button
                key={d}
                onClick={() => setActiveDept(d)}
                className={`px-4 py-2 rounded-lg text-[10px] tracking-[0.12em] uppercase transition-all duration-300 ${
                  activeDept === d
                    ? "bg-white/[0.06] text-white/70 border border-white/[0.1]"
                    : "text-white/25 border border-transparent hover:text-white/40"
                }`}
              >
                {d}
              </button>
            ))}
          </div>

          <AnimatePresence mode="popLayout">
            {filtered.map((pos, i) => (
              <motion.div
                key={pos.title}
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.4, delay: i * 0.04 }}
                className="mb-2"
              >
                <button
                  onClick={() => setExpandedIdx(expandedIdx === i ? null : i)}
                  className="w-full glass rounded-xl p-5 text-left hover:bg-[var(--surface-2)] transition-all duration-500"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-sm text-white/75">{pos.title}</h3>
                      <p className="text-[11px] text-white/20 mt-0.5">
                        {pos.department} &middot; {pos.location} &middot; {pos.type}
                      </p>
                    </div>
                    <motion.svg
                      animate={{ rotate: expandedIdx === i ? 180 : 0 }}
                      width="14" height="14" viewBox="0 0 14 14" fill="none"
                    >
                      <path d="M3 5l4 4 4-4" stroke="rgba(255,255,255,0.2)" strokeWidth="1.2" strokeLinecap="round" />
                    </motion.svg>
                  </div>

                  <AnimatePresence>
                    {expandedIdx === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="pt-4 mt-4 border-t border-white/[0.04]">
                          <p className="text-sm text-white/35 mb-4 leading-relaxed">{pos.description}</p>
                          <span className="inline-flex items-center gap-2 px-5 py-2 text-[10px] tracking-[0.12em] uppercase rounded-lg bg-white/[0.04] text-[var(--accent)] border border-[var(--accent)]/15 hover:bg-white/[0.06] transition-colors">
                            Apply Now
                          </span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>
    </>
  );
}
