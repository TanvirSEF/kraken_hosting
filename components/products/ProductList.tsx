/**
 * ProductList Component
 * Displays a list of security service products from WHMCS API
 * 
 * CURRENCY FIX: All cart URLs now include the currency parameter to ensure
 * the checkout currency matches the displayed price currency.
 */

"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { FadeIn } from "@/components/ui/FadeIn";
import { usePricing } from "@/hooks/usePricing";
import { formatBillingCycleLabel } from "@/hooks/useSecurityServicePlan";
import { BillingCycle, PricingPlan, PRODUCT_GROUP_IDS } from "@/lib/whmcs-types";
import { PricingSkeleton } from "@/components/pricing/PricingSkeleton";
import { InlinePricingError } from "@/components/pricing/PricingError";
import { getCheckoutUrl } from "@/lib/currency-utils";

const DEFAULT_CURRENCY = "EUR";

const PLAN_NAME_TO_CARD_KEY: Record<string, string> = {
    "sectigo ssl": "sectigo_ssl",
    "sectigo ssl wildcard": "sectigo_ssl",
    "bitninja": "bitninja",
    "kraken patchman": "patchman",
    "managed server": "managed_server",
    "kraken secure web": "secure_web",
    "id protection": "id_protection",
    "business vpn": "secure_vpn",
    "kraken secure vpn": "secure_vpn",
};

function getCardKey(planName: string, index: number): string {
    const normalized = planName?.toLowerCase().trim() || "";
    for (const [key, cardKey] of Object.entries(PLAN_NAME_TO_CARD_KEY)) {
        if (normalized.includes(key)) return cardKey;
    }
    const fallbackKeys = ["secure_web", "bitninja", "patchman", "sectigo_ssl", "managed_server", "secure_vpn"];
    return fallbackKeys[index % fallbackKeys.length] || "sectigo_ssl";
}

const Card = ({
    plan,
    buttonText,
    currency,
    titleFallback,
    subtitleFallback,
    subtitleTagline,
    cardKey,
}: {
    plan: PricingPlan;
    buttonText: string;
    currency: string;
    titleFallback?: string;
    subtitleFallback?: string;
    subtitleTagline?: string;
    cardKey?: string;
}) => {
    const [selectedCycle, setSelectedCycle] = useState<BillingCycle | null>(null);

    useEffect(() => {
        const preferredCycle =
            plan.billingCycles.find((cycle) => cycle.cycle === "annually") ||
            plan.billingCycles.find((cycle) => parseFloat(cycle.price) > 0) ||
            null;
        setSelectedCycle(preferredCycle);
    }, [plan.id, plan.billingCycles]);

    const currentPrice = selectedCycle?.formattedPrice || plan.formattedPrice || plan.price;
    const hasBillingCycles = plan.billingCycles.length > 0;
    const cycleLabel = selectedCycle ? formatBillingCycleLabel(selectedCycle) : "Select billing cycle";
    const isSecureVpn = cardKey === "secure_vpn";

    const planFeatures = plan && Array.isArray(plan.features) && plan.features.length > 0
        ? plan.features
            .map((f) => (typeof f === "string" ? f : "")
                .replace(/^[\s•✓✔\-]\s*/g, "")
                .replace(/\s+/g, " ")
                .trim())
            .filter((f) => f.length > 0 && f.toLowerCase() !== (plan?.name || "").toLowerCase())
        : [];

    return (
    <div
        className="w-full h-full bg-[#090a19] border border-[#2a3a2a] rounded-xl p-6 md:p-8 flex flex-col items-center text-center shadow-lg relative overflow-hidden group hover:border-[#89d957]/50 transition-all duration-300 hover:scale-102"
    >

        {/* 1. Title - from WHMCS */}
        <h3 className="text-lg lg:text-xl xl:text-2xl font-bold mb-2 text-[#B0E63A] min-h-[3.5rem] flex items-center justify-center">
            {plan?.name || titleFallback}
        </h3>

        {/* 2. Subtitle - hardcoded; Kraken Secure VPN: tagline on same line, big font */}
        <div className="text-gray-400 text-sm mb-4 min-h-[40px] w-full">
            {isSecureVpn && subtitleTagline ? (
                <p className="text-gray-300/90">
                    {subtitleFallback}{" "}
                    <span className="text-[#B0E63A] font-bold text-base lg:text-lg">{subtitleTagline}</span>
                </p>
            ) : (
                <p>{subtitleFallback}</p>
            )}
        </div>

        {/* 3. Price */}
        <div className="flex items-baseline gap-2 mb-4">
            <span className="text-gray-400 text-sm">From.</span>
            <span className="text-white text-3xl md:text-4xl font-bold">{currentPrice}</span>
        </div>

        {/* 4. Features - WHMCS bullets (only when present) */}
        {planFeatures.length > 0 && (
            <ul className="space-y-2 mb-4 w-full list-disc list-outside pl-5 marker:text-white/90 text-left text-gray-300 text-sm">
                {planFeatures.map((feature, idx) => (
                    <li key={idx} className="break-words pl-1">{feature}</li>
                ))}
            </ul>
        )}

        {/* 5. Billing Cycle Selector */}
        <div className="w-full relative mb-6 mt-auto">
            {hasBillingCycles ? (
                <select
                    value={selectedCycle?.cycle || ""}
                    onChange={(event) => {
                        const nextCycle = plan.billingCycles.find(
                            (cycle) => cycle.cycle === event.target.value,
                        );
                        setSelectedCycle(nextCycle || null);
                    }}
                    className="w-full bg-white text-black px-4 py-3 rounded-lg font-medium text-xs md:text-sm"
                >
                    {plan.billingCycles.map((cycle) => (
                        <option key={`${plan.id}-${cycle.cycle}-${cycle.price}`} value={cycle.cycle}>
                            {formatBillingCycleLabel(cycle)}
                        </option>
                    ))}
                </select>
            ) : (
                <div className="w-full bg-white text-black px-4 py-3 rounded-lg font-medium text-xs md:text-sm">
                    {cycleLabel}
                </div>
            )}
        </div>

        {/* 6. Button */}
        <a
            href={getCheckoutUrl(plan.pid, plan.productUrl, currency)}
            className="w-full bg-[#bfeb5d] hover:bg-[#aadd45] text-[#13191d] font-bold py-3.5 rounded-lg transition-colors duration-200 uppercase text-sm tracking-wide text-center"
        >
            {buttonText}
        </a>
    </div>
    );
};

