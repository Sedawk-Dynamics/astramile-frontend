"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import StarField from "@/components/ui/StarField";

type Category = "All" | "Launch Updates" | "Company" | "Technology" | "Partnerships";

const articles = [
  {
    id: 1,
    title: "AstraMile Completes Record 12-Satellite Deployment on HELIOS-3",
    date: "Jan 20, 2026",
    category: "Launch Updates" as const,
    excerpt:
      "In our most ambitious mission yet, AstraMile successfully deployed 12 Earth observation satellites into Sun-synchronous orbit aboard VEGA-X, marking a new milestone for the company's rideshare program.",
    image:
      "/images/rocket-launch.jpg",
    readTime: "5 min read",
  },
  {
    id: 2,
    title: "TITAN-H Heavy-Lift Vehicle Passes Critical Design Review",
    date: "Feb 12, 2026",
    category: "Technology" as const,
    excerpt:
      "Our next-generation heavy-lift rocket cleared its final design review ahead of a maiden test flight scheduled for mid-2026, bringing lunar missions one step closer.",
    image:
      "/images/rocket-night.jpg",
    readTime: "4 min read",
  },
  {
    id: 3,
    title: "AstraMile Signs Multi-Launch Agreement with ESA",
    date: "Feb 28, 2026",
    category: "Partnerships" as const,
    excerpt:
      "A new framework contract with the European Space Agency will see AstraMile provide dedicated launch services for three scientific missions through 2028.",
    image:
      "/images/earth-space.jpg",
    readTime: "3 min read",
  },
  {
    id: 4,
    title: "Inside Our New Propulsion Test Facility in West Texas",
    date: "Mar 5, 2026",
    category: "Company" as const,
    excerpt:
      "A behind-the-scenes look at AstraMile's state-of-the-art propulsion testing campus, designed to support over 200 engine test firings per year.",
    image:
      "/images/space-station.jpg",
    readTime: "6 min read",
  },
  {
    id: 5,
    title: "Reusable Fairing Recovery: Lessons from 10 Successful Catches",
    date: "Mar 10, 2026",
    category: "Technology" as const,
    excerpt:
      "AstraMile's fairing recovery program has now achieved a 90% success rate, saving millions per mission and reducing launch turnaround times.",
    image:
      "/images/earth-network.jpg",
    readTime: "4 min read",
  },
  {
    id: 6,
    title: "AstraMile and Orbital Dynamics Partner on In-Space Servicing",
    date: "Mar 14, 2026",
    category: "Partnerships" as const,
    excerpt:
      "The collaboration will develop a satellite servicing vehicle capable of refueling and repairing spacecraft in geostationary orbit.",
    image:
      "/images/rocket-trail.jpg",
    readTime: "3 min read",
  },
  {
    id: 7,
    title: "AURORA-15 Mission Preview: IoT Constellation Phase 2",
    date: "Mar 16, 2026",
    category: "Launch Updates" as const,
    excerpt:
      "Scheduled for late March, AURORA-15 will expand our global IoT connectivity constellation with next-generation CubeSats featuring inter-satellite links.",
    image:
      "/images/launch-site.jpg",
    readTime: "5 min read",
  },
  {
    id: 8,
    title: "AstraMile Opens Applications for 2026 Internship Program",
    date: "Mar 18, 2026",
    category: "Company" as const,
    excerpt:
      "We're looking for the next generation of aerospace engineers, software developers, and mission planners to join us for a 12-week summer internship.",
    image:
      "/images/lab-tech.jpg",
    readTime: "2 min read",
  },
  {
    id: 9,
    title: "Booster B-007 Achieves Fifth Consecutive Landing",
    date: "Mar 8, 2026",
    category: "Launch Updates" as const,
    excerpt:
      "VEGA-X booster B-007 set a company record with its fifth successful autonomous landing, demonstrating the durability of our reusable first-stage design.",
    image:
      "/images/rocket-launch.jpg",
    readTime: "3 min read",
  },
  {
    id: 10,
    title: "AstraMile Unveils Methane-Powered Engine Prototype",
    date: "Jan 30, 2026",
    category: "Technology" as const,
    excerpt:
      "The ARC-M1 engine completed a 120-second static fire test, producing 250 kN of thrust and validating the company's shift toward methane propulsion.",
    image:
      "/images/rocket-night.jpg",
    readTime: "5 min read",
  },
];

const categories: Category[] = [
  "All",
  "Launch Updates",
  "Company",
  "Technology",
  "Partnerships",
];

const categoryColors: Record<string, string> = {
  "Launch Updates": "var(--accent, #38bdf8)",
  Company: "#a78bfa",
  Technology: "#34d399",
  Partnerships: "#fbbf24",
};

