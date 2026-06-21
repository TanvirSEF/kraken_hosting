import { Hero } from "@/components/vpn/Hero";
import { WhatIsVpn } from "@/components/vpn/WhatIsVpn";
import { WhoIsVpnFor } from "@/components/vpn/WhoIsVpnFor";
import { WhyKrakenVpn } from "@/components/vpn/WhyKrakenVpn";
import { VpnPricing } from "@/components/vpn/VpnPricing";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("VPNMetadata");
  return {
    title: t("title"),
    description: t("description"),
  };
}

export default function VPNPage() {
  return (
    <main className="w-full bg-[#13191d] min-h-[100dvh] overflow-x-hidden">
      <div className="relative w-full z-10 isolate transform-gpu">
        <Hero />
      </div>
      <div className="relative w-full z-20 isolate transform-gpu">
        <WhatIsVpn />
      </div>
      <div className="relative w-full z-20 isolate transform-gpu">
        <WhoIsVpnFor />
      </div>
      <div className="relative w-full z-30 isolate transform-gpu [transform:translate3d(0,0,0)] [backface-visibility:hidden] pt-px clear-both">
        <WhyKrakenVpn />
      </div>
      <div className="relative w-full z-20 isolate transform-gpu">
        <VpnPricing />
      </div>
    </main>
  );
}
