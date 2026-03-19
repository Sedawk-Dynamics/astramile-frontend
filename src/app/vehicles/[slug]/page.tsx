"use client";

import Image from "next/image";
import { useParams } from "next/navigation";
import { notFound } from "next/navigation";
import { motion } from "framer-motion";
import StarField from "@/components/ui/StarField";
import Button from "@/components/ui/Button";
import GlassCard from "@/components/ui/GlassCard";

const vehicles = [
  {
    slug: "vega-1", name: "VEGA-1", subtitle: "Light Launch Vehicle",
    description: "Purpose-built for small satellite constellations and rapid-cadence LEO deployment. Single-stage design with proprietary carbon composite airframe and our AM-7 engine.",
    image: "/images/launch-site.jpg",
    accent: "var(--accent)",
    specs: [["Payload to LEO", "500 kg"], ["Height", "22 m"], ["Diameter", "1.8 m"], ["Stages", "1"], ["Propulsion", "1x AM-7"], ["Orbit Range", "LEO (500 km)"], ["Reusability", "Expendable"], ["Turnaround", "72 hours"]],
    features: ["Carbon Composite Airframe", "Single Stage to Orbit", "72hr Turnaround", "Dedicated Rideshare", "Auto Flight Termination", "Autonomous Range Safety"],
    missions: 18,
  },
  {
    slug: "vega-x", name: "VEGA-X", subtitle: "Medium-Heavy Launch Vehicle",
    description: "Our workhorse vehicle delivering medium to heavy payloads across multiple orbits. Features a reusable first stage with propulsive landing and 3D-printed engine cluster.",
    image: "/images/rocket-night.jpg",
    accent: "var(--accent-warm)",
    specs: [["Payload to LEO", "4,500 kg"], ["Height", "42 m"], ["Diameter", "3.7 m"], ["Stages", "2"], ["Propulsion", "9x AM-7 + 1x AM-9V"], ["Orbit Range", "LEO / SSO / GTO"], ["Reusability", "First Stage"], ["Max Reflights", "10+"]],
    features: ["Reusable First Stage", "3D Printed Engines", "Drone-Ship Landing", "Multi-Manifest Capable", "Fairing Recovery", "Propellant Crossfeed"],
    missions: 24,
  },
  {
    slug: "titan-h", name: "TITAN-H", subtitle: "Super Heavy Launch Vehicle",
    description: "The most powerful vehicle in the AstraMile fleet. Designed for lunar cargo, deep space probes, and future crewed missions with full reusability.",
    image: "/images/rocket-trail.jpg",
    accent: "var(--accent-success)",
    specs: [["Payload to LEO", "22,000 kg"], ["Height", "68 m"], ["Diameter", "5.2 m"], ["Stages", "2 + Kick Stage"], ["Propulsion", "27x AM-7 + 3x AM-9V"], ["Orbit Range", "LEO / GTO / TLI"], ["Reusability", "Fully Reusable"], ["Crew Rated", "Yes"]],
    features: ["Fully Reusable", "Crew Rated", "Lunar Cargo Capable", "In-Orbit Refueling", "AI Trajectory Optimization", "Autonomous Abort System"],
    missions: 5,
  },
];

const easeOut = [0.22, 1, 0.36, 1] as const;

export default function VehicleDetailPage() {
  const params = useParams();
  const slug = params.slug as string;

  const vehicle = vehicles.find((v) => v.slug === slug);

  if (!vehicle) return notFound();

  return (
    <>
      <StarField count={60} />

      {/* Hero image */}
      <section className="relative h-[50vh] sm:h-[60vh] lg:h-[70vh] w-full overflow-hidden">
        <Image
          src={vehicle.image}
          alt={vehicle.name}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#06060f] via-[#06060f]/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#06060f]/40 to-transparent" />
      </section>

      {/* Vehicle header */}
      <section className="relative -mt-32 sm:-mt-40 px-4 sm:px-6 pb-10">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: easeOut }}
          >
            <span
              className="text-[10px] tracking-[0.25em] uppercase font-mono mb-3 block"
              style={{ color: vehicle.accent }}
            >
              {vehicle.subtitle}
            </span>
            <h1 className="text-3xl sm:text-5xl md:text-7xl lg:text-8xl text-display mb-4">
              {vehicle.name}
            </h1>
            <p className="text-base text-white/35 max-w-xl leading-relaxed">
              {vehicle.description}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Missions flown stat */}
      <section className="px-4 sm:px-6 pb-10">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: easeOut }}
            className="inline-flex items-center gap-3 glass rounded-xl px-5 py-3"
          >
            <span
              className="text-2xl sm:text-3xl font-mono font-semibold"
              style={{ color: vehicle.accent }}
            >
              {vehicle.missions}
            </span>
            <span className="text-[10px] tracking-[0.15em] uppercase text-white/30">
              Missions Flown
            </span>
          </motion.div>
        </div>
      </section>

      {/* Specs grid */}
      <section className="px-4 sm:px-6 pb-12 sm:pb-16">
        <div className="max-w-5xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: easeOut }}
            className="text-lg sm:text-xl text-display text-white/80 mb-6"
          >
            Specifications
          </motion.h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {vehicle.specs.map(([label, value], i) => (
              <GlassCard key={label} delay={i * 0.05} className="p-4 sm:p-5">
                <span className="text-[9px] tracking-[0.15em] uppercase text-white/20 block">
                  {label}
                </span>
                <span className="text-sm sm:text-base text-white/70 font-mono mt-1 block">
                  {value}
                </span>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="px-4 sm:px-6 pb-12 sm:pb-16">
        <div className="max-w-5xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: easeOut }}
            className="text-lg sm:text-xl text-display text-white/80 mb-6"
          >
            Key Features
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1, ease: easeOut }}
            className="flex flex-wrap gap-2"
          >
            {vehicle.features.map((f) => (
              <span
                key={f}
                className="text-[10px] tracking-[0.1em] uppercase px-3 py-1.5 rounded-md border"
                style={{
                  borderColor: `color-mix(in srgb, ${vehicle.accent} 20%, transparent)`,
                  color: `color-mix(in srgb, ${vehicle.accent} 70%, white)`,
                  backgroundColor: `color-mix(in srgb, ${vehicle.accent} 5%, transparent)`,
                }}
              >
                {f}
              </span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA buttons */}
      <section className="px-4 sm:px-6 pb-20 sm:pb-32">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row gap-3">
          <Button href="/contact" variant="primary" size="md">
            Request Launch Quote
          </Button>
          <Button href="/vehicles" variant="outline" size="md">
            Back to Fleet
          </Button>
        </div>
      </section>
    </>
  );
}
