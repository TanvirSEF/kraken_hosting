"use client";

import { useState } from "react";
import { FadeIn } from "@/components/ui/FadeIn";
import { usePricing } from "@/hooks/usePricing";
import { PricingPlan } from "@/lib/whmcs-types";
import { PricingSkeleton } from "./PricingSkeleton";
import { InlinePricingError } from "./PricingError";
import { getCheckoutUrl } from "@/lib/currency-utils";

interface DynamicHostingPlanGridProps {
  gid: number;
  currency?: string;
  uiText: {
    first_year: string;
    billing_cycle: string;
    managed_text: string;
    cta_button: string;
  };
  popularPlanIndex?: number;
  enableDynamicPricing?: boolean;
  /** Show Monthly/Yearly billing toggle. Default true. Set false for domain page. */
  showBillingToggle?: boolean;
}

// Plan descriptions to match the screenshot
const PLAN_DESCRIPTIONS: Record<string, string> = {
  "shared mini": "Start smart. Build fast. Grow with a partner you can trust.",
  "shared starter": "The ideal starting point into your digital journey",
  "growster": "Your business is growing, and your website should too. The Growster plan is designed for those who have outgrown the basics and need more power",
  "entrepreneur": "Our Entrepreneur plan provides the professional foundation your growing business demands. It's balanced for performance and reliability, giving you the edge you need to stand out in a competitive market.",
};

// Get description with case-insensitive matching
const getDescription = (name: string): string | undefined => {
  const normalizedName = name.toLowerCase().trim();
  // Try exact match first, then try without "shared" prefix
  return PLAN_DESCRIPTIONS[normalizedName] || 
         PLAN_DESCRIPTIONS[normalizedName.replace("shared ", "")];
};

// Desired plan order (must match WHMCS product names exactly)
const PLAN_ORDER = ["Shared Mini", "Shared Starter", "Growster", "Entrepreneur"];

// Sort plans according to desired order
const sortPlans = (plans: PricingPlan[]): PricingPlan[] => {
  return [...plans].sort((a, b) => {
    // Trim whitespace for comparison
    const normalizedA = a.name.toLowerCase().trim();
    const normalizedB = b.name.toLowerCase().trim();
    
    const indexA = PLAN_ORDER.findIndex(name => name.toLowerCase() === normalizedA);
    const indexB = PLAN_ORDER.findIndex(name => name.toLowerCase() === normalizedB);
    
    if (indexA === -1 && indexB === -1) return 0;
    if (indexA === -1) return 1;
    if (indexB === -1) return -1;
    return indexA - indexB;
  });
};

// Override plan names to match desired display
const getDisplayName = (name: string): string => {
  // Map WHMCS names to display names if needed
  const nameMap: Record<string, string> = {
    "Mini": "Shared Mini",
    "Starter": "Shared Starter",
  };
  return nameMap[name] || name;
};

export function DynamicHostingPlanGrid({
  gid,
  currency = "EUR",
  uiText,
  popularPlanIndex = -1,
  enableDynamicPricing = true,
  showBillingToggle = true,
}: DynamicHostingPlanGridProps) {
  const { plans, loading, error, refetch } = usePricing({
    gid,
    currency,
    enabled: enableDynamicPricing,
    popularPlanIndex,
  });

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
      <section className="relative w-full bg-[#13191d] py-16 lg:py-24">
        <div className="w-[90%] lg:w-[85%] mx-auto container-ultrawide relative z-10">
          <PricingSkeleton count={4} />
        </div>
      </section>
    );
  }

  // Show error when API fails
  if (error) {
    return (
      <section className="relative w-full bg-[#13191d] py-16 lg:py-24">
        <div className="w-[90%] lg:w-[85%] mx-auto container-ultrawide relative z-10">
          <InlinePricingError message={error} onRetry={refetch} />
        </div>
      </section>
    );
  }

  return (
    <section className="relative w-full bg-[#13191d] py-16 lg:py-24">
      <div className="w-[90%] lg:w-[85%] mx-auto container-ultrawide relative z-10">
        {/* Billing Toggle - Only show if enabled and at least one plan has annual pricing */}
        {showBillingToggle && hasAnyAnnualPricing && (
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 grid-rows-[repeat(6,auto)] md:grid-rows-[repeat(12,auto)] lg:grid-rows-[repeat(6,auto)]">
          {sortPlans(visiblePlans).map((plan, index) => {
            const displayName = getDisplayName(plan.name);
            const description = getDescription(plan.name) || plan.description;
            // Last plan gets the green background
            const isLastPlan = index === visiblePlans.length - 1;
            
            const cardBg = isLastPlan
              ? "bg-gradient-to-r from-[#BFF747] to-[#86efac]"
              : "bg-[#000000]";
            const titleColor = isLastPlan
              ? "text-[#13191d]"
              : "text-[#BFF747]";
            const descriptionColor = isLastPlan
              ? "text-[#13191d]/80"
              : "text-gray-400";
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
                direction="up"
                duration={600}
                className={`${cardBg} ${cardBorder} w-full rounded-2xl p-6 grid grid-rows-subgrid row-span-6 h-full relative overflow-hidden group shadow-lg shadow-black/20`}
              >
                {/* Header - Plan Name */}
                <div className="mb-2">
                  <h3 className={`text-xl lg:text-2xl font-bold ${titleColor}`}>
                    {displayName}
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
                    {plan.features.map((feature, i) => (
                      <li
                        key={i}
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
                    href={getCheckoutUrl(plan.pid, plan.productUrl, currency, isYearly ? "annually" : "monthly")}
                    className={`block w-full py-3 lg:py-4 rounded-xl font-bold text-sm lg:text-base text-center transition-all duration-200
                      ${isLastPlan
                        ? "bg-[#13191d] text-[#BFF747] hover:bg-black"
                        : "border border-[#abb1b1] bg-transparent text-[#BFF747] hover:border-[#BFF747]"
                      }
                    `}
                  >
                    {uiText.cta_button}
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

