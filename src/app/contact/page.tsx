"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import GlassCard from "@/components/ui/GlassCard";
import StarField from "@/components/ui/StarField";

const inquiryTypes = [
  "Launch Services",
  "Rideshare",
  "Government / Defense",
  "Media / Press",
  "Partnership",
  "General Inquiry",
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputClass =
    "w-full bg-white/[0.03] border border-white/[0.06] rounded-lg px-4 py-3 text-sm text-white/80 placeholder-white/15 focus:border-[var(--accent)]/30 focus:bg-white/[0.04] focus:outline-none transition-all duration-300";

  return (
    <>
      <StarField count={60} />

      {/* Hero */}
      <section className="relative pt-28 sm:pt-40 pb-16 sm:pb-24 px-4 sm:px-6 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/earth-space.jpg"
            alt="Earth from orbit"
            fill
            className="object-cover"
            sizes="100vw"
            priority
          />
          <div className="absolute inset-0 bg-[#06060f]/85" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#06060f]/50 to-[#06060f]" />
        </div>

        <div className="max-w-5xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="text-[10px] tracking-[0.3em] uppercase text-white/25 mb-6 block">
              Contact
            </span>
            <h1 className="text-3xl sm:text-5xl md:text-7xl lg:text-8xl text-display mb-6">
              Get to <span className="gradient-text">Orbit</span>
            </h1>
            <p className="text-base text-white/35 max-w-xl leading-relaxed">
              Tell us about your payload and mission requirements. Our team will
              design a solution.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Form + Info */}
      <section className="px-4 sm:px-6 pb-20 sm:pb-32">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-6 sm:gap-8">
          {/* Form */}
          <div className="lg:col-span-3">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass rounded-2xl p-12 text-center"
              >
                <div className="w-14 h-14 mx-auto mb-6 rounded-full bg-[var(--accent-success)]/10 flex items-center justify-center">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M5 12l5 5L19 7" stroke="var(--accent-success)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h3 className="text-2xl text-display text-white/85 mb-3">
                  Transmission Received
                </h3>
                <p className="text-sm text-white/35">
                  Our mission planning team will contact you within 48 hours.
                </p>
              </motion.div>
            ) : (
              <motion.form
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                onSubmit={handleSubmit}
                className="glass rounded-2xl p-8 space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[9px] tracking-[0.2em] uppercase text-white/25 block mb-2">
                      Name
                    </label>
                    <input type="text" required className={inputClass} placeholder="Your name" />
                  </div>
                  <div>
                    <label className="text-[9px] tracking-[0.2em] uppercase text-white/25 block mb-2">
                      Email
                    </label>
                    <input type="email" required className={inputClass} placeholder="you@company.com" />
                  </div>
                </div>

                <div>
                  <label className="text-[9px] tracking-[0.2em] uppercase text-white/25 block mb-2">
                    Organization
                  </label>
                  <input type="text" className={inputClass} placeholder="Company or institution" />
                </div>

                <div>
                  <label className="text-[9px] tracking-[0.2em] uppercase text-white/25 block mb-2">
                    Inquiry Type
                  </label>
                  <select required className={`${inputClass} appearance-none`}>
                    <option value="" className="bg-[#0a0a1a]">Select type...</option>
                    {inquiryTypes.map((t) => (
                      <option key={t} value={t} className="bg-[#0a0a1a]">{t}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-[9px] tracking-[0.2em] uppercase text-white/25 block mb-2">
                    Mission Details
                  </label>
                  <textarea
                    rows={5}
                    required
                    className={`${inputClass} resize-none`}
                    placeholder="Payload, target orbit, timeline, special requirements..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-lg bg-white text-[#06060f] font-medium tracking-[0.08em] uppercase text-[11px] hover:bg-white/90 hover:shadow-[0_0_40px_rgba(255,255,255,0.08)] transition-all duration-500"
                >
                  Send Transmission
                </button>
              </motion.form>
            )}
          </div>

          {/* Info cards */}
          <div className="lg:col-span-2 space-y-4">
            <GlassCard hover={false}>
              <h3 className="text-[10px] tracking-[0.2em] uppercase text-white/30 mb-4">
                Headquarters
              </h3>
              <p className="text-sm text-white/35 leading-relaxed">
                AstraMile Space Technologies
                <br />
                1200 Rocket Way
                <br />
                Houston, TX 77058
              </p>
            </GlassCard>

            <GlassCard hover={false}>
              <h3 className="text-[10px] tracking-[0.2em] uppercase text-white/30 mb-4">
                Launch Sites
              </h3>
              <div className="space-y-2 text-sm text-white/30">
                <p><span className="text-white/50">Primary:</span> Cape Canaveral SLC-40</p>
                <p><span className="text-white/50">Secondary:</span> Vandenberg SLC-4E</p>
                <p><span className="text-white/50">Drone Ship:</span> &quot;Beyond Horizons&quot;</p>
              </div>
            </GlassCard>

            <GlassCard hover={false}>
              <h3 className="text-[10px] tracking-[0.2em] uppercase text-white/30 mb-4">
                Get in Touch
              </h3>
              <div className="space-y-2 text-sm text-white/30">
                <p>Launch: <span className="text-[var(--accent)]">launches@astramile.com</span></p>
                <p>Press: <span className="text-[var(--accent)]">press@astramile.com</span></p>
                <p>Careers: <span className="text-[var(--accent)]">careers@astramile.com</span></p>
              </div>
            </GlassCard>
          </div>
        </div>
      </section>
    </>
  );
}
