import type { Metadata } from "next";
import { HeroSection } from "@/components/sections/hero-section";
import { BrowseByPhaseSection } from "@/components/sections/browse-by-phase-section";
import { ProductsSection } from "@/components/sections/products-section";
import { WhyChooseUs } from "@/components/sections/why-choose-us";
import { ConnectSection } from "@/components/sections/connect-section";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "الرئيسية",
  openGraph: {
    title: siteConfig.name,
    description: siteConfig.description,
  },
};

export default function HomePage() {
  return (
    <main className="flex-1">
      <HeroSection />
      <BrowseByPhaseSection />
      <ProductsSection />
      <WhyChooseUs />
      <ConnectSection />
    </main>
  );
}
