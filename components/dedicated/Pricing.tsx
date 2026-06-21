"use client";

import { useTranslations } from "next-intl";
import { FadeIn } from "@/components/ui/FadeIn";
import { DynamicDedicatedPricing } from "@/components/pricing/DynamicDedicatedPricing";

export const Pricing = () => {
    const t = useTranslations("DedicatedPricing");

    return (
        <>
            {/* Section Header */}
            <section id="pricing" className="relative w-full bg-[#13191d] pt-20 lg:pt-32">
                <div className="w-[90%] lg:w-[85%] mx-auto container-ultrawide relative z-10">
                    <FadeIn direction="up" duration={600} className="text-center mb-12 lg:mb-16 space-y-4 relative z-20">
                        <h2 className="font-bold leading-tight text-3xl md:text-4xl lg:text-5xl text-white">
                            {t("title")}
                        </h2>
                        <FadeIn direction="up" delay={200} duration={600}>
                            <p className="text-gray-400 text-sm lg:text-base xl:text-lg max-w-2xl mx-auto">
                                {t("subtitle")}
                            </p>
                        </FadeIn>
                    </FadeIn>
                </div>
            </section>

            {/* Dynamic Pricing Grid - 100% from WHMCS */}
            <DynamicDedicatedPricing
                currency="EUR"
                popularPlanIndex={-1}
                enableDynamicPricing={true}
            />

            {/* Bottom CTA Box */}
            <section className="relative w-full bg-[#13191d] pb-20 lg:pb-32">
                <div className="w-[90%] lg:w-[85%] mx-auto container-ultrawide relative z-10">
                    <FadeIn
                        direction="up"
                        delay={400}
                        duration={800}
                        className="mt-16 w-full bg-[#090a19] border border-white/5 rounded-[20px] p-6 lg:p-10 flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-12 relative overflow-hidden group"
                    >
                        <div className="relative z-10 text-center lg:text-left flex-1 min-w-0 w-full">
                            <h3 className="text-white text-2xl md:text-3xl font-bold mb-3 lg:mb-2 tracking-tight">
                                {t("bottom_cta.title")}
                            </h3>
                            <p className="text-gray-400 text-sm md:text-base leading-relaxed">
                                {t("bottom_cta.subtitle")}
                            </p>
                        </div>
                        <a 
                            href="/contact"
                            className="relative z-10 inline-flex items-center justify-center w-full lg:w-[200px] py-3 text-sm font-semibold text-[#1a1a1a] bg-gradient-to-r from-[#89d957] to-[#c9e265] rounded-2xl overflow-hidden transition-all duration-200 hover:brightness-110 shadow-[0_0_20px_rgba(137,217,87,0.3)] flex-shrink-0 hover:scale-105 active:scale-95"
                        >
                            <span className="relative z-10">{t("bottom_cta.button")}</span>
                        </a>

                        {/* Subtle glow/gradient background effect */}
                        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-[#BFF747]/5 to-transparent pointer-events-none opacity-50" />
                    </FadeIn>
                </div>
            </section>
        </>
    );
};
