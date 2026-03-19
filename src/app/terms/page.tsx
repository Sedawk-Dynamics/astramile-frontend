"use client";

import { motion } from "framer-motion";
import GlassCard from "@/components/ui/GlassCard";
import StarField from "@/components/ui/StarField";

const sections = [
  {
    title: "Acceptance of Terms",
    content:
      "By accessing or using the AstraMile Space Technologies website and services, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using or accessing this site. These terms apply to all visitors, users, and others who access or use our services.",
  },
  {
    title: "Services Description",
    content:
      "AstraMile provides orbital and suborbital launch services, rideshare mission coordination, payload integration, and related aerospace engineering services. Information presented on this website, including launch schedules, vehicle specifications, and pricing, is for general informational purposes and may be subject to change without notice. Formal service agreements are governed by separate launch service contracts.",
  },
  {
    title: "User Obligations",
    content:
      "You agree to use our website and services only for lawful purposes and in accordance with these terms. You shall not use our services in any way that violates applicable local, national, or international law or regulation. You are responsible for maintaining the confidentiality of any account credentials and for all activities that occur under your account. You agree to notify us immediately of any unauthorized use.",
  },
  {
    title: "Intellectual Property",
    content:
      "All content on this website, including text, graphics, logos, images, vehicle designs, mission data, software, and proprietary technology, is the property of AstraMile Space Technologies or its licensors and is protected by international copyright, trademark, and patent laws. No content may be reproduced, distributed, or transmitted without prior written permission. The AstraMile name, logo, and all related marks are trademarks of AstraMile Space Technologies.",
  },
  {
    title: "Limitation of Liability",
    content:
      "To the fullest extent permitted by law, AstraMile Space Technologies shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of or inability to use our website or services. This includes, without limitation, damages for loss of profits, data, or other intangible losses. Our total liability for any claim arising from these terms shall not exceed the amount you paid to us in the twelve months preceding the claim.",
  },
  {
    title: "Governing Law",
    content:
      "These Terms of Service shall be governed by and construed in accordance with the laws of the State of Texas, United States, without regard to its conflict of law provisions. Any disputes arising under or in connection with these terms shall be subject to the exclusive jurisdiction of the federal and state courts located in Harris County, Texas. You consent to the personal jurisdiction of such courts.",
  },
  {
    title: "Modifications to Terms",
    content:
      "AstraMile reserves the right to revise these Terms of Service at any time without prior notice. By continuing to access or use our website after revisions become effective, you agree to be bound by the updated terms. Material changes will be indicated by updating the effective date at the top of this page. We encourage you to review these terms periodically.",
  },
  {
    title: "Contact",
    content:
      "If you have any questions about these Terms of Service, please contact us at legal@astramile.com or write to: AstraMile Space Technologies, 1200 Rocket Way, Houston, TX 77058, Attn: Legal Department.",
  },
];

export default function TermsPage() {
  return (
    <>
      <StarField count={60} />

      {/* Hero */}
      <section className="relative pt-28 sm:pt-40 pb-16 sm:pb-24 px-4 sm:px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#06060f]/60 via-transparent to-[#06060f]" />

        <div className="max-w-5xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="text-[10px] tracking-[0.3em] uppercase text-white/25 mb-6 block">
              Legal
            </span>
            <h1 className="text-3xl sm:text-5xl md:text-7xl lg:text-8xl text-display mb-6 sm:mb-8">
              Terms of <span className="gradient-text-cool">Service</span>
            </h1>
            <p className="text-base text-white/35 max-w-xl leading-relaxed">
              Effective March 2026. Please read these terms carefully before
              using AstraMile Space Technologies services and website.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Sections */}
      <section className="py-12 sm:py-24 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto space-y-4">
          {sections.map((s, i) => (
            <GlassCard key={s.title} delay={i * 0.05} hover={false}>
              <h2 className="text-lg font-semibold text-white/80 mb-3">
                {s.title}
              </h2>
              <p className="text-sm text-white/30 leading-relaxed">
                {s.content}
              </p>
            </GlassCard>
          ))}
        </div>
      </section>
    </>
  );
}
