"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { motion } from "framer-motion";
import Button from "@/components/ui/Button";

export default function Hero() {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 1.6 });

    // Image zoom-settle
    tl.fromTo(
      imageRef.current,
      { scale: 1.15, opacity: 0 },
      { scale: 1, opacity: 1, duration: 2, ease: "power2.out" },
      0
    );

    // Line 1: clip reveal
    tl.fromTo(
      line1Ref.current,
      { opacity: 0, y: 60, clipPath: "inset(100% 0 0 0)" },
      {
        opacity: 1,
        y: 0,
        clipPath: "inset(0% 0 0 0)",
        duration: 1,
        ease: "power4.out",
        onComplete() {
          gsap.set(line1Ref.current, { clipPath: "none" });
        },
      },
      0.3
    );

    // Line 2: clip reveal
    tl.fromTo(
      line2Ref.current,
      { opacity: 0, y: 60, clipPath: "inset(100% 0 0 0)" },
      {
        opacity: 1,
        y: 0,
        clipPath: "inset(0% 0 0 0)",
        duration: 1,
        ease: "power4.out",
        onComplete() {
          gsap.set(line2Ref.current, { clipPath: "none" });
        },
      },
      0.5
    );

    // Subtitle
    tl.fromTo(
      subRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
      0.9
    );

    // CTA
    tl.fromTo(
      ctaRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
      1.1
    );
  }, []);

  return (
    <section className="relative h-screen min-h-[700px] flex flex-col justify-center overflow-clip">
      {/* Background image */}
      <div ref={imageRef} className="absolute inset-0 opacity-0">
        <Image
          src="/images/rocket-launch.jpg"
          alt="Rocket launch at night"
          fill
          className="object-cover object-center"
          priority
          sizes="100vw"
        />
        {/* Multi-layer overlay */}
        <div className="absolute inset-0 bg-[#06060f]/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#06060f] via-transparent to-[#06060f]/60" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#06060f]/80 via-transparent to-transparent" />
      </div>

      {/* Aurora glow */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{ scale: [1, 1.05, 1], opacity: [0.15, 0.25, 0.15] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-0 right-0 w-[70vw] h-[70vh] bg-[radial-gradient(ellipse_at_top_right,_rgba(125,180,224,0.08)_0%,_transparent_60%)]"
        />
        <motion.div
          animate={{ scale: [1.05, 1, 1.05], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-0 left-0 w-[50vw] h-[50vh] bg-[radial-gradient(ellipse_at_bottom_left,_rgba(196,154,108,0.06)_0%,_transparent_60%)]"
        />
      </div>

      {/* Decorative vertical line — left accent */}
      <div className="absolute left-6 lg:left-10 top-[15%] bottom-[15%] hidden md:flex flex-col items-center z-10">
        <motion.div
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ delay: 2.5, duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          className="w-px h-full origin-top"
          style={{ background: "linear-gradient(180deg, transparent, rgba(125,180,224,0.15) 30%, rgba(125,180,224,0.15) 70%, transparent)" }}
        />
      </div>

      {/* Content — left-aligned editorial */}
      <div className="relative z-10 px-6 lg:px-16 pt-32 max-w-7xl mx-auto w-full flex-1 flex items-center">
        <div className="max-w-3xl">
          {/* Heading */}
          <h1
            ref={headingRef}
            className="text-display text-[2.8rem] sm:text-6xl md:text-8xl lg:text-[9rem] mb-6 md:mb-8"
          >
            <span ref={line1Ref} className="block opacity-0 text-white/90">
              Reaching
            </span>
            <span ref={line2Ref} className="block opacity-0 gradient-text-cool">
              Beyond Earth
            </span>
          </h1>

          {/* Subtitle */}
          <p
            ref={subRef}
            className="text-sm sm:text-base md:text-lg text-white/30 max-w-lg leading-relaxed mb-8 md:mb-12 opacity-0"
          >
            Pioneering reusable launch vehicles to make space accessible. From
            low Earth orbit to deep space — one launch at a time.
          </p>

          {/* CTAs */}
          <div ref={ctaRef} className="flex flex-wrap gap-3 sm:gap-4 opacity-0">
            <Button href="/missions" variant="primary" size="md" className="sm:!px-9 sm:!py-4 sm:!text-[11px]">
              Explore Missions
            </Button>
            <Button href="/contact" variant="outline" size="md" className="sm:!px-9 sm:!py-4 sm:!text-[11px]">
              Get to Orbit
            </Button>
          </div>
        </div>
      </div>

      {/* ── Bottom telemetry bar ── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.8, duration: 0.8 }}
        className="relative z-10 w-full shrink-0"
      >
        <div className="h-px w-full bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-16 py-3 sm:py-5 flex items-center justify-between gap-4">
          {/* Scroll hint */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <motion.div
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <svg width="14" height="20" viewBox="0 0 14 20" fill="none">
                <rect x="1" y="1" width="12" height="18" rx="6" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                <motion.circle
                  cx="7"
                  cy="7"
                  r="1.5"
                  fill="rgba(255,255,255,0.25)"
                  animate={{ cy: [6, 10, 6] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                />
              </svg>
            </motion.div>
            <span className="text-[9px] tracking-[0.3em] uppercase text-white/15 hidden sm:block">
              Scroll
            </span>
          </div>

          {/* Telemetry stats */}
          <div className="hidden md:flex items-center gap-5 lg:gap-12">
            {[
              { label: "Launches", value: "47" },
              { label: "Recovered", value: "12" },
              { label: "Uptime", value: "99.8%" },
              { label: "Orbit Insertions", value: "39" },
            ].map((stat) => (
              <div key={stat.label} className="flex items-center gap-1.5 lg:gap-2.5">
                <span className="text-[10px] lg:text-[11px] font-mono text-white/50 tabular-nums">{stat.value}</span>
                <span className="text-[7px] lg:text-[8px] tracking-[0.2em] uppercase text-white/20">{stat.label}</span>
              </div>
            ))}
          </div>

          {/* Mission status */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <span className="w-1 h-1 rounded-full bg-[var(--accent-success)]" />
            <span className="text-[8px] sm:text-[9px] tracking-[0.15em] sm:tracking-[0.2em] uppercase text-white/20">
              <span className="hidden sm:inline">All Systems </span>Nominal
            </span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
