"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import StarField from "@/components/ui/StarField";

type FilterStatus = "All" | "Success" | "Upcoming";

const missions = [
  {
    id: 1, name: "AURORA-1", date: "2023-06-15", displayDate: "Jun 15, 2023",
    status: "Success" as const, vehicle: "VEGA-1",
    payload: "Satellite Constellation (6x CubeSat)", orbit: "LEO 500km",
    description: "First orbital mission. Deployed six CubeSats for IoT connectivity network.",
    boosterLanding: false,
  },
  {
    id: 2, name: "AURORA-2", date: "2023-09-22", displayDate: "Sep 22, 2023",
    status: "Success" as const, vehicle: "VEGA-1",
    payload: "Earth Observation Satellite", orbit: "SSO 600km",
    description: "Deployed high-resolution Earth observation satellite for climate monitoring.",
    boosterLanding: false,
  },
  {
    id: 3, name: "PIONEER-1", date: "2024-01-10", displayDate: "Jan 10, 2024",
    status: "Success" as const, vehicle: "VEGA-X",
    payload: "ISS Resupply Module", orbit: "LEO 408km",
    description: "First VEGA-X flight. Delivered 2,100 kg of cargo to ISS.",
    boosterLanding: true,
  },
  {
    id: 4, name: "HELIOS-1", date: "2024-04-18", displayDate: "Apr 18, 2024",
    status: "Success" as const, vehicle: "VEGA-X",
    payload: "Solar Research Probe", orbit: "HEO",
    description: "Deployed solar observation probe into highly elliptical orbit.",
    boosterLanding: true,
  },
  {
    id: 5, name: "GENESIS-1", date: "2024-07-30", displayDate: "Jul 30, 2024",
    status: "Success" as const, vehicle: "VEGA-1",
    payload: "Reentry Vehicle Tech Demo", orbit: "LEO 350km",
    description: "Tested reentry vehicle heat shield technology for future crewed missions.",
    boosterLanding: false,
  },
  {
    id: 6, name: "PIONEER-7", date: "2025-11-05", displayDate: "Nov 5, 2025",
    status: "Success" as const, vehicle: "VEGA-X",
    payload: "ISS Resupply + External Payload", orbit: "LEO 408km",
    description: "Routine ISS resupply with external experiment platform installation.",
    boosterLanding: true,
  },
  {
    id: 7, name: "HELIOS-3", date: "2026-01-20", displayDate: "Jan 20, 2026",
    status: "Success" as const, vehicle: "VEGA-X",
    payload: "Earth Observation Constellation (12 sats)", orbit: "SSO 550km",
    description: "Deployed 12 satellites for global Earth observation coverage.",
    boosterLanding: true,
  },
  {
    id: 8, name: "AURORA-15", date: "2026-03-28", displayDate: "Mar 28, 2026",
    status: "Upcoming" as const, vehicle: "VEGA-1",
    payload: "IoT Constellation Phase 2", orbit: "LEO 500km",
    description: "Second phase deployment of global IoT connectivity constellation.",
    boosterLanding: false,
  },
  {
    id: 9, name: "TITAN-TEST", date: "2026-06-15", displayDate: "Jun 15, 2026",
    status: "Upcoming" as const, vehicle: "TITAN-H",
    payload: "Lunar Orbit Insertion Demo", orbit: "TLI",
    description: "First TITAN-H flight. Uncrewed lunar orbit insertion demonstration.",
    boosterLanding: true,
  },
  {
    id: 10, name: "VOYAGER-1", date: "2026-09-01", displayDate: "Sep 1, 2026",
    status: "Upcoming" as const, vehicle: "TITAN-H",
    payload: "Deep Space Probe", orbit: "Interplanetary",
    description: "First interplanetary mission — probe targeting Mars flyby trajectory.",
    boosterLanding: true,
  },
];

const statusColors: Record<string, string> = {
  Success: "var(--accent-success)",
  Upcoming: "var(--accent)",
};

export default function MissionsPage() {
  const [filter, setFilter] = useState<FilterStatus>("All");
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const filtered = filter === "All" ? missions : missions.filter((m) => m.status === filter);

  return (
    <>
      <StarField count={60} />

      <section className="relative pt-28 sm:pt-40 pb-8 sm:pb-10 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="text-[10px] tracking-[0.3em] uppercase text-white/25 mb-6 block">
              Mission Log
            </span>
            <h1 className="text-3xl sm:text-5xl md:text-7xl lg:text-8xl text-display mb-6">
              Launch <span className="gradient-text-cool">History</span>
            </h1>
            <p className="text-base text-white/35 max-w-xl leading-relaxed">
              Every mission. Every orbit. From first ignition to payload deployment.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters */}
      <section className="px-4 sm:px-6 pb-8 sm:pb-10">
        <div className="max-w-5xl mx-auto flex flex-wrap gap-2">
          {(["All", "Success", "Upcoming"] as FilterStatus[]).map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`px-4 py-2 rounded-lg text-[10px] tracking-[0.12em] uppercase transition-all duration-300 ${
                filter === s
                  ? "bg-white/[0.06] text-white/70 border border-white/[0.1]"
                  : "text-white/25 border border-transparent hover:text-white/40"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </section>

      {/* Mission list */}
      <section className="px-4 sm:px-6 pb-20 sm:pb-32">
        <div className="max-w-5xl mx-auto">
          <AnimatePresence mode="popLayout">
            {filtered.map((m, i) => (
              <motion.div
                key={m.id}
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.5, delay: i * 0.04, ease: [0.22, 1, 0.36, 1] }}
                className="mb-2"
              >
                <button
                  onClick={() => setExpandedId(expandedId === m.id ? null : m.id)}
                  className="w-full glass rounded-xl p-5 text-left hover:bg-[var(--surface-2)] transition-all duration-500 group"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div
                        className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                        style={{
                          backgroundColor: statusColors[m.status],
                          boxShadow: `0 0 6px ${statusColors[m.status]}`,
                        }}
                      />
                      <div>
                        <h3 className="text-sm font-semibold text-white/75">{m.name}</h3>
                        <p className="text-[11px] text-white/20 mt-0.5">
                          {m.displayDate} &middot; {m.vehicle}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span
                        className="text-[9px] tracking-[0.12em] uppercase px-2.5 py-1 rounded-md border hidden sm:block"
                        style={{
                          borderColor: `color-mix(in srgb, ${statusColors[m.status]} 20%, transparent)`,
                          color: statusColors[m.status],
                        }}
                      >
                        {m.status}
                      </span>
                      <motion.svg
                        animate={{ rotate: expandedId === m.id ? 180 : 0 }}
                        width="14" height="14" viewBox="0 0 14 14" fill="none"
                      >
                        <path d="M3 5l4 4 4-4" stroke="rgba(255,255,255,0.2)" strokeWidth="1.2" strokeLinecap="round" />
                      </motion.svg>
                    </div>
                  </div>

                  <AnimatePresence>
                    {expandedId === m.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35 }}
                        className="overflow-hidden"
                      >
                        <div className="pt-4 mt-4 border-t border-white/[0.04]">
                          <p className="text-sm text-white/35 mb-4 leading-relaxed">{m.description}</p>
                          <div className="flex flex-wrap gap-4 text-[11px] text-white/25">
                            <span>Payload: <span className="text-white/50">{m.payload}</span></span>
                            <span>Orbit: <span className="text-white/50">{m.orbit}</span></span>
                            {m.boosterLanding && (
                              <span style={{ color: "var(--accent-success)" }}>Booster Recovered</span>
                            )}
                          </div>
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
