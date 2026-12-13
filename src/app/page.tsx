import React from "react";
import { HeroSection } from "@/components/home/HeroSection";
import { ClinicalManifesto } from "@/components/home/ClinicalManifesto";
import { CinematicSpotlight } from "@/components/home/CinematicSpotlight";
import { DepartmentShowcase } from "@/components/home/DepartmentShowcase";
import { FeaturedEquipment } from "@/components/home/FeaturedEquipment";
import { EcosystemSection } from "@/components/home/EcosystemSection";
import { TrustCtaSection } from "@/components/home/TrustCtaSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ClinicalManifesto />
      <CinematicSpotlight />
      <DepartmentShowcase />
      <FeaturedEquipment />
      <EcosystemSection />
      <TrustCtaSection />
    </>
  );
}
