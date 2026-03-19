"use client";

import { motion } from "framer-motion";
import GlassCard from "@/components/ui/GlassCard";
import StarField from "@/components/ui/StarField";

const sections = [
  {
    title: "Information We Collect",
    content:
      "We collect information you provide directly, including your name, email address, organization, and mission requirements when you submit inquiries through our website. We also automatically collect technical data such as IP addresses, browser type, device identifiers, and usage patterns through server logs and analytics tools. For launch service customers, we may collect additional business information necessary for mission planning and regulatory compliance.",
  },
  {
    title: "Use of Data",
    content:
      "We use your information to respond to inquiries, process launch service requests, improve our website and services, communicate mission updates, and comply with legal and regulatory obligations. We may also use aggregated, anonymized data for internal analytics to enhance our operations. We do not sell your personal information to third parties under any circumstances.",
  },
  {
    title: "Data Security",
    content:
      "AstraMile employs industry-standard security measures to protect your data, including TLS encryption in transit, AES-256 encryption at rest, and strict access controls. Our infrastructure undergoes regular security audits and penetration testing. While no system is completely immune to risk, we are committed to safeguarding your information with the same rigor we apply to mission-critical systems.",
  },
  {
    title: "Third-Party Services",
    content:
      "We may share limited data with trusted third-party service providers who assist us in operating our website, conducting business, or servicing you. These providers are contractually bound to use your data only for the purposes we specify and to maintain appropriate security measures. We may also disclose information when required by law, regulation, or government request.",
  },
  {
    title: "Cookies & Tracking",
    content:
      "Our website uses essential cookies to ensure proper functionality and optional analytics cookies to understand how visitors interact with our site. You can manage cookie preferences through your browser settings. Disabling cookies may limit certain features of our website. We do not use cookies for targeted advertising.",
  },
  {
    title: "Your Rights",
    content:
      "Depending on your jurisdiction, you may have the right to access, correct, delete, or port your personal data. You may also opt out of non-essential communications at any time. To exercise any of these rights, contact us at privacy@astramile.com. We will respond to verified requests within 30 days.",
  },
  {
    title: "Data Retention",
    content:
      "We retain personal data only as long as necessary to fulfill the purposes outlined in this policy, comply with legal obligations, resolve disputes, and enforce agreements. Launch service records may be retained for extended periods as required by aerospace regulatory bodies. When data is no longer needed, it is securely deleted or anonymized.",
  },
  {
    title: "Changes to This Policy",
    content:
      "We may update this Privacy Policy from time to time to reflect changes in our practices, technology, or legal requirements. Material changes will be communicated via our website with an updated effective date. Continued use of our services after changes constitutes acceptance of the revised policy.",
  },
  {
    title: "Contact Us",
    content:
      "If you have questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact our privacy team at privacy@astramile.com or write to: AstraMile Space Technologies, 1200 Rocket Way, Houston, TX 77058, Attn: Privacy Office.",
  },
];

export default function PrivacyPage() {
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
              Privacy <span className="gradient-text-cool">Policy</span>
            </h1>
            <p className="text-base text-white/35 max-w-xl leading-relaxed">
              Effective March 2026. AstraMile Space Technologies is committed to
              protecting your privacy and handling your data with transparency
              and care.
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
