import { Hero } from "@/components/dedicated/Hero";
import { Features } from "@/components/dedicated/Features";
import { Pricing } from "@/components/dedicated/Pricing";
import { OSDeployment } from "@/components/dedicated/OSDeployment";
import { DetailedFeatures } from "@/components/dedicated/DetailedFeatures";
import { VisionSection } from "@/components/dedicated/VisionSection";
import { DedicatedFAQ } from "@/components/dedicated/FAQ";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

export async function generateMetadata(): Promise<Metadata> {
    const t = await getTranslations("DedicatedMetadata");
    return {
        title: t("title"),
        description: t("description"),
    };
}

export default function DedicatedPage() {
    return (
        <main className="w-full bg-[#13191d] min-h-[100dvh] overflow-x-hidden">
            <div className="relative w-full z-10 isolate transform-gpu">
                <Hero />
            </div>
            <div className="relative w-full z-20 isolate transform-gpu">
                <Pricing />
            </div>
            <div className="relative w-full z-30 isolate transform-gpu">
                <Features />
            </div>
            <div className="relative w-full z-20 isolate transform-gpu">
                <OSDeployment />
            </div>
            <div className="relative w-full z-20 isolate transform-gpu">
                <DetailedFeatures />
            </div>
            <div className="relative w-full z-30 isolate transform-gpu [transform:translate3d(0,0,0)] [backface-visibility:hidden] pt-px clear-both">
                <VisionSection />
            </div>
            <div className="relative w-full z-10 isolate transform-gpu">
                <DedicatedFAQ />
            </div>
        </main>
    );
}
