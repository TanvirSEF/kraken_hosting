/**
 * DynamicVPSPricing Component
 * Dynamic pricing grid for VPS that integrates with WHMCS API
 * Maintains the same styling and behavior as the original VPS Pricing
 *
 * CURRENCY FIX: All cart URLs now include the currency parameter to ensure
 * the checkout currency matches the displayed price currency.
 *
 * IMPORTANT: VPS plans use direct cart URLs (cart.php?a=add&pid=X&currency=Y)
 * instead of store URLs to ensure currency parameter is preserved through
 * the entire checkout flow.
 */

"use client";

import { useState, useEffect } from "react";
import { FadeIn } from "@/components/ui/FadeIn";
import { usePricing } from "@/hooks/usePricing";
import { BillingCycle, PricingPlan, PRODUCT_GROUP_IDS } from "@/lib/whmcs-types";
import { VPSPricingSkeleton } from "./PricingSkeleton";
import { InlinePricingError } from "./PricingError";
import { getCartUrlWithCurrency } from "@/lib/currency-utils";

interface DynamicVPSPricingProps {
  currency?: string;
  popularPlanIndex?: number;
  enableDynamicPricing?: boolean;
  context?: string;
}

// Billing cycle display labels for dropdown (1 month, 1 year, 2 years, etc.)
const BILLING_CYCLE_LABELS: Record<string, string> = {
  monthly: "1 month",
  quarterly: "3 months",
  semiannually: "6 months",
  annually: "1 year",
  biennially: "2 years",
  triennially: "3 years",
};

// Period suffix for main price display (/Month, /Year, etc.)
const BILLING_PERIOD_SUFFIX: Record<string, string> = {
  monthly: "Month",
  quarterly: "Quarter",
  semiannually: "6 Months",
  annually: "Year",
  biennially: "2 Years",
  triennially: "3 Years",
};

// Format for dropdown display: "€13.00 - 1 month"
function formatBillingCycleOption(cycle: BillingCycle): string {
  const label = BILLING_CYCLE_LABELS[cycle.cycle] || cycle.cycle;
  return `${cycle.formattedPrice} - ${label}`;
}

// Plan descriptions for VPS plans
const PLAN_DESCRIPTIONS: Record<string, string> = {
  "vps basic": "Perfect affordable hosting for beginners.",
  "vps buisness": "Strong hosting built for medium businesses.",
  "vps growster": "Advanced resources for expanding projects.",
  "vps kraken one": "The ultimate VPS tier with maximum resources",
};

// Get description with case-insensitive matching
const getDescription = (name: string): string | undefined => {
  const normalizedName = name.toLowerCase().trim();
  return PLAN_DESCRIPTIONS[normalizedName];
};

