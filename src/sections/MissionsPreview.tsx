"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";

const missions = [
  {
    name: "AURORA-1",
    date: "Mar 2026",
    status: "Upcoming",
    vehicle: "VEGA-1",
    payload: "Satellite Constellation",
    color: "var(--accent)",
  },
  {
    name: "HELIOS-3",
    date: "Jan 2026",
    status: "Success",
    vehicle: "VEGA-X",
    payload: "Earth Observation",
    color: "var(--accent-success)",
  },
  {
    name: "PIONEER-7",
    date: "Nov 2025",
    status: "Success",
    vehicle: "VEGA-X",
    payload: "ISS Resupply",
    color: "var(--accent-success)",
  },
  {
    name: "GENESIS-2",
    date: "Aug 2025",
    status: "Success",
    vehicle: "VEGA-1",
    payload: "Tech Demonstration",
    color: "var(--accent-success)",
  },
  {
    name: "TITAN-TEST",
    date: "Jun 2026",
    status: "Upcoming",
    vehicle: "TITAN-H",
    payload: "Lunar Orbit Demo",
    color: "var(--accent)",
  },
];

export default function MissionsPreview() {
  return (
    <section className="relative py-16 sm:py-32 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto relative">
        <SectionHeading
          label="Mission Log"
          title="Launch History"
          description="Every ignition. Every orbit. Tracked from countdown to deployment."
        />

        <div className="space-y-3">
          {missions.map((m, i) => (
            <motion.div
              key={m.name}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{
                duration: 0.6,
                delay: i * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="glass gradient-border rounded-xl p-4 sm:p-5 flex items-center justify-between gap-3 sm:gap-4 group hover:bg-[var(--surface-2)] transition-all duration-500"
            >
              <div className="flex items-center gap-4">
                <div
                  className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                  style={{
                    backgroundColor: m.color,
                    boxShadow: `0 0 6px ${m.color}`,
                  }}
                />
                <div>
                  <h3 className="text-sm font-semibold text-white/80">
                    {m.name}
                  </h3>
                  <p className="text-[10px] sm:text-[11px] text-white/25 mt-0.5">
                    {m.date} &middot; {m.vehicle}<span className="hidden sm:inline"> &middot; {m.payload}</span>
                  </p>
                </div>
              </div>

              <span
                className="text-[9px] tracking-[0.15em] uppercase px-2.5 py-1 rounded-md border flex-shrink-0"
                style={{
                  borderColor: `color-mix(in srgb, ${m.color} 25%, transparent)`,
                  color: m.color,
                }}
              >
                {m.status}
              </span>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-14">
          <Button href="/missions" variant="outline">
            All Missions
          </Button>
        </div>
      </div>
    </section>
  );
}
