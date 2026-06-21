/**
 * VpnPricing Component
 * Displays VPN pricing card
 * 
 * CURRENCY FIX: All cart URLs now include the currency parameter to ensure
 * the checkout currency matches the displayed price currency.
 */

"use client";

import { useTranslations } from "next-intl";
import { ChevronDown } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { SimplePricingSkeleton } from "@/components/pricing/PricingSkeleton";
import { InlinePricingError } from "@/components/pricing/PricingError";
import {
    formatBillingCycleLabel,
    useSecurityServicePlan,
} from "@/hooks/useSecurityServicePlan";
import { getCheckoutUrl, DEFAULT_CURRENCY } from "@/lib/currency-utils";

export const VpnPricing = () => {
    const t = useTranslations("WhatIsVpn");
    const { plan, selectedCycle, setSelectedCycle, displayPrice, loading, error, refetch } =
        useSecurityServicePlan(["Business VPN", "Business VPN Plan"]);

    const hasBillingCycles = Boolean(plan && plan.billingCycles.length > 0);
    const dropdownLabel = selectedCycle
        ? formatBillingCycleLabel(selectedCycle)
        : t("pricing_card.dropdown_label");
    const planFeatures = plan && Array.isArray(plan.features) && plan.features.length > 0
        ? plan.features
            .map((f) => (typeof f === "string" ? f : "")
                .replace(/^[\s•✓✔\-]\s*/g, "")
                .replace(/\s+/g, " ")
                .trim())
            .filter((f) => f.length > 0 && f.toLowerCase() !== (plan?.name || "").toLowerCase())
        : [];

    return (
        <section className="relative w-full bg-[#13191d] py-20 lg:py-24 overflow-hidden">
            <div className="w-[90%] lg:w-[85%] mx-auto container-ultrawide relative z-20 flex justify-end">
                {loading && !plan ? (
                    <SimplePricingSkeleton />
                ) : error ? (
                    <InlinePricingError message={error} onRetry={refetch} />
                ) : (
                    <FadeIn
                        direction="zoom"
                        duration={600}
                        className="w-full max-w-[400px] bg-[#090a19] border border-[#2a3a2a] rounded-3xl p-8 flex flex-col items-center text-center shadow-2xl relative overflow-hidden transition-transform duration-300 hover:scale-[1.02]"
                    >
                        {/* Glow Effect */}
                        <div className="absolute top-0 right-0 w-32 h-32 bg-[#bfeb5d]/5 rounded-full blur-3xl pointer-events-none" />

                        <h3 className="text-[#bfeb5d] text-xl font-bold mb-4">
                            {plan?.name || t("pricing_card.card_title")}
                        </h3>
                        <p className="text-gray-400 text-sm mb-4">
                            {t("pricing_card.card_description")}
                        </p>

                        <div className="flex items-baseline gap-2 mb-6">
                            <span className="text-gray-400 text-sm">{t("pricing_card.price_prefix")}</span>
                            <span className="text-white text-4xl font-bold">
                                {displayPrice || t("pricing_card.price_value")}
                            </span>
                            <span className="text-gray-400 text-sm">{t("pricing_card.price_suffix")}</span>
                        </div>

                        {planFeatures.length > 0 && (
                            <ul className="space-y-4 mb-6 w-full list-disc list-outside pl-5 marker:text-white/90 text-left">
                                {planFeatures.map((feature, index) => (
                                    <li
                                        key={`${feature}-${index}`}
                                        className="text-white text-[11px] font-bold tracking-wide uppercase leading-tight break-words pl-1"
                                    >
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                        )}

                        <div className="w-full relative mb-6">
                            {hasBillingCycles ? (
                                <select
                                    value={selectedCycle?.cycle || ""}
                                    onChange={(event) => {
                                        const nextCycle = plan?.billingCycles.find(
                                            (cycle) => cycle.cycle === event.target.value,
                                        );
                                        setSelectedCycle(nextCycle || null);
                                    }}
                                    className="w-full bg-white text-black px-4 py-3 rounded-lg font-medium text-sm"
                                >
                                    {(plan?.billingCycles || []).map((cycle) => (
                                        <option key={`${plan?.id}-${cycle.cycle}-${cycle.price}`} value={cycle.cycle}>
                                            {formatBillingCycleLabel(cycle)}
                                        </option>
                                    ))}
                                </select>
                            ) : (
                                <button className="w-full bg-white text-black px-4 py-3 rounded-lg flex items-center justify-between font-medium text-sm cursor-default">
                                    <span>{dropdownLabel}</span>
                                    <ChevronDown className="w-4 h-4 text-black" />
                                </button>
                            )}
                        </div>

                        <a
                            href={plan ? getCheckoutUrl(plan.pid, plan.productUrl, DEFAULT_CURRENCY) : "#"}
                            className="w-full bg-[#bfeb5d] hover:bg-[#aadd45] text-[#13191d] font-bold py-3.5 rounded-lg transition-colors duration-200 text-center"
                        >
                            {t("pricing_card.button")}
                        </a>
                    </FadeIn>
                )}
            </div>
        </section>
    );
};
