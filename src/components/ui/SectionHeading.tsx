"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface SectionHeadingProps {
  label?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export default function SectionHeading({
  label,
  title,
  description,
  align = "center",
}: SectionHeadingProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 82%",
          toggleActions: "play none none none",
        },
      });

      if (labelRef.current) {
        tl.fromTo(
          labelRef.current,
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }
        );
      }

      if (titleRef.current) {
        tl.fromTo(
          titleRef.current,
          { opacity: 0, y: 40, clipPath: "inset(30% 0 0 0)" },
          {
            opacity: 1,
            y: 0,
            clipPath: "inset(0% 0 0 0)",
            duration: 0.9,
            ease: "power4.out",
            onComplete() {
              gsap.set(titleRef.current, { clipPath: "none" });
            },
          },
          "-=0.3"
        );
      }

      if (descRef.current) {
        tl.fromTo(
          descRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" },
          "-=0.4"
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className={`mb-10 sm:mb-20 ${align === "center" ? "text-center" : "text-left"}`}
    >
      {label && (
        <div ref={labelRef} className="flex items-center gap-3 mb-5 justify-center opacity-0">
          <span className="w-8 h-[1px] bg-[var(--accent)]/40" />
          <span className="text-[10px] tracking-[0.3em] uppercase text-[var(--accent)] text-editorial">
            {label}
          </span>
          <span className="w-8 h-[1px] bg-[var(--accent)]/40" />
        </div>
      )}
      <h2
        ref={titleRef}
        className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-display opacity-0"
      >
        {title}
      </h2>
      {description && (
        <p
          ref={descRef}
          className="mt-4 sm:mt-5 text-sm sm:text-base text-white/40 max-w-xl mx-auto leading-relaxed opacity-0"
        >
          {description}
        </p>
      )}
    </div>
  );
}
