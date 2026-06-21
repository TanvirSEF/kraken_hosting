"use client";

import { useEffect, useMemo, useState } from "react";
import { usePricing } from "@/hooks/usePricing";
import { BillingCycle, PricingPlan, PRODUCT_GROUP_IDS } from "@/lib/whmcs-types";

const BILLING_CYCLE_LABELS: Record<string, string> = {
  monthly: "1 month",
  quarterly: "3 months",
  semiannually: "6 months",
  annually: "12 months",
  biennially: "24 months",
  triennially: "36 months",
};

const normalizePlanName = (value: string): string =>
  value.toLowerCase().replace(/[^a-z0-9]/g, "");

export function formatBillingCycleLabel(cycle: BillingCycle): string {
  const duration = BILLING_CYCLE_LABELS[cycle.cycle] || cycle.cycle;
  return `${duration} - ${cycle.formattedPrice}`;
}

export function useSecurityServicePlan(
  planCandidates: string[],
  currency: string = "EUR",
): {
  plan: PricingPlan | null;
  selectedCycle: BillingCycle | null;
  setSelectedCycle: (cycle: BillingCycle | null) => void;
  cycleLabel: string;
  displayPrice: string;
  loading: boolean;
  error: string | null;
  refetch: () => void;
} {
  const { plans, loading, error, refetch } = usePricing({
    gid: PRODUCT_GROUP_IDS.SECURITY_SERVICES,
    currency,
    context: "security",
  });

  const normalizedCandidates = useMemo(
    () => planCandidates.map(normalizePlanName),
    [planCandidates],
  );

  const plan = useMemo(() => {
    if (plans.length === 0) return null;

    const matched = plans.find((candidate) => {
      const normalized = normalizePlanName(candidate.name);
      return normalizedCandidates.some(
        (target) =>
          normalized === target ||
          normalized.includes(target) ||
          target.includes(normalized),
      );
    });

    return matched || plans[0];
  }, [plans, normalizedCandidates]);

  const [selectedCycle, setSelectedCycle] = useState<BillingCycle | null>(null);

  useEffect(() => {
    if (!plan) {
      setSelectedCycle(null);
      return;
    }

    const bestCycle = plan.billingCycles.find((cycle) => parseFloat(cycle.price) > 0);
    setSelectedCycle(bestCycle || null);
  }, [plan?.id]);

  const cycleLabel = selectedCycle ? formatBillingCycleLabel(selectedCycle) : "Select billing cycle";
  const displayPrice = selectedCycle?.formattedPrice || plan?.formattedPrice || plan?.price || "";

  return {
    plan,
    selectedCycle,
    setSelectedCycle,
    cycleLabel,
    displayPrice,
    loading,
    error,
    refetch,
  };
}
