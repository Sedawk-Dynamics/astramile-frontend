"use client";

import dynamic from "next/dynamic";
import Hero from "@/sections/Hero";
import Stats from "@/sections/Stats";
import StarField from "@/components/ui/StarField";

const RocketAssembly = dynamic(() => import("@/sections/RocketAssembly"), {
  ssr: false,
});
const VehiclesPreview = dynamic(() => import("@/sections/VehiclesPreview"), {
  ssr: false,
});
const MissionsPreview = dynamic(() => import("@/sections/MissionsPreview"), {
  ssr: false,
});
const TechPreview = dynamic(() => import("@/sections/TechPreview"), {
  ssr: false,
});
const CTASection = dynamic(() => import("@/sections/CTASection"), {
  ssr: false,
});

export default function Home() {
  return (
    <>
      <StarField count={120} />
      <Hero />
      <RocketAssembly />
      <Stats />
      <VehiclesPreview />
      <MissionsPreview />
      <TechPreview />
      <CTASection />
    </>
  );
}
