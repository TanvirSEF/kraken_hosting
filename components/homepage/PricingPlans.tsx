/**
 * PricingPlans Component (Homepage)
 * Displays pricing plans with WHMCS integration
 * 
 * CURRENCY FIX: All cart URLs now include the currency parameter to ensure
 * the checkout currency matches the displayed price currency.
 */

"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { FadeIn } from "@/components/ui/FadeIn";
import { usePricing } from "@/hooks/usePricing";
import { PRODUCT_GROUP_IDS } from "@/lib/whmcs-types";
import type { PricingPlan } from "@/lib/whmcs-types";
import { PricingSkeleton } from "@/components/pricing/PricingSkeleton";
import { getCheckoutUrl, DEFAULT_CURRENCY } from "@/lib/currency-utils";

type BillingCycleMode = "yearly" | "monthly";

interface Plan {
    id: string;
    name: string;
    description: string;
    price: string;
    period?: string;
    originalPrice: string;
    features: string[];
    isPopular?: boolean;
    highlightBorder?: boolean;
    firstYearText?: string;
    /** From WHMCS when available */
    productUrl?: string;
}

export interface PricingPlansProps {
    title?: string;
    subtitle?: string;
    plans?: {
        name: string;
        description: string;
        price: string;
        period: string;
        originalPrice: string;
        features: string[];
        first_year?: string;
    }[];
}

// Helper function to get numeric price from string
const parsePrice = (priceString: string | undefined): number => {
    if (!priceString) return Infinity;
    const numeric = parseFloat(priceString.replace(/[^0-9.]/g, ""));
    return isNaN(numeric) ? Infinity : numeric;
};

// Sort plans by monthly price (lowest first)
const sortPlansByPrice = (plans: PricingPlan[]): PricingPlan[] => {
    return [...plans].sort((a, b) => {
        const priceA = parsePrice(a.monthlyPrice || a.price);
        const priceB = parsePrice(b.monthlyPrice || b.price);
        return priceA - priceB;
    });
};

/** Get cheapest plans from each GID, sorted by price */
function getCheapestPlansByGid(
    plansGid1: PricingPlan[],
    plansGid2: PricingPlan[]
): { gid1Cheapest: PricingPlan[]; gid2Cheapest: PricingPlan[] } {
    const sortedGid1 = sortPlansByPrice(plansGid1);
    const sortedGid2 = sortPlansByPrice(plansGid2);

    return {
        gid1Cheapest: sortedGid1,
        gid2Cheapest: sortedGid2,
    };
}

function getPriceForCycle(plan: PricingPlan | null, mode: BillingCycleMode): { price: string; period: string; originalPrice?: string } {
    if (!plan) return { price: "", period: "", originalPrice: undefined };
    const cycles = plan.billingCycles ?? [];
    if (cycles.length === 0) {
        return {
            price: plan.formattedPrice ?? plan.price ?? "",
            period: plan.period ?? "/year",
            originalPrice: plan.originalFormattedPrice ?? plan.originalPrice,
        };
    }
    const cycleKey = mode === "yearly" ? "annually" : "monthly";
    const primary = cycles.find((c) => c.cycle === cycleKey) ?? cycles.find((c) => parseFloat(c.price) > 0);
    const other = mode === "yearly"
        ? cycles.find((c) => c.cycle === "monthly")
        : cycles.find((c) => c.cycle === "annually");
    return {
        price: primary?.formattedPrice ?? plan.formattedPrice ?? plan.price ?? "",
        period: mode === "yearly" ? " /Year" : " /month",
        originalPrice: other?.formattedPrice,
    };
}

