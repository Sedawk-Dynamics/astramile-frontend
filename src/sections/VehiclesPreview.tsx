"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";

const vehicles = [
  {
    name: "VEGA-1",
    subtitle: "Light Launch Vehicle",
    payload: "500 kg to LEO",
    orbit: "Low Earth Orbit",
    image:
      "/images/launch-site.jpg",
    features: ["Carbon Composite", "Single Stage", "72hr Turnaround"],
    accent: "var(--accent)",
  },
  {
    name: "VEGA-X",
    subtitle: "Medium-Heavy Vehicle",
    payload: "4,500 kg to LEO",
    orbit: "LEO / SSO / GTO",
    image:
      "/images/rocket-night.jpg",
    features: ["Reusable 1st Stage", "3D Printed Engine", "Multi-Orbit"],
    accent: "var(--accent-warm)",
  },
  {
    name: "TITAN-H",
    subtitle: "Super Heavy Vehicle",
    payload: "22,000 kg to LEO",
    orbit: "GTO / Lunar / Deep Space",
    image:
      "/images/rocket-trail.jpg",
    features: ["Fully Reusable", "Crew Rated", "In-Orbit Refueling"],
    accent: "var(--accent-success)",
  },
];

export default function VehiclesPreview() {
  return (
    <section className="relative py-16 sm:py-32 px-4 sm:px-6">
      <div className="aurora-bg" />

      <div className="max-w-7xl mx-auto relative">
        <SectionHeading
          label="Launch Vehicles"
          title="Built for Every Orbit"
          description="From small satellite deployment to deep space — our fleet covers the full spectrum."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5">
          {vehicles.map((v, i) => (
            <motion.div
              key={v.name}
              initial={{ opacity: 0, y: 40, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.8,
                delay: i * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -5 }}
              className="glass gradient-border rounded-2xl overflow-hidden group"
            >
              {/* Image */}
              <div className="relative h-52 overflow-hidden">
                <Image
                  src={v.image}
                  alt={v.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#06060f] via-[#06060f]/30 to-transparent" />

                {/* Vehicle name overlay */}
                <div className="absolute bottom-4 left-5">
                  <span
                    className="text-[9px] tracking-[0.25em] uppercase font-mono"
                    style={{ color: v.accent }}
                  >
                    {v.subtitle}
                  </span>
                  <h3 className="text-2xl text-display text-white/90">
                    {v.name}
                  </h3>
                </div>
              </div>

              {/* Details */}
              <div className="p-5">
                <div className="space-y-3 mb-5">
                  <div className="flex justify-between text-sm">
                    <span className="text-white/25 text-xs tracking-wider">
                      Payload
                    </span>
                    <span
                      className="font-mono text-xs"
                      style={{ color: v.accent }}
                    >
                      {v.payload}
                    </span>
                  </div>
                  <div className="h-[1px] bg-white/[0.04]" />
                  <div className="flex justify-between text-sm">
                    <span className="text-white/25 text-xs tracking-wider">
                      Orbit
                    </span>
                    <span className="text-white/50 text-xs font-mono">
                      {v.orbit}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {v.features.map((f) => (
                    <span
                      key={f}
                      className="text-[9px] tracking-[0.1em] uppercase px-2.5 py-1 rounded-md bg-white/[0.03] text-white/30 border border-white/[0.04]"
                    >
                      {f}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-14">
          <Button href="/vehicles" variant="outline">
            View All Vehicles
          </Button>
        </div>
      </div>
    </section>
  );
}
