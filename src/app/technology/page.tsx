"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import StarField from "@/components/ui/StarField";

const technologies = [
  {
    title: "Reusable First Stage",
    subtitle: "Propulsive Landing",
    description:
      "Supersonic retro-propulsion and grid fins guide the first stage back to a precision landing — on land or autonomous drone ship. Each booster is designed for 10+ reflights with minimal refurbishment.",
    image: "/images/earth-space.jpg",
    stats: [
      { label: "Landing accuracy", value: "<3m" },
      { label: "Turnaround", value: "48 hrs" },
      { label: "Max reflights", value: "10+" },
    ],
    accent: "var(--accent)",
  },
  {
    title: "3D Printed Engines",
    subtitle: "Additive Manufacturing",
    description:
      "Our AM-7 engine is manufactured using selective laser melting of Inconel 718 superalloy. Part count drops from 1,200+ to under 100 — eliminating weld joints and enabling complex internal cooling channels.",
    image: "/images/space-station.jpg",
    stats: [
      { label: "Part reduction", value: "92%" },
      { label: "Print time", value: "5 days" },
      { label: "Thrust", value: "120 kN" },
    ],
    accent: "var(--accent-warm)",
  },
  {
    title: "AI Flight Systems",
    subtitle: "Autonomous Navigation",
    description:
      "The NOVA flight computer handles trajectory optimization, anomaly detection, and autonomous abort decisions in under 10ms. It continuously learns from fleet-wide telemetry data.",
    image: "/images/earth-network.jpg",
    stats: [
      { label: "Decision latency", value: "<10ms" },
      { label: "Sensor inputs", value: "200+" },
      { label: "Auto abort", value: "Yes" },
    ],
    accent: "var(--accent-success)",
  },
  {
    title: "Carbon Composite Airframe",
    subtitle: "Advanced Materials",
    description:
      "Automated fiber placement produces airframe sections 40% lighter than aluminum equivalents while maintaining higher strength margins. Consistent quality across every vehicle.",
    image: "/images/lab-tech.jpg",
    stats: [
      { label: "Weight savings", value: "40%" },
      { label: "Max temp", value: "350°C" },
      { label: "Fatigue cycles", value: "10K+" },
    ],
    accent: "#a78bfa",
  },
  {
    title: "In-Orbit Refueling",
    subtitle: "Deep Space Enabler",
    description:
      "TITAN-H features a standardized refueling port for our orbital depot concept. This enables missions beyond what a single launch can achieve — from lunar cargo to Mars transit.",
    image: "/images/rocket-launch.jpg",
    stats: [
      { label: "Transfer rate", value: "50 kg/min" },
      { label: "Fuel types", value: "LOX/CH4" },
      { label: "Docking", value: "Autonomous" },
    ],
    accent: "#eab308",
  },
];

export default function TechnologyPage() {
  return (
    <>
      <StarField count={60} />

      <section className="relative pt-28 sm:pt-40 pb-12 sm:pb-20 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="text-[10px] tracking-[0.3em] uppercase text-white/25 mb-6 block">
              Innovation
            </span>
            <h1 className="text-3xl sm:text-5xl md:text-7xl lg:text-8xl text-display mb-6">
              Technology That
              <br />
              <span className="gradient-text">Defies Limits</span>
            </h1>
            <p className="text-base text-white/35 max-w-xl leading-relaxed">
              From 3D-printed engines to AI-guided landing — engineering that makes
              routine spaceflight possible.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="px-4 sm:px-6 pb-20 sm:pb-32">
        <div className="max-w-6xl mx-auto space-y-16 sm:space-y-32">
          {technologies.map((tech, idx) => (
            <div
              key={tech.title}
              className={`flex flex-col ${
                idx % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
              } gap-10 items-center`}
            >
              {/* Image + stats */}
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="w-full lg:w-1/2"
              >
                <div className="relative h-[220px] sm:h-[300px] lg:h-[400px] rounded-2xl overflow-hidden group mb-4">
                  <Image
                    src={tech.image}
                    alt={tech.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#06060f]/50 to-transparent" />
                </div>

                {/* Stats row */}
                <div className="grid grid-cols-3 gap-3">
                  {tech.stats.map((s) => (
                    <div key={s.label} className="glass rounded-lg p-3 text-center">
                      <div className="text-lg font-bold font-mono" style={{ color: tech.accent }}>
                        {s.value}
                      </div>
                      <div className="text-[9px] text-white/20 uppercase tracking-wider mt-1">
                        {s.label}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Content */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="flex-1"
              >
                <span
                  className="text-[10px] tracking-[0.25em] uppercase font-mono"
                  style={{ color: tech.accent }}
                >
                  {tech.subtitle}
                </span>
                <h2 className="text-3xl md:text-4xl text-display mt-2 mb-5 text-white/85">
                  {tech.title}
                </h2>
                <p className="text-white/35 leading-relaxed text-sm">
                  {tech.description}
                </p>
              </motion.div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