export const ProductList = () => {
    const t = useTranslations("ProductsList");
    const currency = DEFAULT_CURRENCY;
    const { plans, loading, error, refetch } = usePricing({
        gid: PRODUCT_GROUP_IDS.SECURITY_SERVICES,
        currency,
        context: "security",
    });

    // Products page order (per image): Sectigo, BitNinja, Patchman, Managed Server, Kraken Secure Web, ID Protection, VPN last
    const PRODUCT_ORDER = [
        "sectigo ssl wildcard",
        "sectigo ssl",
        "bitninja",
        "kraken patchman",
        "managed server",
        "kraken secure web",
        "id protection",
        "business vpn",
        "kraken secure vpn",
    ];
    const sortedPlans = [...plans].sort((a, b) => {
        const aName = a.name.toLowerCase().trim();
        const bName = b.name.toLowerCase().trim();
        const aIdx = PRODUCT_ORDER.findIndex((key) => aName.includes(key));
        const bIdx = PRODUCT_ORDER.findIndex((key) => bName.includes(key));
        if (aIdx === -1 && bIdx === -1) return 0;
        if (aIdx === -1) return 1;
        if (bIdx === -1) return -1;
        return aIdx - bIdx;
    });

    const topRowPlans = sortedPlans.slice(0, 4);
    const bottomRowPlans = sortedPlans.slice(4);

    const bottomGridClass =
        bottomRowPlans.length <= 1
            ? "grid-cols-1 max-w-md"
            : bottomRowPlans.length === 2
              ? "grid-cols-1 md:grid-cols-2 max-w-4xl"
              : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3 max-w-5xl";

    return (
        <section className="relative w-full bg-[#13191d] py-20 lg:py-32">

            {/* Top Left Blob */}
            <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-white/5 rounded-full blur-[40px] md:blur-[100px] pointer-events-none z-10 -translate-x-1/2 -translate-y-1/2 gpu-accelerated" />

            {/* Bottom Right Blob (to match next section) */}
            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-white/5 rounded-full blur-[40px] md:blur-[100px] pointer-events-none z-10 translate-x-1/3 translate-y-1/3 gpu-accelerated" />

            <div className="w-[90%] lg:w-[85%] mx-auto container-ultrawide relative z-20">
                <div className="text-center mb-16 lg:mb-24">
                    <FadeIn direction="up" duration={600}>
                        <h2
                            className="text-white text-3xl md:text-4xl lg:text-5xl font-bold tracking-wide"
                        >
                            {t("title")}
                        </h2>
                    </FadeIn>
                </div>

                {loading && plans.length === 0 ? (
                    <PricingSkeleton count={6} />
                ) : error ? (
                    <InlinePricingError message={error} onRetry={refetch} />
                ) : (
                    <>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
                            {topRowPlans.map((plan, index) => (
                                <FadeIn key={plan.id} delay={index * 100} className="h-full">
                                    <Card
                                        plan={plan}
                                        buttonText={t("button")}
                                        currency={currency}
                                        cardKey={getCardKey(plan.name, index)}
                                        titleFallback={t(`cards.${getCardKey(plan.name, index)}.title`)}
                                        subtitleFallback={t(`cards.${getCardKey(plan.name, index)}.description`)}
                                        subtitleTagline={getCardKey(plan.name, index) === "secure_vpn" ? t("cards.secure_vpn.tagline") : undefined}
                                    />
                                </FadeIn>
                            ))}
                        </div>

                        {bottomRowPlans.length > 0 && (
                            <div className={`grid ${bottomGridClass} gap-6 lg:gap-8 mt-6 lg:mt-8 mx-auto`}>
                                {bottomRowPlans.map((plan, index) => (
                                    <FadeIn key={plan.id} delay={index * 100} className="h-full">
                                        <Card
                                            plan={plan}
                                            buttonText={t("button")}
                                            currency={currency}
                                            cardKey={getCardKey(plan.name, index + 4)}
                                            titleFallback={t(`cards.${getCardKey(plan.name, index + 4)}.title`)}
                                            subtitleFallback={t(`cards.${getCardKey(plan.name, index + 4)}.description`)}
                                            subtitleTagline={getCardKey(plan.name, index + 4) === "secure_vpn" ? t("cards.secure_vpn.tagline") : undefined}
                                        />
                                    </FadeIn>
                                ))}
                            </div>
                        )}
                    </>
                )}
            </div>
        </section>
    );
};
