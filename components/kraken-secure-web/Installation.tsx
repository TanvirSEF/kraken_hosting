/**
 * Installation Component (Kraken Secure Web)
 * Displays Kraken Secure Web pricing card
 * 
 * CURRENCY FIX: All cart URLs now include the currency parameter to ensure
 * the checkout currency matches the displayed price currency.
 */

"use client";

import { useTranslations } from "next-intl";
import { FadeIn } from "@/components/ui/FadeIn";
import { SimplePricingSkeleton } from "@/components/pricing/PricingSkeleton";
import { InlinePricingError } from "@/components/pricing/PricingError";
import {
    formatBillingCycleLabel,
    useSecurityServicePlan,
} from "@/hooks/useSecurityServicePlan";
import { getCheckoutUrl, DEFAULT_CURRENCY } from "@/lib/currency-utils";

export const Installation = () => {
    const t = useTranslations("KrakenSecureWebInstallation");
    const { plan, selectedCycle, setSelectedCycle, displayPrice, loading, error, refetch } =
        useSecurityServicePlan(["Kraken Secure Web"]);
    const hasBillingCycles = Boolean(plan && plan.billingCycles.length > 0);
    const dropdownLabel = selectedCycle
        ? formatBillingCycleLabel(selectedCycle)
        : t("pricing.duration_option");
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
            <div className="w-full content-padding-x mx-auto container-ultrawide relative z-20 flex flex-col lg:flex-row gap-12 lg:gap-20 items-center">

                {/* Left Side: Headline */}
                <FadeIn
                    direction="right"
                    className="w-full lg:w-1/2 flex justify-center lg:justify-start"
                >
                    <h2 className="text-white text-3xl md:text-4xl lg:text-5xl font-bold leading-tight text-center lg:text-center">
                        {t("headline_line1")}
                        <br />
                        {t.rich("headline_line2", {
                            green: (chunks) => <span className="text-[#89d957]">{chunks}</span>
                        })}
                        <br />
                        {t("headline_line3")}
                    </h2>
                </FadeIn>

                {/* Right Side: Pricing Card */}
                <FadeIn
                    direction="left"
                    delay={200}
                    className="w-full lg:w-1/2 flex justify-center lg:justify-end"
                >
                    {loading && !plan ? (
                        <SimplePricingSkeleton className="max-w-[400px] rounded-xl" />
                    ) : error ? (
                        <InlinePricingError message={error} onRetry={refetch} />
                    ) : (
                        <div className="w-full max-w-[400px] bg-[#090a19] border border-[#2a3a2a] rounded-xl p-8 flex flex-col items-start text-left shadow-2xl relative overflow-hidden group hover:scale-[1.02] transition-transform duration-300">
                            {/* Glow Effect */}
                            <div className="absolute top-0 right-0 w-32 h-32 bg-[#bfeb5d]/5 rounded-full blur-3xl pointer-events-none" />

                            <h3 className="text-[#bfeb5d] text-xl font-bold mb-1">
                                {plan?.name || t("pricing.title")}
                            </h3>
                            <p className="text-white text-sm font-medium mb-6">
                                {t("pricing.subtitle")}
                            </p>

                            <div className="flex items-baseline gap-1 mb-6">
                                <span className="text-white text-lg">{t("pricing.from")}</span>
                                <span className="text-white text-4xl font-bold mx-1">
                                    {displayPrice || t("pricing.price")}
                                </span>
                                <span className="text-white text-sm">{t("pricing.period")}.</span>
                            </div>

                            {/* Features List - bullet points with proper alignment */}
                            {planFeatures.length > 0 && (
                                <ul className="space-y-4 mb-8 w-full list-disc list-outside pl-5 marker:text-white/90">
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
                                        className="w-full bg-white text-black px-4 py-3 rounded text-sm font-bold"
                                    >
                                        {(plan?.billingCycles || []).map((cycle) => (
                                            <option key={`${plan?.id}-${cycle.cycle}-${cycle.price}`} value={cycle.cycle}>
                                                {formatBillingCycleLabel(cycle)}
                                            </option>
                                        ))}
                                    </select>
                                ) : (
                                    <div className="w-full bg-white text-black px-4 py-3 rounded text-sm font-bold">
                                        {dropdownLabel}
                                    </div>
                                )}
                            </div>

                            <a
                                href={plan ? getCheckoutUrl(plan.pid, plan.productUrl, DEFAULT_CURRENCY) : "#"}
                                className="w-full bg-[#bfeb5d] hover:bg-[#aadd45] text-[#13191d] font-bold py-3.5 rounded transition-colors duration-200 uppercase text-sm text-center"
                            >
                                {t("pricing.button")}
                            </a>
                        </div>
                    )}
                </FadeIn>

            </div>
        </section>
    );
};