export const PricingPlans = ({
    title,
    subtitle,
    plans: tinaPlans
}: PricingPlansProps) => {
    const t = useTranslations("PricingPlans");
    const [cycleMode, setCycleMode] = useState<BillingCycleMode>("monthly");

    const { plans: plansGid1, loading: loading1, error: error1, refetch: refetch1 } = usePricing({
        gid: PRODUCT_GROUP_IDS.SHARED_HOSTING,
        currency: "EUR",
        transform: true,
    });
    const { plans: plansGid2, loading: loading2, error: error2, refetch: refetch2 } = usePricing({
        gid: PRODUCT_GROUP_IDS.LINUX_VPS,
        currency: "EUR",
        transform: true,
    });

    const loading = loading1 || loading2;
    const pricingError = error1 || error2;
    const retryPricing = () => {
        refetch1();
        refetch2();
    };

    // Use TinaCMS plans if provided, otherwise fall back to translations
    const basePlans: Plan[] = tinaPlans && tinaPlans.length > 0
        ? tinaPlans.map((plan, index) => ({
            id: `plan_${index}`,
            name: plan.name,
            description: plan.description,
            price: plan.price,
            period: plan.period,
            originalPrice: plan.originalPrice,
            features: plan.features,
            firstYearText: plan.first_year,
            isPopular: index === 2
        }))
        : [
            {
                id: "shared_mini",
                name: t("plans.shared_mini.name"),
                description: t("plans.shared_mini.description"),
                price: t("plans.shared_mini.price"),
                originalPrice: t("plans.shared_mini.original_price"),
                firstYearText: t("plans.shared_mini.first_year"),
                features: []
            },
            {
                id: "vps_basic",
                name: t("plans.vps_basic.name"),
                description: t("plans.vps_basic.description"),
                price: t("plans.vps_basic.price"),
                period: t("plans.vps_basic.period"),
                originalPrice: t("plans.vps_basic.original_price"),
                features: []
            },
            {
                id: "growster",
                name: t("plans.growster.name"),
                description: t("plans.growster.description"),
                price: t("plans.growster.price"),
                originalPrice: t("plans.growster.original_price"),
                firstYearText: t("plans.growster.first_year"),
                isPopular: true,
                features: []
            }
        ];

    // Get cheapest plans from each GID, sorted by price
    const { gid1Cheapest, gid2Cheapest } = useMemo(() => {
        return getCheapestPlansByGid(plansGid1, plansGid2);
    }, [plansGid1, plansGid2]);

    const plansWithWhmcs: Plan[] = useMemo(() => {
        // Combine all plans from both GIDs
        const allPlans = [...plansGid1, ...plansGid2];
        
        // Target Product IDs based on requirement
        const targetPids = [82, 4, 49];

        return basePlans.slice(0, 3).map((base, index) => {
            const targetPid = targetPids[index];
            const whmcsPlan = targetPid ? allPlans.find(p => p.pid === targetPid) || null : null;
            
            const whmcsProductUrl = whmcsPlan ? getCheckoutUrl(whmcsPlan.pid, whmcsPlan.productUrl, DEFAULT_CURRENCY) : undefined;
            const { price, period } = getPriceForCycle(whmcsPlan, cycleMode);
            
            return {
                ...base,
                name: whmcsPlan?.name || base.name,
                productUrl: whmcsProductUrl ?? undefined,
                price: price || base.price,
                period: (period || base.period) ?? "",
                features: whmcsPlan?.features && whmcsPlan.features.length > 0 ? whmcsPlan.features : base.features,
            };
        });
    }, [basePlans, plansGid1, plansGid2, cycleMode]);

    const displayTitle = title || t("title");
    const displaySubtitle = subtitle || t("subtitle");

    return (
        <section id="pricing" className="relative w-full bg-[#13191d] pt-20 lg:pt-32 pb-20 lg:pb-32">

            <div className="w-[90%] lg:w-[85%] mx-auto container-ultrawide relative z-10">
                <div className="absolute top-0 left-0 -translate-y-1/2 w-[250px] h-[250px] sm:w-[500px] sm:h-[500px] lg:w-[600px] lg:h-[600px] bg-[radial-gradient(circle,rgba(159,163,167,0.15)_0%,transparent_70%)] pointer-events-none" />

                <div className="text-center mb-10 lg:mb-16 space-y-4 relative z-20">
                    <div className="space-y-1">
                        <h2 className="font-bold leading-tight text-3xl md:text-4xl lg:text-5xl text-white">
                            {displayTitle}
                        </h2>
                        <p className="text-gray-400 text-sm lg:text-base xl:text-lg max-w-2xl mx-auto">
                            {displaySubtitle}
                        </p>
                    </div>
                    {pricingError && (
                        <div className="flex flex-wrap items-center justify-center gap-3 py-2 px-4 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-200 text-sm max-w-xl mx-auto">
                            <span>Prices could not be loaded from server. Showing static prices.</span>
                            <button
                                type="button"
                                onClick={retryPricing}
                                className="px-3 py-1 rounded bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 font-medium"
                            >
                                Retry
                            </button>
                        </div>
                    )}
                    {/* Yearly / Monthly toggle */}
                    <div className="flex items-center justify-center gap-3 mt-6">
                        <span className={`text-sm font-medium ${cycleMode === "monthly" ? "text-[#BFF747]" : "text-gray-400"}`}>
                            Monthly
                        </span>
                        <button
                            type="button"
                            role="switch"
                            aria-checked={cycleMode === "yearly"}
                            onClick={() => setCycleMode((m) => (m === "yearly" ? "monthly" : "yearly"))}
                            className="relative w-12 h-6 rounded-full bg-[#2a3a2a] border border-[#3a4a3a] transition-colors focus:outline-none focus:ring-2 focus:ring-[#BFF747]/50"
                        >
                            <span
                                className={`absolute top-1 w-4 h-4 rounded-full bg-[#BFF747] transition-transform ${cycleMode === "yearly" ? "left-7" : "left-1"}`}
                            />
                        </button>
                        <span className={`text-sm font-medium ${cycleMode === "yearly" ? "text-[#BFF747]" : "text-gray-400"}`}>
                            Yearly
                        </span>
                    </div>
                </div>

                {loading && plansGid1.length === 0 ? (
                    <PricingSkeleton count={4} className="relative z-20" />
                ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-[repeat(6,auto)] gap-6 relative z-20 max-w-6xl mx-auto">
                    {plansWithWhmcs.map((plan, index) => (
                        <FadeIn
                            key={index}
                            delay={index * 100}
                            duration={500}
                            className={`rounded-3xl p-6 grid md:grid-rows-subgrid md:row-span-6 flex flex-col h-full relative group transition-transform duration-300 hover:-translate-y-2
                                ${plan.isPopular
                                    ? "bg-gradient-to-r from-[#BFF747] to-[#86efac] text-[#13191d]"
                                    : "bg-[#000000] text-white"
                                }
                            `}
                        >
                            {/* Header - Row 1 */}
                            <div className="mb-2">
                                <h3 className={`text-xl lg:text-2xl font-bold mb-2 ${plan.isPopular ? "text-[#13191d]" : "text-[#BFF747]"}`}>
                                    {plan.name}
                                </h3>
                            </div>
                            
                            {/* Description - Row 2 */}
                            <p className={`text-sm lg:text-base ${plan.isPopular ? "text-[#13191d]/80" : "text-gray-400"} mb-4`}>
                                {plan.description}
                            </p>

                            {/* Tag above Price - Row 3 */}
                            <div className="mb-8">
                                {/* Progress Bar Tag - above price, right-aligned */}
                                <div className="flex justify-end mb-4">
                                    <div className={`w-24 h-4 rounded-full ${plan.isPopular ? "bg-[#13191d]/20" : "bg-white/20"} overflow-hidden`}>
                                        <div 
                                            className={`h-full rounded-full ${plan.isPopular ? "bg-[#13191d]" : "bg-gradient-to-r from-[#BFF747] to-[#86efac]"} w-full`}
                                        />
                                    </div>
                                </div>
                                <div className="flex items-baseline gap-1">
                                    <span className={`text-3xl lg:text-4xl font-bold ${!plan.isPopular ? "text-[#BFF747]" : "text-[#13191d]"}`}>
                                        {plan.price}
                                    </span>
                                    {plan.period && <span className={`text-sm lg:text-base font-medium ${!plan.isPopular ? "text-[#BFF747]" : "text-[#13191d]"}`}>{plan.period}</span>}
                                </div>
                                <p className={`text-xs ${plan.isPopular ? "text-[#13191d]" : "text-white"} mt-2`}>
                                    {cycleMode === "yearly" ? "Annual billing" : "Monthly billing"}
                                </p>
                            </div>

                            {/* Features - Row 4, with bullet dots */}
                            <div className="mb-8">
                                <div className="space-y-3">
                                    {plan.features.map((feature, idx) => (
                                        <div key={idx} className="flex items-start gap-2 text-sm lg:text-base">
                                            <span className={`text-lg shrink-0 ${plan.isPopular ? "text-[#13191d]" : "text-[#BFF747]"}`}>
                                                •
                                            </span>
                                            <span className={plan.isPopular ? "text-[#13191d]/90 font-medium" : "text-gray-300"}>
                                                {feature}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Managed Server Text - Row 5 */}
                            <div className={`text-center mb-6 text-sm font-medium ${plan.isPopular ? "text-[#13191d]/80" : "text-[#BFF747]"}`}>
                                {t("managed_server")}
                            </div>

                            {/* Action Button - Row 6 */}
                            <div className="mt-auto">
                                <a
                                    href={plan.productUrl || "#"}
                                    target={plan.productUrl ? "_blank" : undefined}
                                    rel={plan.productUrl ? "noopener noreferrer" : undefined}
                                    className={`block w-full py-3 lg:py-4 rounded-xl font-bold text-sm lg:text-base text-center transition-all duration-200
                                        ${plan.isPopular
                                            ? "bg-[#13191d] text-[#BFF747] hover:bg-black"
                                            : "border border-[#abb1b1] bg-transparent text-[#BFF747] hover:border-[#BFF747] hover:text-[#BFF747]"
                                        }
                                    `}
                                >
                                    {t("order_now")}
                                </a>
                            </div>
                        </FadeIn>
                    ))}
                </div>
                )}
            </div>
        </section>
    );
};
