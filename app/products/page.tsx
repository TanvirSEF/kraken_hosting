import { Hero } from "@/components/products/Hero";
import { ProductList } from "@/components/products/ProductList";
import { VisionSection } from "@/components/products/VisionSection";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

export async function generateMetadata(): Promise<Metadata> {
    const t = await getTranslations("ProductsMetadata");
    return {
        title: t("title"),
        description: t("description"),
    };
}

export default function ProductsPage() {
    return (
        <main className="w-full bg-[#13191d] min-h-[100dvh] overflow-x-hidden">
            <div className="relative w-full z-10 isolate transform-gpu">
                <Hero />
            </div>
            <div className="relative w-full z-20 isolate transform-gpu">
                <ProductList />
            </div>
            <div className="relative w-full z-30 isolate transform-gpu [transform:translate3d(0,0,0)] [backface-visibility:hidden] pt-px clear-both">
                <VisionSection />
            </div>
        </main>
    );
}
