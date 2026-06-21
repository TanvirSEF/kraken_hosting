"use client";

import { useTranslations } from "next-intl";
import { DynamicHostingPlanGrid } from "@/components/pricing/DynamicHostingPlanGrid";
import { FadeIn } from "@/components/ui/FadeIn";
import { PRODUCT_GROUP_IDS } from "@/lib/whmcs-types";

interface PricingProps {
    /** Show Monthly/Yearly billing toggle. Default true on /shared-hosting, false on /domain */
    showBillingToggle?: boolean;
    /** Show title and subtitle header. Default true on /shared-hosting, false on /domain */
    showHeader?: boolean;
}

export const Pricing = ({ showBillingToggle = true, showHeader = true }: PricingProps) => {
    const t = useTranslations("Pricing");

    const uiText = {
        first_year: t("first_year"),
        billing_cycle: t("billing_cycle"),
        managed_text: t("managed_text"),
        cta_button: t("cta_button"),
    };

    return (
        <section id="pricing" className="bg-[#13191d]">
            {showHeader && (
                <div className="w-[90%] lg:w-[85%] mx-auto container-ultrawide text-center pt-24 pb-8">
                    <FadeIn>
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
                            {t("title")}
                        </h2>
                        <p className="text-gray-400 max-w-2xl mx-auto">
                            {t("subtitle")}
                        </p>
                    </FadeIn>
                </div>
            )}

            {/* Dynamic pricing grid with WHMCS integration - 100% from WHMCS */}
            <div className={showHeader ? "-mt-16 lg:-mt-24" : "pt-8"}>
                <DynamicHostingPlanGrid
                    gid={PRODUCT_GROUP_IDS.SHARED_HOSTING}
                    currency="EUR"
                    uiText={uiText}
                    popularPlanIndex={-1}
                    enableDynamicPricing={true}
                    showBillingToggle={showBillingToggle}
                />
            </div>
        </section>
    );
};
