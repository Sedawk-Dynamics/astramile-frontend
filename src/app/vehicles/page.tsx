"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import StarField from "@/components/ui/StarField";

const vehicles = [
  {
    name: "VEGA-1",
    subtitle: "Light Launch Vehicle",
    description:
      "Purpose-built for small satellite constellations and rapid-cadence LEO deployment. Single-stage design with proprietary carbon composite airframe.",
    image:
      "/images/launch-site.jpg",
    specs: [
      ["Payload", "500 kg to LEO"],
      ["Height", "22 m"],
      ["Diameter", "1.8 m"],
      ["Stages", "1"],
      ["Propulsion", "1x AM-7 Engine"],
      ["Orbit", "LEO (500 km)"],
      ["Reusability", "Expendable"],
    ],
    features: ["Carbon Composite", "Single Stage", "72hr Turnaround", "Dedicated Rideshare", "Auto Flight Termination"],
    accent: "var(--accent)",
  },
  {
    name: "VEGA-X",
    subtitle: "Medium-Heavy Launch Vehicle",
    description:
      "Our workhorse vehicle. Delivers medium to heavy payloads across LEO and SSO with a reusable first stage and 3D-printed engine cluster.",
    image:
      "/images/rocket-night.jpg",
    specs: [
      ["Payload", "4,500 kg to LEO"],
      ["Height", "42 m"],
      ["Diameter", "3.7 m"],
      ["Stages", "2"],
      ["Propulsion", "9x AM-7 + 1x AM-9V"],
      ["Orbit", "LEO / SSO / GTO"],
      ["Reusability", "First stage"],
    ],
    features: ["Reusable 1st Stage", "3D Printed Engines", "Drone-Ship Landing", "Multi-Manifest", "Fairing Recovery"],
    accent: "var(--accent-warm)",
  },
  {
    name: "TITAN-H",
    subtitle: "Super Heavy Launch Vehicle",
    description:
      "The most powerful vehicle in the AstraMile fleet. Designed for lunar cargo, deep space probes, and future crewed missions.",
    image:
      "/images/rocket-trail.jpg",
    specs: [
      ["Payload", "22,000 kg to LEO"],
      ["Height", "68 m"],
      ["Diameter", "5.2 m"],
      ["Stages", "2 + kick stage"],
      ["Propulsion", "27x AM-7 + 3x AM-9V"],
      ["Orbit", "LEO / GTO / TLI"],
      ["Reusability", "Fully reusable"],
    ],
    features: ["Fully Reusable", "Crew Rated", "Lunar Cargo", "In-Orbit Refueling", "AI Trajectory Opt."],
    accent: "var(--accent-success)",
  },
];

export default function VehiclesPage() {
  return (
    <>
      <StarField count={60} />

      {/* Hero */}
      <section className="relative pt-28 sm:pt-40 pb-12 sm:pb-20 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="text-[10px] tracking-[0.3em] uppercase text-white/25 mb-6 block">
              Launch Vehicles
            </span>
            <h1 className="text-3xl sm:text-5xl md:text-7xl lg:text-8xl text-display mb-6">
              Our <span className="gradient-text-cool">Fleet</span>
            </h1>
            <p className="text-base text-white/35 max-w-xl leading-relaxed">
              Three vehicles. Every orbit. From LEO constellations to lunar
              cargo — the AstraMile fleet covers the full spectrum.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Vehicles */}
      {vehicles.map((v, idx) => (
        <section key={v.name} className="py-10 sm:py-16 px-4 sm:px-6">
          <div className="max-w-7xl mx-auto">
            <div
              className={`flex flex-col ${
                idx % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
              } gap-10 items-center`}
            >
              {/* Image */}
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                className="relative w-full lg:w-1/2 h-[250px] sm:h-[350px] lg:h-[500px] rounded-2xl overflow-hidden group"
              >
                <Image
                  src={v.image}
                  alt={v.name}
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#06060f]/60 via-transparent to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#06060f]/30 to-transparent" />
              </motion.div>

              {/* Details */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="flex-1"
              >
                <span
                  className="text-[10px] tracking-[0.25em] uppercase font-mono"
                  style={{ color: v.accent }}
                >
                  {v.subtitle}
                </span>
                <h2 className="text-4xl md:text-5xl text-display mt-2 mb-4 text-white/90">
                  {v.name}
                </h2>
                <p className="text-white/35 text-sm leading-relaxed mb-8 max-w-md">
                  {v.description}
                </p>

                {/* Specs */}
                <div className="grid grid-cols-2 gap-2 mb-8">
                  {v.specs.map(([label, value]) => (
                    <div key={label} className="glass rounded-lg p-3">
                      <span className="text-[9px] tracking-[0.15em] uppercase text-white/20 block">
                        {label}
                      </span>
                      <span className="text-xs text-white/60 font-mono mt-0.5 block">
                        {value}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Features */}
                <div className="flex flex-wrap gap-1.5">
                  {v.features.map((f) => (
                    <span
                      key={f}
                      className="text-[9px] tracking-[0.1em] uppercase px-2.5 py-1 rounded-md bg-white/[0.02] text-white/25 border border-white/[0.04]"
                    >
                      {f}
                    </span>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>

          {idx < vehicles.length - 1 && (
            <div className="section-divider max-w-xs mx-auto mt-16" />
          )}
        </section>
      ))}
    </>
  );
}
