/**
 * DynamicWordPressPricing Component
 * Dynamic pricing grid for WordPress hosting that integrates with WHMCS API
 * Maintains the same styling and behavior as the original PricingPlans
 *
 * FIX: Uses direct cart URLs to bypass category pages and go straight to checkout
 * with the plan auto-selected, creating a frictionless purchase flow.
 *
 * CURRENCY FIX: All cart URLs now include the currency parameter to ensure
 * the checkout currency matches the displayed price currency.
 *
 * BILLING CYCLE: Supports Monthly and Annually billing cycle selection
 */

"use client";

import { useState } from "react";
import { FadeIn } from "@/components/ui/FadeIn";
import { usePricing } from "@/hooks/usePricing";
import { PricingPlan, PRODUCT_GROUP_IDS } from "@/lib/whmcs-types";
import { PricingSkeleton } from "./PricingSkeleton";
import { InlinePricingError } from "./PricingError";
import { getCheckoutUrl, BillingCycle } from "@/lib/currency-utils";

// Placeholder PIDs that indicate additional plans not from WHMCS API
const PLACEHOLDER_PIDS = [998, 999, 1000];

/**
 * Generates a direct cart URL that auto-selects the product with currency
 * For real WHMCS products, uses direct cart URL with pid and currency parameters
 * For additional/placeholder plans, falls back to the productUrl from mapping
 *
 * @param plan - The pricing plan object
 * @param currency - The currency code (EUR, USD, GBP, etc.)
 * @param billingCycle - The selected billing cycle
 * @returns Direct checkout URL with product pre-selected and currency set
 */
function getDirectCartUrl(plan: PricingPlan, currency: string, billingCycle: BillingCycle): string {
  // If this is a placeholder PID (additional plan not from WHMCS), use the mapped productUrl
  if (PLACEHOLDER_PIDS.includes(plan.pid)) {
    return getCheckoutUrl(plan.pid, plan.productUrl, currency);
  }
  // For real WHMCS products, use direct cart URL with currency and billing cycle
  return getCheckoutUrl(plan.pid, undefined, currency, billingCycle);
}

interface DynamicWordPressPricingProps {
  title: string;
  subtitle: string;
  orderNowText: string;
  planSubtitles?: string[];
  currency?: string;
  popularPlanIndex?: number;
  enableDynamicPricing?: boolean;
}

