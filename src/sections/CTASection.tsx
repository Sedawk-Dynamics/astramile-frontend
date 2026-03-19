"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Button from "@/components/ui/Button";

export default function CTASection() {
  return (
    <section className="relative py-20 sm:py-40 px-4 sm:px-6 overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="/images/earth-space.jpg"
          alt="Earth from space"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[#06060f]/80" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#06060f] via-transparent to-[#06060f]" />
      </div>

      {/* Lens flare glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[400px] h-[400px] rounded-full bg-[radial-gradient(circle,_rgba(125,180,224,0.06)_0%,_transparent_60%)] pointer-events-none" />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="text-[10px] tracking-[0.3em] uppercase text-white/25 mb-8 block">
            Ready to Launch?
          </span>

          <h2 className="text-3xl sm:text-5xl md:text-7xl text-display mb-6 sm:mb-8 leading-tight">
            Your Payload.
            <br />
            <span className="gradient-text">Our Orbit.</span>
          </h2>

          <p className="text-base text-white/30 max-w-md mx-auto mb-12 leading-relaxed">
            Whether you&apos;re deploying a constellation or sending cargo beyond
            Earth, we&apos;ll engineer the mission.
          </p>

          <div className="flex flex-wrap gap-4 justify-center">
            <Button href="/contact" variant="primary" size="lg">
              Get to Orbit
            </Button>
            <Button href="/vehicles" variant="outline" size="lg">
              Compare Vehicles
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
