import { Hero } from "@/components/ssl/Hero";
import { Benefits } from "@/components/ssl/Benefits";
import { Installation } from "@/components/ssl/Installation";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

export async function generateMetadata(): Promise<Metadata> {
    const t = await getTranslations("SslMetadata");
    return {
        title: t("title"),
        description: t("description"),
    };
}

export default function SslPage() {
    return (
        <main className="w-full bg-[#13191d] min-h-[100dvh] overflow-x-hidden">
            <div className="relative w-full z-10 isolate transform-gpu">
                <Hero />
            </div>
            <div className="relative w-full z-30 isolate transform-gpu [transform:translate3d(0,0,0)] [backface-visibility:hidden] pt-px clear-both">
                <Benefits />
            </div>
            <div className="relative w-full z-20 isolate transform-gpu">
                <Installation />
            </div>
        </main>
    );
}
