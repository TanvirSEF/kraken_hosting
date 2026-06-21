/**
 * Installation Component (SSL)
 * Displays SSL certificate pricing card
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
    const t = useTranslations("SslInstallation");
    const { plan, selectedCycle, setSelectedCycle, displayPrice, loading, error, refetch } =
        useSecurityServicePlan(["Sectigo SSL", "Sectigo SSL Wildcard"]);
    const hasBillingCycles = Boolean(plan && plan.billingCycles.length > 0);
    const dropdownLabel = selectedCycle
        ? formatBillingCycleLabel(selectedCycle)
        : t("pricing.duration");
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
            <div className="w-[90%] lg:w-[85%] mx-auto container-ultrawide relative z-20 flex flex-col lg:flex-row gap-12 lg:gap-20 items-center">

                {/* Left Side: Installation Steps */}
                <FadeIn
                    direction="right"
                    duration={600}
                    className="w-full lg:w-3/5 space-y-8"
                >
                    <h2 className="text-[#89d957] text-2xl md:text-3xl lg:text-4xl font-bold mb-8">
                        {t("title")}
                    </h2>

                    {/* Step 1 */}
                    <FadeIn
                        direction="right"
                        delay={200}
                        duration={400}
                        className="space-y-2"
                    >
                        <h3 className="text-white text-lg lg:text-xl font-bold">
                            {t("steps.order.title")}
                        </h3>
                        <p className="text-gray-300 text-sm lg:text-base leading-relaxed">
                            {t("steps.order.description")}
                        </p>
                    </FadeIn>

                    {/* Step 2 */}
                    <FadeIn
                        direction="right"
                        delay={300}
                        duration={400}
                        className="space-y-2"
                    >
                        <h3 className="text-white text-lg lg:text-xl font-bold">
                            {t("steps.install.title")}
                        </h3>
                        <p className="text-gray-300 text-sm lg:text-base leading-relaxed">
                            {t("steps.install.description")}
                        </p>
                    </FadeIn>

                    {/* Step 3 */}
                    <FadeIn
                        direction="right"
                        delay={400}
                        duration={400}
                        className="space-y-2"
                    >
                        <h3 className="text-white text-lg lg:text-xl font-bold">
                            {t("steps.redirect.title")}
                        </h3>
                        <p className="text-gray-300 text-sm lg:text-base leading-relaxed">
                            {t("steps.redirect.description")}
                        </p>
                    </FadeIn>
                </FadeIn>

                {/* Right Side: Pricing Card */}
                <FadeIn
                    direction="left"
                    delay={200}
                    duration={600}
                    className="w-full lg:w-2/5 flex justify-center lg:justify-end"
                >
                    {loading && !plan ? (
                        <SimplePricingSkeleton />
                    ) : error ? (
                        <InlinePricingError message={error} onRetry={refetch} />
                    ) : (
                        <div className="w-full max-w-[400px] bg-[#090a19] border border-[#2a3a2a] rounded-3xl p-8 flex flex-col items-center text-center shadow-2xl relative overflow-hidden group hover:scale-[1.02] transition-transform duration-300">
                            {/* Glow Effect */}
                            <div className="absolute top-0 right-0 w-32 h-32 bg-[#bfeb5d]/5 rounded-full blur-3xl pointer-events-none" />

                            <h3 className="text-[#bfeb5d] text-xl font-bold mb-4">
                                {plan?.name || t("pricing.title")}
                            </h3>
                            <p className="text-gray-400 text-sm mb-4">
                                {t("pricing.subtitle")}
                            </p>

                            <div className="flex items-baseline gap-2 mb-6">
                                <span className="text-gray-400 text-sm">{t("pricing.from")}</span>
                                <span className="text-white text-4xl font-bold">
                                    {displayPrice || t("pricing.price")}
                                </span>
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
                                    <div className="w-full bg-white text-black px-4 py-3 rounded-lg font-medium text-sm">
                                        {dropdownLabel}
                                    </div>
                                )}
                            </div>

                            <a
                                href={plan ? getCheckoutUrl(plan.pid, plan.productUrl, DEFAULT_CURRENCY) : "#"}
                                className="w-full bg-[#bfeb5d] hover:bg-[#aadd45] text-[#13191d] font-bold py-3.5 rounded-lg transition-colors duration-200 text-center"
                            >
                                {t("pricing.button")}
                            </a>
                        </div>
                    )}
                </FadeIn>

            </div>
        </section >
    );
};
