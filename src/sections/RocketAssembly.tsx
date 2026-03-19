"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/*
 * Skyroot-inspired rocket assembly + launch scroll section.
 *
 * Layout: dramatic background image, text on left, rocket on right.
 * As the user scrolls, the rocket assembles part-by-part (engine → body →
 * nose cone slide up), labels appear, then the rocket launches upward
 * and flies off screen with fire/smoke effects.
 */

const milestones = [
  {
    label: "Engine Assembly",
    time: "T-120",
    description: "Raptor-class engines secured to thrust structure. Gimbal systems tested.",
  },
  {
    label: "Fuel Loading",
    time: "T-60",
    description: "LOX and liquid methane pressurised into main tanks. Levels nominal.",
  },
  {
    label: "Avionics Online",
    time: "T-30",
    description: "NOVA flight computer booted. Inertial navigation and GPS lock confirmed.",
  },
  {
    label: "Launch Commit",
    time: "T-10",
    description: "All systems green. Autosequencer has control. Hold-down clamps armed.",
  },
  {
    label: "Liftoff",
    time: "T-0",
    description: "Main engine ignition. Vehicle has cleared the tower.",
  },
];

export default function RocketAssembly() {
  const sectionRef = useRef<HTMLDivElement>(null);

  // Rocket parts refs
  const engineRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const noseRef = useRef<HTMLDivElement>(null);
  const rocketGroupRef = useRef<HTMLDivElement>(null);
  const flameRef = useRef<HTMLDivElement>(null);
  const smokeRef = useRef<HTMLDivElement>(null);

  // Text refs
  const titleRef = useRef<HTMLDivElement>(null);
  const milestoneRefs = useRef<(HTMLDivElement | null)[]>([]);
  const progressTrackRef = useRef<HTMLDivElement>(null);
  const progressFillRef = useRef<HTMLDivElement>(null);

  // Glow / bg refs
  const bgGlowRef = useRef<HTMLDivElement>(null);
  const launchFlashRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    // Responsive check — simplify on mobile
    const isMobile = window.innerWidth < 1024;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=2400",
          pin: true,
          scrub: 1,
          anticipatePin: 1,
        },
      });

      /* ── Phase 1: Title fades in (0 → 5) ── */
      tl.fromTo(
        titleRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 5, ease: "power3.out" },
        0
      );

      /* ── Phase 2: Rocket assembles (5 → 35) ── */
      // Engine slides up from below
      tl.fromTo(
        engineRef.current,
        { y: 250, opacity: 0 },
        { y: 0, opacity: 1, duration: 10, ease: "power2.out" },
        5
      );

      // Milestone 0 — Engine Assembly
      tl.fromTo(
        milestoneRefs.current[0],
        { opacity: 0, x: -20 },
        { opacity: 1, x: 0, duration: 4, ease: "power2.out" },
        7
      );

      // Body slides up
      tl.fromTo(
        bodyRef.current,
        { y: 200, opacity: 0 },
        { y: 0, opacity: 1, duration: 10, ease: "power2.out" },
        12
      );

      // Milestone 1 — Fuel Loading
      tl.fromTo(
        milestoneRefs.current[1],
        { opacity: 0, x: -20 },
        { opacity: 1, x: 0, duration: 4, ease: "power2.out" },
        14
      );

      // Nose cone drops in from above
      tl.fromTo(
        noseRef.current,
        { y: -180, opacity: 0 },
        { y: 0, opacity: 1, duration: 10, ease: "back.out(1.2)" },
        20
      );

      // Milestone 2 — Avionics Online
      tl.fromTo(
        milestoneRefs.current[2],
        { opacity: 0, x: -20 },
        { opacity: 1, x: 0, duration: 4, ease: "power2.out" },
        22
      );

      // Progress bar grows
      tl.fromTo(
        progressFillRef.current,
        { scaleY: 0 },
        { scaleY: 1, duration: 30, ease: "none" },
        5
      );

      /* ── Phase 3: Pre-launch (35 → 50) ── */
      // Background glow intensifies
      tl.to(bgGlowRef.current, {
        opacity: 0.6,
        scale: 1.3,
        duration: 15,
        ease: "power2.out",
      }, 35);

      // Milestone 3 — Launch Commit
      tl.fromTo(
        milestoneRefs.current[3],
        { opacity: 0, x: -20 },
        { opacity: 1, x: 0, duration: 4, ease: "power2.out" },
        37
      );

      // Pre-launch vibration — subtle at first, building intensity
      tl.to(rocketGroupRef.current, {
        x: "random(-1, 1)",
        y: "random(-0.5, 0.5)",
        duration: 0.06,
        repeat: 60,
        yoyo: true,
        ease: "none",
      }, 42);

      /* ── Phase 4: Ignition + Launch (50 → 75) ── */
      // Pre-ignition: small flame flicker (engine startup)
      tl.fromTo(
        flameRef.current,
        { scaleY: 0, scaleX: 0.3, opacity: 0 },
        { scaleY: 0.3, scaleX: 0.6, opacity: 0.8, duration: 2, ease: "power1.out" },
        47
      );

      // Full ignition — flame ramps up big
      tl.to(flameRef.current, {
        scaleY: 1.5, scaleX: 1.3, opacity: 1, duration: 3, ease: "power2.out",
      }, 50);

      // Intense shaking during ignition
      tl.to(rocketGroupRef.current, {
        x: "random(-4, 4)",
        y: "random(-2, 2)",
        duration: 0.04,
        repeat: 200,
        yoyo: true,
        ease: "none",
      }, 50);

      // Smoke billows out — starts with ignition
      tl.fromTo(
        smokeRef.current,
        { opacity: 0, scaleX: 0.2, scaleY: 0.3 },
        { opacity: 0.35, scaleX: 0.6, scaleY: 0.5, duration: 4, ease: "power2.out" },
        49
      );
      tl.to(smokeRef.current, {
        opacity: 0.5, scaleX: 1.0, scaleY: 0.8, duration: 8, ease: "power1.out",
      }, 53);

      // Background glow goes red-orange during ignition
      tl.to(bgGlowRef.current, {
        opacity: 0.9,
        scale: 1.8,
        duration: 8,
        ease: "power2.out",
      }, 50);

      // Milestone 4 — Liftoff
      tl.fromTo(
        milestoneRefs.current[4],
        { opacity: 0, x: -20 },
        { opacity: 1, x: 0, duration: 4, ease: "power2.out" },
        52
      );

      // Launch flash — bright initial burst then fade
      tl.fromTo(
        launchFlashRef.current,
        { opacity: 0 },
        { opacity: 0.35, duration: 1.5, ease: "power4.out" },
        51
      );
      tl.to(launchFlashRef.current, {
        opacity: 0.05,
        duration: 5,
        ease: "power2.in",
      }, 53);
      tl.to(launchFlashRef.current, {
        opacity: 0,
        duration: 6,
      }, 60);

      // Screen / section shake during launch
      tl.to(section, {
        x: "random(-3, 3)",
        duration: 0.05,
        repeat: 100,
        yoyo: true,
        ease: "none",
      }, 52);

      /* ── Phase 5: Rocket flies away (62 → 90) ── */
      // Rocket lifts off — slow initially (fighting gravity), then accelerating
      tl.to(
        rocketGroupRef.current,
        {
          y: isMobile ? -700 : -1100,
          scale: 0.3,
          duration: 28,
          ease: "power3.in",
        },
        62
      );

      // Flame intensifies and elongates as rocket climbs
      tl.to(flameRef.current, {
        scaleY: 4.5,
        scaleX: 1.0,
        duration: 25,
        ease: "power2.in",
      }, 62);

      // Smoke continues billowing but fades as rocket clears
      tl.to(smokeRef.current, {
        scaleX: 1.5,
        scaleY: 1.0,
        opacity: 0.3,
        duration: 12,
      }, 65);
      tl.to(smokeRef.current, {
        opacity: 0,
        duration: 8,
      }, 76);

      // Background glow fades as rocket departs
      tl.to(bgGlowRef.current, {
        opacity: 0.1,
        scale: 0.8,
        duration: 15,
      }, 72);

      /* ── Phase 6: Everything fades, final text (85 → 100) ── */
      // Fade out milestones
      tl.to(
        milestoneRefs.current,
        { opacity: 0, y: -10, duration: 8, stagger: 0.5 },
        80
      );

      // Title text changes
      tl.to(titleRef.current, {
        opacity: 0,
        y: -20,
        duration: 8,
      }, 85);
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-screen overflow-hidden"
    >
      {/* ── Background: dramatic launch site image ── */}
      <div className="absolute inset-0">
        <Image
          src="/images/launch-site.jpg"
          alt="Launch site at dusk"
          fill
          className="object-cover object-bottom scale-110"
          sizes="100vw"
          priority
        />
        {/* Dark overlays for readability */}
        <div className="absolute inset-0 bg-[#06060f]/60" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#06060f]/85 via-[#06060f]/50 to-[#06060f]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#06060f] via-transparent to-[#06060f]/50" />
      </div>

      {/* ── Background glow (intensifies at launch) ── */}
      <div
        ref={bgGlowRef}
        className="absolute bottom-0 right-[15%] w-[500px] h-[500px] rounded-full opacity-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(255, 140, 50, 0.25) 0%, rgba(255, 80, 20, 0.1) 40%, transparent 70%)",
        }}
      />

      {/* ── Launch flash overlay — multi-layer for realism ── */}
      <div
        ref={launchFlashRef}
        className="absolute inset-0 opacity-0 pointer-events-none z-20"
      >
        <div className="absolute inset-0 bg-gradient-to-t from-orange-600/30 via-orange-400/10 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-white/15 via-transparent to-transparent" />
        <div className="absolute bottom-0 right-[10%] w-[600px] h-[400px]"
          style={{ background: "radial-gradient(ellipse at center bottom, rgba(255,140,40,0.25) 0%, transparent 70%)" }}
        />
      </div>

      {/* ── Left side: text content ── */}
      <div className="absolute left-6 lg:left-16 xl:left-24 top-1/2 -translate-y-1/2 z-30 max-w-md">
        {/* Title block */}
        <div ref={titleRef} className="mb-12 opacity-0">
          <span className="text-[10px] tracking-[0.3em] uppercase text-[var(--accent)]/70 block mb-4">
            Assembly &amp; Launch Sequence
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl text-display text-white/90 mb-4">
            Building
            <br />
            <span className="gradient-text-cool">the Future</span>
          </h2>
          <p className="text-sm text-white/30 leading-relaxed max-w-sm">
            Watch our VEGA-X vehicle assemble and launch in real time. Every
            component precision-engineered for the journey beyond.
          </p>
        </div>

        {/* Milestone progress */}
        <div className="flex gap-5">
          {/* Vertical progress bar */}
          <div className="flex flex-col items-center pt-1">
            <div
              ref={progressTrackRef}
              className="relative w-[1px] bg-white/[0.06] rounded-full"
              style={{ height: `${milestones.length * 64}px` }}
            >
              <div
                ref={progressFillRef}
                className="absolute top-0 left-0 w-full bg-[var(--accent)] rounded-full origin-top"
                style={{ height: "100%", transform: "scaleY(0)" }}
              />
            </div>
          </div>

          {/* Milestone labels */}
          <div className="flex flex-col gap-4">
            {milestones.map((m, i) => (
              <div
                key={i}
                ref={(el) => { milestoneRefs.current[i] = el; }}
                className="opacity-0"
              >
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="text-[9px] font-mono tracking-[0.15em] text-[var(--accent)]">
                    {m.time}
                  </span>
                  <span className="text-[11px] font-semibold text-white/70">
                    {m.label}
                  </span>
                </div>
                <p className="text-[11px] text-white/25 leading-relaxed max-w-xs">
                  {m.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Right side: Rocket assembly ── */}
      <div
        ref={rocketGroupRef}
        className="absolute right-[5%] md:right-[10%] lg:right-[15%] bottom-[5%] z-10 flex flex-col items-center"
        style={{ width: "clamp(60px, 8vw, 160px)", maxHeight: "80vh" }}
      >
        {/* ═══ NOSE CONE — CSS metallic cylinder ═══ */}
        <div ref={noseRef} className="relative opacity-0 z-30 flex justify-center" style={{ width: "100%" }}>
          <div className="relative" style={{ width: "38%", aspectRatio: "1 / 2.8" }}>
            {/* Nose cone shape via clip-path */}
            <div
              className="absolute inset-0 rounded-b-sm"
              style={{
                clipPath: "polygon(50% 0%, 100% 100%, 0% 100%)",
                background: "linear-gradient(90deg, #6a6a74 0%, #8a8a94 8%, #b8b8c4 22%, #d8d8e2 32%, #eeeef4 38%, #d0d0da 45%, #b0b0ba 55%, #8e8e98 72%, #6e6e78 88%, #5a5a64 100%)",
                boxShadow: "0 0 40px rgba(255,255,255,0.04)",
              }}
            />
            {/* Panel seam line */}
            <div className="absolute left-1/2 top-[15%] bottom-0 w-px bg-black/[0.06]" style={{ transform: "translateX(-0.5px)" }} />
            {/* Specular highlight streak */}
            <div
              className="absolute top-[8%] bottom-0 w-[3px] rounded-full"
              style={{
                left: "32%",
                background: "linear-gradient(180deg, transparent, rgba(255,255,255,0.25) 20%, rgba(255,255,255,0.15) 80%, transparent)",
                clipPath: "polygon(50% 0%, 100% 100%, 0% 100%)",
              }}
            />
          </div>
          {/* Antenna tip */}
          <div
            className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-full"
            style={{ width: "2px", height: "8px", background: "linear-gradient(180deg, #e0e0e8, #a0a0a8)" }}
          />
        </div>

        {/* ═══ MAIN BODY — CSS metallic cylinders with boosters ═══ */}
        <div ref={bodyRef} className="relative opacity-0 -mt-px z-20" style={{ width: "100%" }}>
          <div className="relative flex justify-center" style={{ aspectRatio: "1 / 3.6" }}>

            {/* ── Core stage ── */}
            <div
              className="relative overflow-hidden rounded-sm"
              style={{
                width: "38%",
                height: "100%",
                background: "linear-gradient(90deg, #626270 0%, #7e7e8c 6%, #a4a4b2 16%, #c4c4d0 26%, #dcdce6 34%, #eaeaf2 38%, #d8d8e2 44%, #bcbcc8 54%, #9a9aa6 68%, #7e7e8a 82%, #646470 95%, #565662 100%)",
                boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.04), 0 0 30px rgba(0,0,0,0.3)",
              }}
            >
              {/* Interstage band (top) */}
              <div className="absolute top-0 left-0 right-0 h-[5%]" style={{ background: "linear-gradient(90deg, #404048, #585862, #4a4a52, #3e3e46)" }} />
              {/* Panel seams */}
              {[12, 28, 44, 60, 76].map((p) => (
                <div key={p} className="absolute left-0 right-0" style={{ top: `${p}%`, height: "1px", background: "linear-gradient(90deg, transparent 5%, rgba(0,0,0,0.15) 20%, rgba(0,0,0,0.1) 80%, transparent 95%)" }} />
              ))}
              {/* Vertical seam */}
              <div className="absolute top-[5%] bottom-0 left-1/2 w-px -translate-x-px bg-black/[0.05]" />
              {/* Left specular highlight */}
              <div className="absolute top-[5%] bottom-0 w-[4px]" style={{ left: "28%", background: "linear-gradient(180deg, rgba(255,255,255,0.12), rgba(255,255,255,0.08))" }} />
              {/* ASTRAMILE logo area */}
              <div className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center" style={{ top: "18%" }}>
                <span style={{ fontSize: "clamp(3px, 0.65vw, 7px)", letterSpacing: "0.25em", color: "rgba(100,160,210,0.4)", fontFamily: "monospace", fontWeight: "bold" }}>
                  ASTRAMILE
                </span>
                <span style={{ fontSize: "clamp(2px, 0.4vw, 4.5px)", letterSpacing: "0.15em", color: "rgba(255,255,255,0.15)", fontFamily: "monospace", marginTop: "2px" }}>
                  VEGA-X
                </span>
              </div>
              {/* Flag stripe */}
              <div className="absolute left-1/2 -translate-x-1/2 flex flex-col gap-px" style={{ top: "30%", width: "30%" }}>
                <div className="h-px rounded-full" style={{ background: "rgba(255,153,51,0.35)" }} />
                <div className="h-px rounded-full" style={{ background: "rgba(255,255,255,0.2)" }} />
                <div className="h-px rounded-full" style={{ background: "rgba(19,136,8,0.3)" }} />
              </div>
              {/* Cable raceway */}
              <div className="absolute top-[5%] bottom-0" style={{ right: "16%", width: "2px", background: "linear-gradient(180deg, rgba(60,60,70,0.5), rgba(60,60,70,0.3))", boxShadow: "1px 0 0 rgba(255,255,255,0.03)" }} />
            </div>

            {/* ── Left booster ── */}
            <div
              className="absolute rounded-sm overflow-hidden"
              style={{
                width: "14%",
                height: "72%",
                bottom: "0",
                left: "17%",
                background: "linear-gradient(90deg, #585864 0%, #7a7a86 15%, #9a9aa6 30%, #b0b0bc 42%, #a0a0ac 55%, #868692 75%, #6a6a76 100%)",
                boxShadow: "0 0 15px rgba(0,0,0,0.2)",
              }}
            >
              {/* Booster nose cone */}
              <div className="absolute -top-[8%] left-0 right-0 h-[12%]" style={{ clipPath: "polygon(50% 0%, 100% 100%, 0% 100%)", background: "linear-gradient(90deg, #707080, #a0a0b0, #909098)" }} />
              {/* Booster panel seams */}
              <div className="absolute left-0 right-0" style={{ top: "40%", height: "1px", background: "rgba(0,0,0,0.1)" }} />
              <div className="absolute left-0 right-0" style={{ top: "70%", height: "1px", background: "rgba(0,0,0,0.1)" }} />
              {/* Booster highlight */}
              <div className="absolute top-0 bottom-0 w-px" style={{ left: "22%", background: "rgba(255,255,255,0.1)" }} />
              {/* Grid fin */}
              <div className="absolute -left-[40%] top-[8%] rounded-sm" style={{ width: "50%", height: "6%", background: "linear-gradient(180deg, #3a3a42, #2e2e36)", border: "0.5px solid rgba(255,255,255,0.06)" }} />
              {/* Booster skirt */}
              <div className="absolute bottom-0 -left-[8%] h-[7%]" style={{ width: "116%", clipPath: "polygon(10% 0%, 90% 0%, 100% 100%, 0% 100%)", background: "linear-gradient(180deg, #606068, #484850)" }} />
              {/* Landing leg */}
              <div className="absolute -left-[15%] bottom-0 origin-bottom-right" style={{ width: "3px", height: "18%", background: "linear-gradient(180deg, #555560, #3a3a42)", transform: "rotate(10deg)", borderRadius: "1px" }} />
            </div>

            {/* ── Right booster ── */}
            <div
              className="absolute rounded-sm overflow-hidden"
              style={{
                width: "14%",
                height: "72%",
                bottom: "0",
                right: "17%",
                background: "linear-gradient(90deg, #6a6a76 0%, #868692 25%, #a0a0ac 42%, #b0b0bc 58%, #9a9aa6 70%, #7a7a86 85%, #585864 100%)",
                boxShadow: "0 0 15px rgba(0,0,0,0.2)",
              }}
            >
              <div className="absolute -top-[8%] left-0 right-0 h-[12%]" style={{ clipPath: "polygon(50% 0%, 100% 100%, 0% 100%)", background: "linear-gradient(90deg, #909098, #a0a0b0, #707080)" }} />
              <div className="absolute left-0 right-0" style={{ top: "40%", height: "1px", background: "rgba(0,0,0,0.1)" }} />
              <div className="absolute left-0 right-0" style={{ top: "70%", height: "1px", background: "rgba(0,0,0,0.1)" }} />
              <div className="absolute top-0 bottom-0 w-px" style={{ left: "30%", background: "rgba(255,255,255,0.1)" }} />
              {/* Grid fin */}
              <div className="absolute -right-[40%] top-[8%] rounded-sm" style={{ width: "50%", height: "6%", background: "linear-gradient(180deg, #3a3a42, #2e2e36)", border: "0.5px solid rgba(255,255,255,0.06)" }} />
              {/* Booster skirt */}
              <div className="absolute bottom-0 -right-[8%] h-[7%]" style={{ width: "116%", clipPath: "polygon(10% 0%, 90% 0%, 100% 100%, 0% 100%)", background: "linear-gradient(180deg, #606068, #484850)" }} />
              {/* Landing leg */}
              <div className="absolute -right-[15%] bottom-0 origin-bottom-left" style={{ width: "3px", height: "18%", background: "linear-gradient(180deg, #555560, #3a3a42)", transform: "rotate(-10deg)", borderRadius: "1px" }} />
            </div>

            {/* Connection struts */}
            <div className="absolute" style={{ left: "30%", bottom: "20%", width: "2%", height: "1px", background: "#606068" }} />
            <div className="absolute" style={{ left: "30%", bottom: "55%", width: "2%", height: "1px", background: "#606068" }} />
            <div className="absolute" style={{ right: "30%", bottom: "20%", width: "2%", height: "1px", background: "#606068" }} />
            <div className="absolute" style={{ right: "30%", bottom: "55%", width: "2%", height: "1px", background: "#606068" }} />
          </div>
        </div>

        {/* ═══ ENGINE SECTION — CSS metallic with nozzles ═══ */}
        <div ref={engineRef} className="relative opacity-0 -mt-px z-10 flex justify-center" style={{ width: "100%" }}>
          <div className="relative" style={{ width: "52%", aspectRatio: "1 / 0.55" }}>
            {/* Engine skirt */}
            <div
              className="absolute inset-0"
              style={{
                clipPath: "polygon(18% 0%, 82% 0%, 100% 100%, 0% 100%)",
                background: "linear-gradient(90deg, #38383f 0%, #4a4a52 10%, #5a5a64 25%, #686870 40%, #5e5e66 55%, #4e4e56 70%, #40404a 85%, #34343c 100%)",
              }}
            />
            {/* Main engine cluster — 3x3 nozzle grid */}
            <div className="absolute bottom-[5%] left-1/2 -translate-x-1/2 grid grid-cols-3 gap-[3%]" style={{ width: "55%", aspectRatio: "1" }}>
              {[...Array(9)].map((_, i) => (
                <div
                  key={i}
                  className="rounded-full aspect-square"
                  style={{
                    background: `radial-gradient(circle at 40% 40%, #2a2a34 0%, #18181f 40%, #0e0e14 70%, #1a1a22 100%)`,
                    boxShadow: "inset 0 0 2px rgba(0,0,0,0.5), 0 0 1px rgba(100,100,110,0.3)",
                    border: "0.5px solid rgba(80,80,90,0.5)",
                  }}
                />
              ))}
            </div>
            {/* Left booster engine */}
            <div className="absolute bottom-[8%] rounded-full" style={{ left: "5%", width: "14%", aspectRatio: "1", background: "radial-gradient(circle at 40% 40%, #2a2a34, #0e0e14 60%, #1a1a22)", border: "0.5px solid rgba(80,80,90,0.4)" }} />
            {/* Right booster engine */}
            <div className="absolute bottom-[8%] rounded-full" style={{ right: "5%", width: "14%", aspectRatio: "1", background: "radial-gradient(circle at 40% 40%, #2a2a34, #0e0e14 60%, #1a1a22)", border: "0.5px solid rgba(80,80,90,0.4)" }} />
            {/* Landing legs */}
            <div className="absolute bottom-0 origin-top-right" style={{ left: "-4%", width: "3px", height: "60%", background: "linear-gradient(180deg, #505058, #38383f)", transform: "rotate(-12deg) translateY(40%)", borderRadius: "1px" }} />
            <div className="absolute bottom-0 origin-top-left" style={{ right: "-4%", width: "3px", height: "60%", background: "linear-gradient(180deg, #505058, #38383f)", transform: "rotate(12deg) translateY(40%)", borderRadius: "1px" }} />
          </div>
        </div>

        {/* ── Flame effect — multi-layered realistic exhaust ── */}
        <div
          ref={flameRef}
          className="absolute left-1/2 -translate-x-1/2 opacity-0 z-0"
          style={{ width: "200%", top: "100%", transformOrigin: "center top" }}
        >
          <svg viewBox="0 0 320 500" fill="none" className="w-full">
            <defs>
              {/* Turbulence for realistic fire texture */}
              <filter id="flameTurb" x="-30%" y="-10%" width="160%" height="130%">
                <feTurbulence type="fractalNoise" baseFrequency="0.04 0.08" numOctaves="4" seed="3" result="turb">
                  <animate attributeName="seed" values="1;5;2;8;3;7;1" dur="0.8s" repeatCount="indefinite" />
                </feTurbulence>
                <feDisplacementMap in="SourceGraphic" in2="turb" scale="18" xChannelSelector="R" yChannelSelector="G" />
              </filter>
              <filter id="flameTurbSmall" x="-20%" y="-10%" width="140%" height="120%">
                <feTurbulence type="fractalNoise" baseFrequency="0.06 0.12" numOctaves="3" seed="7" result="turb2">
                  <animate attributeName="seed" values="4;9;2;6;4" dur="0.5s" repeatCount="indefinite" />
                </feTurbulence>
                <feDisplacementMap in="SourceGraphic" in2="turb2" scale="10" xChannelSelector="R" yChannelSelector="G" />
              </filter>
              <filter id="flameGlow">
                <feGaussianBlur stdDeviation="8" />
              </filter>
              <filter id="flameBlurSoft">
                <feGaussianBlur stdDeviation="3" />
              </filter>
              {/* Main exhaust gradient */}
              <radialGradient id="flameOuter" cx="50%" cy="20%" r="60%">
                <stop offset="0%" stopColor="#ff6a00" />
                <stop offset="30%" stopColor="#ff4500" />
                <stop offset="60%" stopColor="#cc2200" />
                <stop offset="100%" stopColor="transparent" />
              </radialGradient>
              <radialGradient id="flameMiddle" cx="50%" cy="15%" r="45%">
                <stop offset="0%" stopColor="#ffaa33" />
                <stop offset="40%" stopColor="#ff7700" />
                <stop offset="80%" stopColor="#ff3300" />
                <stop offset="100%" stopColor="transparent" />
              </radialGradient>
              <radialGradient id="flameInner" cx="50%" cy="10%" r="30%">
                <stop offset="0%" stopColor="#fff4cc" />
                <stop offset="30%" stopColor="#ffe066" />
                <stop offset="70%" stopColor="#ffaa33" />
                <stop offset="100%" stopColor="transparent" />
              </radialGradient>
              <radialGradient id="flameCore" cx="50%" cy="8%" r="20%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="50%" stopColor="#fffbe6" />
                <stop offset="100%" stopColor="#ffe066" />
              </radialGradient>
              {/* Booster gradients */}
              <radialGradient id="boosterFlame" cx="50%" cy="20%" r="55%">
                <stop offset="0%" stopColor="#ff8833" />
                <stop offset="50%" stopColor="#ff4400" />
                <stop offset="100%" stopColor="transparent" />
              </radialGradient>
            </defs>

            {/* Ambient glow around entire exhaust */}
            <ellipse cx="160" cy="150" rx="150" ry="220" fill="#ff4500" filter="url(#flameGlow)" opacity="0.25">
              <animate attributeName="opacity" values="0.2;0.3;0.2" dur="0.3s" repeatCount="indefinite" />
            </ellipse>

            {/* === Main engine exhaust === */}
            {/* Layer 0: Huge diffuse heat haze */}
            <ellipse cx="160" cy="180" rx="90" ry="240" fill="url(#flameOuter)" filter="url(#flameGlow)" opacity="0.35">
              <animate attributeName="ry" values="230;260;235;255;230" dur="0.3s" repeatCount="indefinite" />
              <animate attributeName="rx" values="85;100;88;96;85" dur="0.35s" repeatCount="indefinite" />
            </ellipse>
            {/* Layer 1: Wide diffuse outer plume */}
            <ellipse cx="160" cy="170" rx="80" ry="220" fill="url(#flameOuter)" filter="url(#flameTurb)" opacity="0.8">
              <animate attributeName="ry" values="210;240;215;235;210" dur="0.25s" repeatCount="indefinite" />
              <animate attributeName="rx" values="75;88;78;85;75" dur="0.3s" repeatCount="indefinite" />
            </ellipse>
            {/* Layer 2: Mid-tone flame body */}
            <ellipse cx="160" cy="150" rx="55" ry="180" fill="url(#flameMiddle)" filter="url(#flameTurb)" opacity="0.9">
              <animate attributeName="ry" values="170;195;175;190;170" dur="0.2s" repeatCount="indefinite" />
              <animate attributeName="rx" values="50;62;54;60;50" dur="0.25s" repeatCount="indefinite" />
            </ellipse>
            {/* Layer 3: Hot inner flame */}
            <ellipse cx="160" cy="120" rx="35" ry="130" fill="url(#flameInner)" filter="url(#flameTurbSmall)" opacity="0.95">
              <animate attributeName="ry" values="120;140;125;138;120" dur="0.15s" repeatCount="indefinite" />
              <animate attributeName="rx" values="32;40;34;38;32" dur="0.18s" repeatCount="indefinite" />
            </ellipse>
            {/* Layer 4: White-hot core */}
            <ellipse cx="160" cy="70" rx="18" ry="65" fill="url(#flameCore)" filter="url(#flameBlurSoft)" opacity="0.95">
              <animate attributeName="ry" values="60;72;63;70;60" dur="0.1s" repeatCount="indefinite" />
              <animate attributeName="rx" values="16;22;17;20;16" dur="0.12s" repeatCount="indefinite" />
            </ellipse>

            {/* Mach diamonds (shock diamonds in exhaust) */}
            <ellipse cx="160" cy="80" rx="10" ry="5" fill="white" opacity="0.8" filter="url(#flameBlurSoft)">
              <animate attributeName="opacity" values="0.7;0.9;0.7" dur="0.08s" repeatCount="indefinite" />
            </ellipse>
            <ellipse cx="160" cy="110" rx="9" ry="4.5" fill="#ffe8b0" opacity="0.6" filter="url(#flameBlurSoft)">
              <animate attributeName="opacity" values="0.5;0.7;0.5" dur="0.1s" repeatCount="indefinite" />
            </ellipse>
            <ellipse cx="160" cy="140" rx="8" ry="4" fill="#ffcc66" opacity="0.5" filter="url(#flameBlurSoft)">
              <animate attributeName="opacity" values="0.4;0.6;0.4" dur="0.12s" repeatCount="indefinite" />
            </ellipse>
            <ellipse cx="160" cy="168" rx="7" ry="3.5" fill="#ff9944" opacity="0.35" filter="url(#flameBlurSoft)">
              <animate attributeName="opacity" values="0.3;0.45;0.3" dur="0.14s" repeatCount="indefinite" />
            </ellipse>

            {/* === Left booster exhaust === */}
            <ellipse cx="75" cy="120" rx="38" ry="110" fill="url(#boosterFlame)" filter="url(#flameTurb)" opacity="0.75">
              <animate attributeName="ry" values="100;120;105;118;100" dur="0.22s" repeatCount="indefinite" />
              <animate attributeName="rx" values="35;44;37;42;35" dur="0.28s" repeatCount="indefinite" />
            </ellipse>
            <ellipse cx="75" cy="95" rx="20" ry="70" fill="url(#flameInner)" filter="url(#flameTurbSmall)" opacity="0.8">
              <animate attributeName="ry" values="65;78;68;75;65" dur="0.16s" repeatCount="indefinite" />
            </ellipse>
            <ellipse cx="75" cy="70" rx="9" ry="30" fill="white" opacity="0.6" filter="url(#flameBlurSoft)">
              <animate attributeName="ry" values="28;35;29;33;28" dur="0.1s" repeatCount="indefinite" />
            </ellipse>

            {/* === Right booster exhaust === */}
            <ellipse cx="245" cy="120" rx="38" ry="110" fill="url(#boosterFlame)" filter="url(#flameTurb)" opacity="0.75">
              <animate attributeName="ry" values="100;118;105;115;100" dur="0.24s" repeatCount="indefinite" />
              <animate attributeName="rx" values="35;44;37;42;35" dur="0.26s" repeatCount="indefinite" />
            </ellipse>
            <ellipse cx="245" cy="95" rx="20" ry="70" fill="url(#flameInner)" filter="url(#flameTurbSmall)" opacity="0.8">
              <animate attributeName="ry" values="65;78;68;75;65" dur="0.18s" repeatCount="indefinite" />
            </ellipse>
            <ellipse cx="245" cy="70" rx="9" ry="30" fill="white" opacity="0.6" filter="url(#flameBlurSoft)">
              <animate attributeName="ry" values="28;35;29;33;28" dur="0.11s" repeatCount="indefinite" />
            </ellipse>

            {/* Sparks / embers flying off — more and wider */}
            {[...Array(20)].map((_, i) => {
              const cx = 120 + Math.random() * 80;
              const startY = 100 + Math.random() * 100;
              const endY = startY + 80 + Math.random() * 120;
              const endX = cx + (Math.random() - 0.5) * 120;
              const dur = (0.6 + Math.random() * 1.2).toFixed(2);
              const size = 1 + Math.random() * 2.5;
              const delay = (Math.random() * 2).toFixed(2);
              return (
                <circle key={i} r={size} fill="#ffcc44" opacity="0">
                  <animate attributeName="cx" values={`${cx};${endX}`} dur={`${dur}s`} begin={`${delay}s`} repeatCount="indefinite" />
                  <animate attributeName="cy" values={`${startY};${endY}`} dur={`${dur}s`} begin={`${delay}s`} repeatCount="indefinite" />
                  <animate attributeName="opacity" values="0;0.9;0.7;0" dur={`${dur}s`} begin={`${delay}s`} repeatCount="indefinite" />
                  <animate attributeName="r" values={`${size};${size * 0.3}`} dur={`${dur}s`} begin={`${delay}s`} repeatCount="indefinite" />
                </circle>
              );
            })}
          </svg>
        </div>

        {/* ── Smoke — dense billowing exhaust cloud ── */}
        <div
          ref={smokeRef}
          className="absolute -bottom-8 left-1/2 -translate-x-1/2 opacity-0 z-0 pointer-events-none"
          style={{ width: "450%", transformOrigin: "center top" }}
        >
          <svg viewBox="0 0 900 400" fill="none" className="w-full">
            <defs>
              <filter id="smokeBlur">
                <feGaussianBlur stdDeviation="16" />
              </filter>
              <filter id="smokeBlurHeavy">
                <feGaussianBlur stdDeviation="25" />
              </filter>
              <filter id="smokeTurb">
                <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="6" seed="2" result="st">
                  <animate attributeName="seed" values="1;3;5;2;4;1" dur="3s" repeatCount="indefinite" />
                </feTurbulence>
                <feDisplacementMap in="SourceGraphic" in2="st" scale="35" xChannelSelector="R" yChannelSelector="G" />
              </filter>
              <filter id="smokeTurb2">
                <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="4" seed="5" result="st2">
                  <animate attributeName="seed" values="3;7;1;5;3" dur="2.5s" repeatCount="indefinite" />
                </feTurbulence>
                <feDisplacementMap in="SourceGraphic" in2="st2" scale="20" xChannelSelector="R" yChannelSelector="G" />
              </filter>
              <radialGradient id="smokeG1" cx="50%" cy="40%" r="55%">
                <stop offset="0%" stopColor="rgba(220,220,230,0.45)" />
                <stop offset="40%" stopColor="rgba(200,200,210,0.25)" />
                <stop offset="100%" stopColor="transparent" />
              </radialGradient>
              <radialGradient id="smokeG2" cx="50%" cy="50%" r="55%">
                <stop offset="0%" stopColor="rgba(200,200,210,0.35)" />
                <stop offset="50%" stopColor="rgba(180,180,190,0.15)" />
                <stop offset="100%" stopColor="transparent" />
              </radialGradient>
              <radialGradient id="smokeG3" cx="50%" cy="45%" r="50%">
                <stop offset="0%" stopColor="rgba(190,190,200,0.3)" />
                <stop offset="100%" stopColor="transparent" />
              </radialGradient>
              <radialGradient id="smokeGWarm" cx="50%" cy="30%" r="50%">
                <stop offset="0%" stopColor="rgba(255,160,80,0.2)" />
                <stop offset="35%" stopColor="rgba(255,120,50,0.1)" />
                <stop offset="70%" stopColor="rgba(200,200,210,0.08)" />
                <stop offset="100%" stopColor="transparent" />
              </radialGradient>
              <radialGradient id="smokeGHot" cx="50%" cy="25%" r="45%">
                <stop offset="0%" stopColor="rgba(255,200,120,0.15)" />
                <stop offset="50%" stopColor="rgba(255,140,60,0.06)" />
                <stop offset="100%" stopColor="transparent" />
              </radialGradient>
            </defs>

            {/* Massive background haze */}
            <ellipse cx="450" cy="180" rx="420" ry="180" fill="url(#smokeG1)" filter="url(#smokeBlurHeavy)" opacity="0.7">
              <animate attributeName="rx" values="400;440;410;430;400" dur="3s" repeatCount="indefinite" />
              <animate attributeName="ry" values="170;195;175;190;170" dur="3.5s" repeatCount="indefinite" />
            </ellipse>

            {/* Base massive cloud */}
            <ellipse cx="450" cy="160" rx="350" ry="140" fill="url(#smokeG1)" filter="url(#smokeTurb)">
              <animate attributeName="rx" values="330;370;340;360;330" dur="2.8s" repeatCount="indefinite" />
              <animate attributeName="ry" values="130;155;135;150;130" dur="3.2s" repeatCount="indefinite" />
            </ellipse>

            {/* Dense inner cloud */}
            <ellipse cx="450" cy="140" rx="220" ry="100" fill="url(#smokeG3)" filter="url(#smokeTurb2)">
              <animate attributeName="rx" values="200;240;210;235;200" dur="2.2s" repeatCount="indefinite" />
              <animate attributeName="ry" values="90;115;95;110;90" dur="2.6s" repeatCount="indefinite" />
            </ellipse>

            {/* Left rolling cloud */}
            <ellipse cx="220" cy="185" rx="200" ry="100" fill="url(#smokeG2)" filter="url(#smokeTurb)">
              <animate attributeName="cx" values="220;150;90;40" dur="3.5s" repeatCount="indefinite" />
              <animate attributeName="rx" values="180;220;250;280" dur="3.5s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="1;0.85;0.6;0.3" dur="3.5s" repeatCount="indefinite" />
            </ellipse>

            {/* Right rolling cloud */}
            <ellipse cx="680" cy="180" rx="190" ry="95" fill="url(#smokeG2)" filter="url(#smokeTurb)">
              <animate attributeName="cx" values="680;740;790;830" dur="3.5s" repeatCount="indefinite" />
              <animate attributeName="rx" values="170;210;240;270" dur="3.5s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="1;0.85;0.6;0.3" dur="3.5s" repeatCount="indefinite" />
            </ellipse>

            {/* Central warm-lit smoke (illuminated by flame) */}
            <ellipse cx="450" cy="120" rx="160" ry="80" fill="url(#smokeGWarm)" filter="url(#smokeBlur)">
              <animate attributeName="ry" values="70;95;75;90;70" dur="1.8s" repeatCount="indefinite" />
              <animate attributeName="rx" values="150;175;155;170;150" dur="2s" repeatCount="indefinite" />
            </ellipse>

            {/* Hot core glow near exhaust */}
            <ellipse cx="450" cy="100" rx="100" ry="55" fill="url(#smokeGHot)" filter="url(#smokeBlur)">
              <animate attributeName="ry" values="50;65;52;60;50" dur="1.2s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.9;1;0.85;1;0.9" dur="0.8s" repeatCount="indefinite" />
            </ellipse>

            {/* Rising smoke wisps — left */}
            <ellipse cx="320" cy="100" rx="80" ry="55" fill="rgba(200,200,210,0.12)" filter="url(#smokeTurb)">
              <animate attributeName="cy" values="100;60;20;-20" dur="4s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.9;0.6;0.3;0" dur="4s" repeatCount="indefinite" />
              <animate attributeName="rx" values="80;110;140;170" dur="4s" repeatCount="indefinite" />
            </ellipse>

            {/* Rising smoke wisps — right */}
            <ellipse cx="580" cy="95" rx="75" ry="50" fill="rgba(200,200,210,0.1)" filter="url(#smokeTurb)">
              <animate attributeName="cy" values="95;55;15;-25" dur="4.5s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.85;0.5;0.2;0" dur="4.5s" repeatCount="indefinite" />
              <animate attributeName="rx" values="75;105;135;165" dur="4.5s" repeatCount="indefinite" />
            </ellipse>

            {/* Rising smoke wisps — center */}
            <ellipse cx="450" cy="80" rx="65" ry="40" fill="rgba(210,210,220,0.08)" filter="url(#smokeTurb2)">
              <animate attributeName="cy" values="80;40;0;-30" dur="5s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.7;0.4;0.15;0" dur="5s" repeatCount="indefinite" />
              <animate attributeName="rx" values="65;90;115;140" dur="5s" repeatCount="indefinite" />
            </ellipse>

            {/* Ground-hugging thick layer */}
            <ellipse cx="450" cy="250" rx="400" ry="80" fill="url(#smokeG2)" filter="url(#smokeBlurHeavy)" opacity="0.6">
              <animate attributeName="rx" values="380;420;390;410;380" dur="4s" repeatCount="indefinite" />
              <animate attributeName="ry" values="70;90;75;85;70" dur="3s" repeatCount="indefinite" />
            </ellipse>
          </svg>
        </div>

        {/* ── Ground fire reflection ── */}
        <div
          className="absolute -bottom-2 left-1/2 -translate-x-1/2 pointer-events-none z-0"
          style={{ width: "200%", opacity: "var(--ground-fire-opacity, 0)" }}
          ref={(el) => {
            if (el) {
              // This will be animated by GSAP along with the flame
              el.style.setProperty("--ground-fire-opacity", "0");
            }
          }}
        >
          <div
            className="w-full h-12 rounded-full mx-auto"
            style={{
              background: "radial-gradient(ellipse 80% 100% at 50% 0%, rgba(255,120,30,0.2) 0%, rgba(255,80,0,0.05) 50%, transparent 80%)",
              filter: "blur(8px)",
            }}
          />
        </div>
      </div>

      {/* ── Section label — top center ── */}
      <div className="absolute top-8 left-1/2 -translate-x-1/2 z-30">
        <span className="text-[9px] tracking-[0.35em] uppercase text-white/15">
          Launch Sequence
        </span>
      </div>

      {/* ── Mobile hint ── */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 lg:hidden">
        <span className="text-[9px] tracking-[0.2em] uppercase text-white/15">
          Scroll to launch
        </span>
      </div>
    </section>
  );
}
