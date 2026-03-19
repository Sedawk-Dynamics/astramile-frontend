"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

const stats = [
  { value: 47, suffix: "+", label: "Successful Launches" },
  { value: 120, suffix: "+", label: "Satellites Deployed" },
  { value: 99.2, suffix: "%", label: "Mission Success Rate" },
  { value: 12, suffix: "", label: "Booster Recoveries" },
];

function Counter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const isDecimal = target % 1 !== 0;
    const duration = 2500;
    const stepTime = 16;
    const steps = duration / stepTime;
    const increment = target / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(isDecimal ? parseFloat(start.toFixed(1)) : Math.floor(start));
      }
    }, stepTime);
    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <section className="relative py-16 sm:py-28 px-4 sm:px-6">
      {/* Top divider */}
      <div className="section-divider max-w-xs mx-auto mb-16 sm:mb-28" />

      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-12 md:gap-8">
          {stats.map((stat, i) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl sm:text-5xl md:text-6xl text-display gradient-text-cool mb-2 sm:mb-3">
                <Counter target={stat.value} suffix={stat.suffix} />
              </div>
              <p className="text-[9px] sm:text-[11px] tracking-[0.15em] uppercase text-white/25">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom divider */}
      <div className="section-divider max-w-xs mx-auto mt-16 sm:mt-28" />
    </section>
  );
}