export function DynamicVPSPricing({
  currency = "EUR",
  popularPlanIndex = 3,
  enableDynamicPricing = true,
  context = "default",
}: DynamicVPSPricingProps) {
  const { plans, loading, error, refetch } = usePricing({
    gid: PRODUCT_GROUP_IDS.LINUX_VPS,
    currency,
    enabled: enableDynamicPricing,
    popularPlanIndex,
    context,
  });

  // Per-plan billing cycle selection (planId -> cycle key)
  const [billingCycleByPlanId, setBillingCycleByPlanId] = useState<Record<string, string>>({});

  // Initialize default billing cycle per plan (monthly when available)
  useEffect(() => {
    const next: Record<string, string> = {};
    for (const plan of plans) {
      const preferred = plan.billingCycles?.find((c) => c.cycle === "monthly")
        || plan.billingCycles?.find((c) => parseFloat(c.price) > 0)
        || plan.billingCycles?.[0];
      if (preferred) next[plan.id] = preferred.cycle;
    }
    setBillingCycleByPlanId((prev) => (Object.keys(next).length > 0 ? next : prev));
  }, [plans]);

 const visiblePlans = plans;

  // Show loading skeleton
  if (loading && plans.length === 0) {
    return (
      <section className="relative w-full bg-[#13191d] pt-20 lg:pt-32 pb-20 lg:pb-32">
        <div className="w-[90%] lg:w-[85%] mx-auto container-ultrawide relative z-10">
          <VPSPricingSkeleton count={4} />
        </div>
      </section>
    );
  }

  // Show error when API fails
  if (error) {
    return (
      <section className="relative w-full bg-[#13191d] pt-20 lg:pt-32 pb-20 lg:pb-32">
        <div className="w-[90%] lg:w-[85%] mx-auto container-ultrawide relative z-10">
          <InlinePricingError message={error} onRetry={refetch} />
        </div>
      </section>
    );
  }

  return (
    <section className="relative w-full bg-[#13191d] py-16 lg:py-24">
      <div className="w-[90%] lg:w-[85%] mx-auto container-ultrawide relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 grid-rows-[repeat(8,auto)] md:grid-rows-[repeat(16,auto)] lg:grid-rows-[repeat(8,auto)] relative z-20">
          {visiblePlans.map((plan, index) => {
            // Last plan gets the green background highlight
            const isLastPlan = index === visiblePlans.length - 1;
            const description = getDescription(plan.name) || plan.description;

            const selectedCycleKey = billingCycleByPlanId[plan.id] ?? "monthly";
            const selectedCycle = plan.billingCycles?.find((c) => c.cycle === selectedCycleKey)
              || plan.billingCycles?.find((c) => parseFloat(c.price) > 0)
              || plan.billingCycles?.[0];
            const hasBillingCycles = (plan.billingCycles?.length ?? 0) > 0;
            const displayPrice = selectedCycle?.formattedPrice ?? plan.formattedPrice ?? plan.price;
            const displayPeriodSuffix = selectedCycle
              ? BILLING_PERIOD_SUFFIX[selectedCycle.cycle] || BILLING_CYCLE_LABELS[selectedCycle.cycle] || "Month"
              : "Month";

            const cardBg = isLastPlan
              ? "bg-gradient-to-r from-[#BFF747] to-[#86efac]"
              : "bg-[#090a19]";
            const titleColor = isLastPlan
              ? "text-[#13191d]"
              : "text-[#BFF747]";
            const priceColor = isLastPlan
              ? "text-[#13191d]"
              : "text-[#BFF747]";
            const descriptionColor = isLastPlan
              ? "text-[#13191d]/80"
              : "text-gray-400";
            const featureBulletColor = isLastPlan
              ? "bg-[#13191d]"
              : "bg-white";
            const featureTextColor = isLastPlan
              ? "text-[#13191d]/90"
              : "text-gray-300";
            const periodTextColor = isLastPlan
              ? "text-[#13191d]/80"
              : "text-gray-400";
            const billingTextColor = isLastPlan
              ? "text-[#13191d]/70"
              : "text-gray-500";
            const cardBorder = isLastPlan
              ? "border-0"
              : "border border-[#1f2937]";
            const progressBarBg = isLastPlan
              ? "bg-[#13191d]/20"
              : "bg-white/20";
            const progressBarFill = isLastPlan
              ? "bg-[#13191d]"
              : "bg-gradient-to-r from-[#BFF747] to-[#86efac]";

            return (
              <FadeIn
                key={plan.id || index}
                delay={index * 100}
                duration={600}
                direction="up"
                className={`${cardBg} ${cardBorder} w-full rounded-2xl p-6 grid grid-rows-subgrid row-span-8 h-full relative overflow-hidden group shadow-lg shadow-black/20`}
              >
                {/* Header */}
                <div className="mb-2">
                  <h3 className={`text-xl lg:text-2xl font-bold ${titleColor}`}>
                    {plan.name}
                  </h3>
                </div>

                {/* Description */}
                <p className={`text-sm leading-relaxed ${descriptionColor}`}>
                  {description}
                </p>

                {/* Progress Bar Divider */}
                <div className="flex justify-end items-end pb-4">
                  <div className={`w-5/14 h-4 rounded-full ${progressBarBg} overflow-hidden`}>
                    <div
                      className={`h-full rounded-full ${progressBarFill} w-full`}
                    />
                  </div>
                </div>

                {/* Pricing */}
                <div className="mb-6">
                  <div className="flex items-baseline gap-1">
                    <span className={`text-4xl lg:text-5xl font-bold ${priceColor}`}>
                      {displayPrice}
                    </span>
                    <span className={`text-sm font-medium ${periodTextColor}`}>
                      /{displayPeriodSuffix}
                    </span>
                  </div>
                  <p className={`text-xs ${billingTextColor} mt-1`}>
                    {selectedCycle?.cycle === "monthly"
                      ? "Billed monthly"
                      : selectedCycle?.cycle === "annually"
                        ? "Billed annually"
                        : selectedCycle?.cycle === "biennially"
                          ? "Billed every 2 years"
                          : selectedCycle
                            ? `Billed ${BILLING_CYCLE_LABELS[selectedCycle.cycle] || displayPeriodSuffix}`
                            : "Billed monthly"}
                  </p>
                </div>

                {/* Dynamic Header Sections (e.g., Server Model) - render if exists in WHMCS */}
                {plan.rawFeatures?.filter((f) => f.type === "header").map((header, idx) => (
                  <div key={`header-${idx}`} className={`mb-4 text-base font-semibold ${titleColor}`}>
                    {header.value}
                  </div>
                ))}

                {/* Features */}
                <div className="mb-6">
                  <ul className="space-y-3">
                    {plan.features.map((feature: string, idx: number) => (
                      <li key={idx} className="flex items-start gap-3 text-sm">
                        <span
                          className={`mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 ${featureBulletColor}`}
                        />
                        <span className={featureTextColor}>
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Billing cycle dropdown - above bandwidth, styled like reference */}
                {hasBillingCycles && (
                  <div className="mb-4">
                    <select
                      value={selectedCycleKey}
                      onChange={(e) => {
                        setBillingCycleByPlanId((prev) => ({
                          ...prev,
                          [plan.id]: e.target.value,
                        }));
                      }}
                      className={`w-full px-4 py-3 pr-10 rounded-lg font-medium text-sm text-center appearance-none cursor-pointer transition-colors
                        ${isLastPlan
                          ? "bg-white/90 text-[#13191d] border border-[#13191d]/20 focus:outline-none focus:ring-2 focus:ring-[#13191d]/40"
                          : "bg-[#e5e7eb] text-[#374151] border border-[#d1d5db] focus:outline-none focus:ring-2 focus:ring-[#BFF747]/50"
                        }
                      `}
                      style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%236b7280'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`,
                        backgroundRepeat: "no-repeat",
                        backgroundPosition: "right 0.75rem center",
                        backgroundSize: "1.25rem",
                      }}
                    >
                      {plan.billingCycles?.map((cycle) => (
                        <option key={cycle.cycle} value={cycle.cycle}>
                          {formatBillingCycleOption(cycle)}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {/* Dynamic Footer Sections (e.g., Bandwidth) - render if exists in WHMCS */}
                {plan.rawFeatures?.filter((f) => f.type === "footer").map((footer, idx) => (
                  <div
                    key={`footer-${idx}`}
                    className={`mb-12 text-xs font-bold text-center ${
                      isLastPlan ? "text-[#13191d]/70" : "text-[#BFF747]"
                    }`}
                  >
                    {footer.value}
                  </div>
                ))}

                {/* Action Button */}
                <div className="self-end mt-auto pt-8">
                  <a
                    href={getCartUrlWithCurrency(plan.pid, currency, selectedCycleKey as "monthly" | "quarterly" | "semiannually" | "annually" | "biennially" | "triennially")}
                    className={`block w-full py-3 lg:py-4 rounded-xl font-bold text-sm lg:text-base text-center transition-all duration-200
                      ${isLastPlan
                        ? "bg-[#13191d] text-[#BFF747] hover:bg-black"
                        : "border border-[#abb1b1] bg-transparent text-[#BFF747] hover:border-[#BFF747]"
                      }
                    `}
                  >
                    Order now
                  </a>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
