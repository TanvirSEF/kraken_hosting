/**
 * usePricing Hook
 * React hook for fetching and managing pricing data from WHMCS API
 */

"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import {
  PricingPlan,
  WHMCSProduct,
  UsePricingOptions,
  UsePricingReturn,
  ProductsApiResponse,
  PRODUCT_GROUP_IDS,
} from "@/lib/whmcs-types";

/**
 * Hook for fetching pricing data from WHMCS API
 */
export function usePricing({
  gid,
  currency = "EUR",
  transform = true,
  enabled = true,
  popularPlanIndex = -1,
  context = "default",
}: UsePricingOptions): UsePricingReturn {
  const [plans, setPlans] = useState<PricingPlan[]>([]);
  const [products, setProducts] = useState<WHMCSProduct[]>([]);
  const [loading, setLoading] = useState<boolean>(enabled);
  const [error, setError] = useState<string | null>(null);

  // Use ref to prevent duplicate requests
  const isFetchingRef = useRef(false);
  const lastFetchRef = useRef<{ gid: number; currency: string; context: string } | null>(null);

  const fetchData = useCallback(async () => {
    // Prevent duplicate requests
    if (isFetchingRef.current) return;

    // Check if we already fetched this data
    if (
      lastFetchRef.current?.gid === gid &&
      lastFetchRef.current?.currency === currency &&
      lastFetchRef.current?.context === context &&
      plans.length > 0
    ) {
      return;
    }

    isFetchingRef.current = true;
    setLoading(true);
    setError(null);

    try {
      // GID 9: no-store so every reload gets fresh WHMCS data (new products, updated prices/descriptions)
      const response = await fetch(
        `/api/whmcs/products?gid=${gid}&currency=${currency}&transform=${transform}&popular=${popularPlanIndex}&context=${context}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
          ...((gid === PRODUCT_GROUP_IDS.SECURITY_SERVICES || gid === PRODUCT_GROUP_IDS.SHARED_HOSTING || gid === PRODUCT_GROUP_IDS.SHARED_HOSTING_ALT || gid === PRODUCT_GROUP_IDS.PRIVACY_SHARED_HOSTING || gid === PRODUCT_GROUP_IDS.LINUX_VPS || gid === PRODUCT_GROUP_IDS.DEDICATED_SERVERS || gid === PRODUCT_GROUP_IDS.DEDICATED_NORTH_AMERICA || gid === PRODUCT_GROUP_IDS.DEDICATED_ASIA || gid === PRODUCT_GROUP_IDS.DEDICATED_SOUTH_AMERICA || gid === PRODUCT_GROUP_IDS.DEDICATED_AFRICA || gid === PRODUCT_GROUP_IDS.DEDICATED_MIDDLE_EAST || gid === PRODUCT_GROUP_IDS.DEDICATED_OCEANIA) ? { cache: "no-store" as RequestCache } : {}),
        }
      );

      const data: ProductsApiResponse = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || "Failed to fetch pricing data");
      }

      if (data.data && data.data.length > 0) {
        setPlans(data.data);
      }

      if (data.products) {
        setProducts(data.products);
      }

      lastFetchRef.current = { gid, currency, context };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Unknown error occurred";
      console.error("[usePricing] Error:", errorMessage);
      setError(errorMessage);
    } finally {
      setLoading(false);
      isFetchingRef.current = false;
    }
  }, [gid, currency, transform, popularPlanIndex, context, plans.length]);

  const refetch = useCallback(() => {
    lastFetchRef.current = null;
    fetchData();
  }, [fetchData]);

  useEffect(() => {
    if (enabled) {
      fetchData();
    } else {
      setLoading(false);
    }
  }, [enabled, fetchData]);

  return {
    plans,
    products,
    loading,
    error,
    refetch,
  };
}

/**
 * Hook for fetching a single product's pricing
 */
export function useProductPricing(
  pid: number,
  currency: string = "EUR",
  enabled: boolean = true
) {
  const [plan, setPlan] = useState<PricingPlan | null>(null);
  const [product, setProduct] = useState<WHMCSProduct | null>(null);
  const [loading, setLoading] = useState<boolean>(enabled);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!enabled || !pid) {
      setLoading(false);
      return;
    }

    const fetchProduct = async () => {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(
          `/api/whmcs/products?gid=0&currency=${currency}&transform=true`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              pid,
              currency,
              transform: true,
            }),
          }
        );

        const data: ProductsApiResponse = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(data.error || "Failed to fetch product");
        }

        if (data.data && data.data.length > 0) {
          setPlan(data.data[0]);
        }

        if (data.products && data.products.length > 0) {
          setProduct(data.products[0]);
        }
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : "Unknown error occurred";
        console.error("[useProductPricing] Error:", errorMessage);
        setError(errorMessage);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [pid, currency, enabled]);

  return {
    plan,
    product,
    loading,
    error,
  };
}
