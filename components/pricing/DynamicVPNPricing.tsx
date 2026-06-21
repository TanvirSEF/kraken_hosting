/**
 * DynamicVPNPricing Component
 * Dynamic pricing card for VPN that integrates with WHMCS API
 * Maintains the same styling and behavior as the original VpnPricing
 * 
 * CURRENCY FIX: All cart URLs now include the currency parameter to ensure
 * the checkout currency matches the displayed price currency.
 */

"use client";

import { ChevronDown } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { usePricing } from "@/hooks/usePricing";
import { PricingPlan, PRODUCT_GROUP_IDS } from "@/lib/whmcs-types";
import { SimplePricingSkeleton } from "./PricingSkeleton";
import { InlinePricingError } from "./PricingError";
import { getCheckoutUrl } from "@/lib/currency-utils";

interface DynamicVPNPricingProps {
  uiText: {
    card_title: string;
    card_description: string;
    price_prefix: string;
    price_suffix: string;
    dropdown_label: string;
    button: string;
  };
  currency?: string;
  enableDynamicPricing?: boolean;
}

export function DynamicVPNPricing({
  uiText,
  currency = "EUR",
  enableDynamicPricing = true,
}: DynamicVPNPricingProps) {
  const { plans, loading, error, refetch } = usePricing({
    gid: PRODUCT_GROUP_IDS.VPN,
    currency,
    enabled: enableDynamicPricing,
  });

  const plan = plans[0];

  // Show loading skeleton
  if (loading && !plan) {
    return (
      <section className="relative w-full bg-[#13191d] py-20 lg:py-24 overflow-hidden">
        <div className="w-[90%] lg:w-[85%] mx-auto container-ultrawide relative z-20 flex justify-end">
          <SimplePricingSkeleton />
        </div>
      </section>
    );
  }

  // Show error when API fails
  if (error) {
    return (
      <section className="relative w-full bg-[#13191d] py-20 lg:py-24 overflow-hidden">
        <div className="w-[90%] lg:w-[85%] mx-auto container-ultrawide relative z-20 flex justify-end">
          <InlinePricingError message={error} onRetry={refetch} />
        </div>
      </section>
    );
  }

  // If no plan data at all, don't render
  if (!plan) return null;

  return (
    <section className="relative w-full bg-[#13191d] py-20 lg:py-24 overflow-hidden">
      <div className="w-[90%] lg:w-[85%] mx-auto container-ultrawide relative z-20 flex justify-end">

        {/* Pricing Card */}
        <FadeIn
          direction="zoom"
          duration={600}
          className="w-full max-w-[400px] bg-[#090a19] border border-[#2a3a2a] rounded-3xl p-8 flex flex-col items-center text-center shadow-2xl relative overflow-hidden transition-transform duration-300 hover:scale-[1.02]"
        >
          {/* Glow Effect */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#bfeb5d]/5 rounded-full blur-3xl pointer-events-none" />

          <h3 className="text-[#bfeb5d] text-xl font-bold mb-4">
            {plan.name || uiText.card_title}
          </h3>
          <p className="text-gray-400 text-sm mb-8">
            {plan.description || uiText.card_description}
          </p>

          <div className="flex items-baseline gap-2 mb-8">
            <span className="text-gray-400 text-sm">{uiText.price_prefix}</span>
            <span className="text-white text-4xl font-bold">
              {plan.formattedPrice || plan.price}
            </span>
            <span className="text-gray-400 text-sm">{uiText.price_suffix}</span>
          </div>

          {/* Dropdown-like Selector */}
          <div className="w-full relative mb-6">
            <button className="w-full bg-white text-black px-4 py-3 rounded-lg flex items-center justify-between font-medium text-sm">
              <span>{uiText.dropdown_label}</span>
              <ChevronDown className="w-4 h-4 text-black" />
            </button>
          </div>

          <a
            href={getCheckoutUrl(plan.pid, plan.productUrl, currency)}
            className="w-full bg-[#bfeb5d] hover:bg-[#aadd45] text-[#13191d] font-bold py-3.5 rounded-lg transition-colors duration-200 text-center"
          >
            {uiText.button}
          </a>
        </FadeIn>
      </div>
    </section>
  );
}
