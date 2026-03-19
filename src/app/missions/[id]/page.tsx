"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { notFound } from "next/navigation";
import { motion } from "framer-motion";
import StarField from "@/components/ui/StarField";
import Button from "@/components/ui/Button";
import GlassCard from "@/components/ui/GlassCard";

const missions = [
  {
    id: "aurora-1", name: "AURORA-1", date: "Jun 15, 2023", status: "Success",
    vehicle: "VEGA-1", payload: "Satellite Constellation (6x CubeSat)", orbit: "LEO 500km",
    description: "First orbital mission. Deployed six CubeSats for IoT connectivity network.",
    boosterLanding: false,
    image: "/images/launch-site.jpg",
    duration: "2h 14m", altitude: "500 km", inclination: "97.4\u00B0", launchSite: "Cape Canaveral SLC-40",
  },
  {
    id: "aurora-2", name: "AURORA-2", date: "Sep 22, 2023", status: "Success",
    vehicle: "VEGA-1", payload: "Earth Observation Satellite", orbit: "SSO 600km",
    description: "Deployed high-resolution Earth observation satellite for climate monitoring.",
    boosterLanding: false,
    image: "/images/earth-space.jpg",
    duration: "1h 48m", altitude: "600 km", inclination: "98.2\u00B0", launchSite: "Vandenberg SLC-4E",
  },
  {
    id: "pioneer-1", name: "PIONEER-1", date: "Jan 10, 2024", status: "Success",
    vehicle: "VEGA-X", payload: "ISS Resupply Module", orbit: "LEO 408km",
    description: "First VEGA-X flight. Delivered 2,100 kg of cargo to the International Space Station.",
    boosterLanding: true,
    image: "/images/rocket-night.jpg",
    duration: "3h 22m", altitude: "408 km", inclination: "51.6\u00B0", launchSite: "Cape Canaveral SLC-40",
  },
  {
    id: "helios-1", name: "HELIOS-1", date: "Apr 18, 2024", status: "Success",
    vehicle: "VEGA-X", payload: "Solar Research Probe", orbit: "HEO",
    description: "Deployed solar observation probe into highly elliptical orbit for continuous solar monitoring.",
    boosterLanding: true,
    image: "/images/space-station.jpg",
    duration: "4h 51m", altitude: "35,786 km", inclination: "23.5\u00B0", launchSite: "Cape Canaveral SLC-40",
  },
  {
    id: "titan-test", name: "TITAN-TEST", date: "Jun 15, 2026", status: "Upcoming",
    vehicle: "TITAN-H", payload: "Lunar Orbit Insertion Demo", orbit: "TLI",
    description: "First TITAN-H flight. Uncrewed lunar orbit insertion demonstration mission.",
    boosterLanding: true,
    image: "/images/rocket-trail.jpg",
    duration: "~96h", altitude: "384,400 km", inclination: "28.5\u00B0", launchSite: "Cape Canaveral SLC-40",
  },
];

const statusColors: Record<string, string> = {
  Success: "var(--accent-success)",
  Upcoming: "var(--accent)",
};

const easeOut = [0.22, 1, 0.36, 1] as const;

export default function MissionDetailPage() {
  const params = useParams();
  const id = params.id as string;

  const missionIndex = missions.findIndex((m) => m.id === id);
  const mission = missions[missionIndex];

  if (!mission) return notFound();

  const nextMission = missions[(missionIndex + 1) % missions.length];
  const statusColor = statusColors[mission.status] ?? "var(--accent)";

  const details = [
    ["Vehicle", mission.vehicle],
    ["Orbit", mission.orbit],
    ["Duration", mission.duration],
    ["Altitude", mission.altitude],
    ["Inclination", mission.inclination],
    ["Launch Site", mission.launchSite],
  ];

  return (
    <>
      <StarField count={60} />

      {/* Hero image */}
      <section className="relative h-[50vh] sm:h-[60vh] lg:h-[70vh] w-full overflow-hidden">
        <Image
          src={mission.image}
          alt={mission.name}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#06060f] via-[#06060f]/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#06060f]/40 to-transparent" />
      </section>

      {/* Mission header */}
      <section className="relative -mt-32 sm:-mt-40 px-4 sm:px-6 pb-10">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: easeOut }}
          >
            <div className="flex items-center gap-3 mb-4">
              <span
                className="text-[9px] tracking-[0.12em] uppercase px-2.5 py-1 rounded-md border"
                style={{
                  borderColor: `color-mix(in srgb, ${statusColor} 30%, transparent)`,
                  color: statusColor,
                }}
              >
                {mission.status}
              </span>
              <span className="text-[11px] text-white/25">{mission.date}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl md:text-7xl lg:text-8xl text-display mb-4">
              {mission.name}
            </h1>

            <p className="text-base text-white/35 max-w-xl leading-relaxed">
              {mission.payload}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission details grid */}
      <section className="px-4 sm:px-6 pb-12 sm:pb-16">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {details.map(([label, value], i) => (
              <GlassCard key={label} delay={i * 0.06} className="p-4 sm:p-5">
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

      {/* Description + badges */}
      <section className="px-4 sm:px-6 pb-12 sm:pb-16">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: easeOut }}
          >
            <h2 className="text-lg sm:text-xl text-display text-white/80 mb-4">
              Mission Overview
            </h2>
            <p className="text-white/35 text-sm sm:text-base leading-relaxed max-w-2xl mb-6">
              {mission.description}
            </p>

            <div className="flex flex-wrap gap-2">
              {mission.boosterLanding && (
                <span
                  className="text-[9px] tracking-[0.12em] uppercase px-3 py-1.5 rounded-md border"
                  style={{
                    borderColor: "color-mix(in srgb, var(--accent-success) 25%, transparent)",
                    color: "var(--accent-success)",
                    backgroundColor: "color-mix(in srgb, var(--accent-success) 5%, transparent)",
                  }}
                >
                  Booster Recovered
                </span>
              )}
              <span className="text-[9px] tracking-[0.12em] uppercase px-3 py-1.5 rounded-md bg-white/[0.02] text-white/25 border border-white/[0.04]">
                {mission.vehicle}
              </span>
              <span className="text-[9px] tracking-[0.12em] uppercase px-3 py-1.5 rounded-md bg-white/[0.02] text-white/25 border border-white/[0.04]">
                {mission.orbit}
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Navigation buttons */}
      <section className="px-4 sm:px-6 pb-20 sm:pb-32">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row gap-3">
          <Button href="/missions" variant="outline" size="md">
            Back to Missions
          </Button>
          <Button href={`/missions/${nextMission.id}`} variant="ghost" size="md">
            Next: {nextMission.name}
          </Button>
        </div>
      </section>
    </>
  );
}