export default function NewsPage() {
  const [filter, setFilter] = useState<Category>("All");

  const filtered =
    filter === "All"
      ? articles
      : articles.filter((a) => a.category === filter);

  const featured = filtered[0];
  const rest = filtered.slice(1);

  return (
    <>
      <StarField count={60} />

      {/* Hero */}
      <section className="relative pt-28 sm:pt-40 pb-16 sm:pb-24 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="text-[10px] tracking-[0.3em] uppercase text-white/25 mb-6 block">
              Press &amp; Blog
            </span>
            <h1 className="text-3xl sm:text-5xl md:text-7xl lg:text-8xl text-display mb-6">
              News &amp; <span className="gradient-text-cool">Updates</span>
            </h1>
            <p className="text-base text-white/35 max-w-xl leading-relaxed">
              The latest from AstraMile — launches, technology breakthroughs,
              partnerships, and company milestones.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters */}
      <section className="px-4 sm:px-6 pb-8 sm:pb-10">
        <div className="max-w-5xl mx-auto flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`px-4 py-2 rounded-lg text-[10px] tracking-[0.12em] uppercase transition-all duration-300 ${
                filter === c
                  ? "bg-white/[0.06] text-white/70 border border-white/[0.1]"
                  : "text-white/25 border border-transparent hover:text-white/40"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </section>

      {/* Featured Article */}
      <AnimatePresence mode="popLayout">
        {featured && (
          <section key={`featured-${featured.id}`} className="px-4 sm:px-6 pb-10">
            <div className="max-w-5xl mx-auto">
              <motion.article
                layout
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="glass rounded-2xl overflow-hidden gradient-border hover:scale-[1.005] transition-transform duration-500"
              >
                <div className="flex flex-col lg:flex-row">
                  <div className="relative w-full lg:w-1/2 h-64 sm:h-72 lg:h-auto lg:min-h-[340px]">
                    <Image
                      src={featured.image}
                      alt={featured.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#06060f]/80 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-[#06060f]/60" />
                  </div>
                  <div className="p-6 sm:p-8 lg:p-10 flex flex-col justify-center lg:w-1/2">
                    <span
                      className="text-[9px] tracking-[0.15em] uppercase px-2.5 py-1 rounded-md border w-fit mb-4"
                      style={{
                        borderColor: `color-mix(in srgb, ${categoryColors[featured.category] ?? "#38bdf8"} 25%, transparent)`,
                        color: categoryColors[featured.category] ?? "#38bdf8",
                      }}
                    >
                      {featured.category}
                    </span>
                    <h2 className="text-xl sm:text-2xl lg:text-3xl text-display text-white/90 mb-3 leading-tight">
                      {featured.title}
                    </h2>
                    <p className="text-sm text-white/35 leading-relaxed mb-5">
                      {featured.excerpt}
                    </p>
                    <div className="flex items-center gap-3 text-[11px] text-white/20">
                      <span>{featured.date}</span>
                      <span className="w-1 h-1 rounded-full bg-white/15" />
                      <span>{featured.readTime}</span>
                    </div>
                  </div>
                </div>
              </motion.article>
            </div>
          </section>
        )}
      </AnimatePresence>

      {/* Article Grid */}
      <section className="px-4 sm:px-6 pb-20 sm:pb-32">
        <div className="max-w-5xl mx-auto">
          <AnimatePresence mode="popLayout">
            <motion.div
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5"
            >
              {rest.map((article, i) => (
                <motion.article
                  key={article.id}
                  layout
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{
                    duration: 0.5,
                    delay: i * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="glass rounded-2xl overflow-hidden gradient-border hover:scale-[1.02] hover:-translate-y-1 transition-all duration-500 group cursor-pointer"
                >
                  <div className="relative h-48 w-full overflow-hidden">
                    <Image
                      src={article.image}
                      alt={article.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#06060f]/70 to-transparent" />
                    <span
                      className="absolute top-3 left-3 text-[9px] tracking-[0.15em] uppercase px-2.5 py-1 rounded-md border backdrop-blur-sm bg-[#06060f]/40"
                      style={{
                        borderColor: `color-mix(in srgb, ${categoryColors[article.category] ?? "#38bdf8"} 25%, transparent)`,
                        color: categoryColors[article.category] ?? "#38bdf8",
                      }}
                    >
                      {article.category}
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="text-sm font-semibold text-white/80 mb-2 leading-snug line-clamp-2 group-hover:text-white/95 transition-colors duration-300">
                      {article.title}
                    </h3>
                    <p className="text-xs text-white/30 leading-relaxed mb-4 line-clamp-3">
                      {article.excerpt}
                    </p>
                    <div className="flex items-center gap-3 text-[11px] text-white/20">
                      <span>{article.date}</span>
                      <span className="w-1 h-1 rounded-full bg-white/15" />
                      <span>{article.readTime}</span>
                    </div>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </>
  );
}
