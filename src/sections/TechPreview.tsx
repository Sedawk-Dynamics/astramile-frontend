"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";

const techItems = [
  {
    title: "Reusable Rockets",
    desc: "Propulsive landing technology enables 10+ reflights per booster, reducing launch cost by 90%.",
    image:
      "/images/earth-space.jpg",
  },
  {
    title: "3D Printed Engines",
    desc: "Additive manufacturing with Inconel superalloy. Fewer parts, faster iteration, complex cooling channels.",
    image:
      "/images/space-station.jpg",
  },
  {
    title: "AI Navigation",
    desc: "Autonomous flight systems with real-time trajectory optimization and hazard avoidance in under 10ms.",
    image:
      "/images/earth-network.jpg",
  },
];

export default function TechPreview() {
  return (
    <section className="relative py-16 sm:py-32 px-4 sm:px-6">
      <div className="aurora-bg" />

      <div className="max-w-6xl mx-auto relative">
        <SectionHeading
          label="Innovation"
          title="Technology That Defies Limits"
          description="Cutting-edge engineering that makes the impossible routine."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5">
          {techItems.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.8,
                delay: i * 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -4 }}
              className="glass gradient-border rounded-2xl overflow-hidden group"
            >
              {/* Image */}
              <div className="relative h-44 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#06060f] via-[#06060f]/20 to-transparent" />
              </div>

              <div className="p-5">
                <h3 className="text-lg font-semibold text-white/85 mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-white/30 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-14">
          <Button href="/technology" variant="outline">
            Explore Technology
          </Button>
        </div>
      </div>
    </section>
  );
}