export function DynamicWordPressPricing({
  title,
  subtitle,
  orderNowText,
  planSubtitles = [],
  currency = "EUR",
  popularPlanIndex = 3,
  enableDynamicPricing = true,
}: DynamicWordPressPricingProps) {
  const { plans, loading, error, refetch } = usePricing({
    gid: PRODUCT_GROUP_IDS.SHARED_HOSTING_ALT,
    currency,
    enabled: enableDynamicPricing,
    popularPlanIndex,
    context: "wordpress",
  });

  // Global year toggle state
  const [isYearly, setIsYearly] = useState(false);

  // Check if any plan has valid annual pricing (> 0)
  // If no plans have annual pricing, hide the Yearly toggle
  const hasAnyAnnualPricing = plans.some(
    (plan) => plan.annualPrice && parseFloat(plan.annualPrice) > 0
  );

  // Filter plans based on selected billing cycle
  // Only show plans that have valid pricing for the selected cycle
  const visiblePlans = isYearly
    ? plans.filter((plan) => plan.annualPrice && parseFloat(plan.annualPrice) > 0)
    : plans;

  // Show loading skeleton
  if (loading && plans.length === 0) {
    return (
      <section className="relative w-full bg-[#13191d] pt-20 lg:pt-32 pb-20 lg:pb-32">
        <div className="w-[90%] lg:w-[85%] mx-auto container-ultrawide relative z-10">
          <div className="absolute top-0 right-0 -translate-y-1/2 w-[250px] h-[250px] sm:w-[500px] sm:h-[500px] lg:w-[600px] lg:h-[600px] bg-[#9fa3a7]/10 blur-[50px] md:blur-[120px] rounded-full pointer-events-none gpu-accelerated" />
          <div className="text-center mb-12 lg:mb-20 space-y-4 relative z-20">
            <h2 className="font-bold leading-tight text-3xl md:text-4xl lg:text-5xl text-white">
              {title}
            </h2>
            <p className="text-gray-400 text-sm lg:text-base xl:text-lg max-w-2xl mx-auto">
              {subtitle}
            </p>
          </div>
          <PricingSkeleton count={4} />
        </div>
      </section>
    );
  }

  // Show error when API fails
  if (error) {
    return (
      <section className="relative w-full bg-[#13191d] pt-20 lg:pt-32 pb-20 lg:pb-32">
        <div className="w-[90%] lg:w-[85%] mx-auto container-ultrawide relative z-10">
          <div className="absolute top-0 right-0 -translate-y-1/2 w-[250px] h-[250px] sm:w-[500px] sm:h-[500px] lg:w-[600px] lg:h-[600px] bg-[#9fa3a7]/10 blur-[50px] md:blur-[120px] rounded-full pointer-events-none gpu-accelerated" />
          <div className="text-center mb-12 lg:mb-20 space-y-4 relative z-20">
            <h2 className="font-bold leading-tight text-3xl md:text-4xl lg:text-5xl text-white">
              {title}
            </h2>
            <p className="text-gray-400 text-sm lg:text-base xl:text-lg max-w-2xl mx-auto">
              {subtitle}
            </p>
          </div>
          <InlinePricingError message={error} onRetry={refetch} />
        </div>
      </section>
    );
  }

  return (
    <section id="pricing" className="relative w-full bg-[#13191d] py-16 lg:py-24">
      <div className="w-[90%] lg:w-[85%] mx-auto container-ultrawide relative z-10">
        {/* Section Header */}
        <FadeIn
          direction="up"
          duration={600}
          className="text-center mb-12 lg:mb-16 space-y-4 relative z-20"
        >
          <h2 className="font-bold leading-tight text-3xl md:text-4xl lg:text-5xl text-white">
            {title}
          </h2>
          <p className="text-gray-400 text-sm lg:text-base xl:text-lg max-w-2xl mx-auto">
            {subtitle}
          </p>
        </FadeIn>

        {/* Billing Toggle - Only show if at least one plan has annual pricing */}
        {hasAnyAnnualPricing && (
          <div className="flex justify-center mb-8">
            <div className="inline-flex bg-[#1a1f26] rounded-full p-1 border border-gray-700">
              <button
                onClick={() => setIsYearly(false)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                  !isYearly
                    ? "bg-[#BFF747] text-[#13191d]"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setIsYearly(true)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                  isYearly
                    ? "bg-[#BFF747] text-[#13191d]"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                Yearly
              </button>
            </div>
          </div>
        )}

        <div className="flex justify-center w-full">
          <div className={`grid grid-cols-1 md:grid-cols-2 gap-6 grid-rows-[repeat(6,auto)] md:grid-rows-[repeat(12,auto)] lg:grid-rows-[repeat(6,auto)] relative z-20 ${visiblePlans.length === 3 ? "lg:grid-cols-3 lg:w-3/4" : "lg:grid-cols-4"}`}>
          {visiblePlans.map((plan, index) => {
            // Last plan gets the green background highlight
            const isLastPlan = index === visiblePlans.length - 1;

            const cardBg = isLastPlan
              ? "bg-gradient-to-r from-[#BFF747] to-[#86efac]"
              : "bg-[#090a19]";
            const titleColor = isLastPlan
              ? "text-[#13191d]"
              : "text-[#BFF747]";
            const priceColor = isLastPlan
              ? "text-[#13191d]"
              : "text-[#BFF747]";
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
                className={`${cardBg} ${cardBorder} w-full rounded-2xl p-6 grid grid-rows-subgrid row-span-6 h-full relative overflow-hidden group shadow-lg shadow-black/20`}
              >
                {/* Header - Plan Name */}
                <div className="mb-2">
                  <h3 className={`text-xl lg:text-2xl font-bold ${titleColor}`}>
                    {plan.name}
                  </h3>
                  {planSubtitles[index] && (
                    <p className={`text-sm leading-relaxed mt-1 ${isLastPlan ? "text-[#13191d]/80" : "text-gray-300"}`}>
                      {planSubtitles[index]}
                    </p>
                  )}
                </div>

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
                      {isYearly
                        ? (plan.annualFormattedPrice || plan.formattedPrice)
                        : (plan.monthlyFormattedPrice || plan.formattedPrice)
                      }
                    </span>
                    <span className={`text-sm font-medium ${periodTextColor}`}>
                      {isYearly ? '/Year' : '/Month'}
                    </span>
                  </div>
                  <p className={`text-xs ${billingTextColor} mt-1`}>
                    {isYearly ? 'Billed annually' : 'Billed monthly'}
                  </p>
                </div>

                {/* Features */}
                <div className="mb-8">
                  <ul className="space-y-3">
                    {plan.features.map((feature, idx) => (
                      <li
                        key={idx}
                        className={`flex items-start gap-3 text-sm ${featureTextColor}`}
                      >
                        <span
                          className={`mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 ${featureBulletColor}`}
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Dynamic Footer Sections - render if exists in WHMCS */}
                {plan.rawFeatures?.filter((f) => f.type === "footer").map((footer, idx) => (
                  <div
                    key={`footer-${idx}`}
                    className={`mb-6 text-xs font-bold text-center ${
                      isLastPlan ? "text-[#13191d]/70" : "text-[#BFF747]"
                    }`}
                  >
                    {footer.value}
                  </div>
                ))}

                {/* Action Button */}
                <div className="self-end">
                  <a
                    href={getDirectCartUrl(plan, currency, isYearly ? "annually" : "monthly")}
                    className={`block w-full py-3 lg:py-4 rounded-xl font-bold text-sm lg:text-base text-center transition-all duration-200
                      ${isLastPlan
                        ? "bg-[#13191d] text-[#BFF747] hover:bg-black"
                        : "border border-[#abb1b1] bg-transparent text-[#BFF747] hover:border-[#BFF747]"
                      }
                    `}
                  >
                    {orderNowText}
                  </a>
                </div>
              </FadeIn>
            );
          })}
          </div>
        </div>
      </div>
    </section>
  );
}
