/**
 * useDomainSearch Hook
 * React hook for checking domain availability via WHMCS API
 */

"use client";

import { useState, useCallback, useRef } from "react";
import {
  DomainSearchResult,
  DomainSearchResponse,
  UseDomainSearchReturn,
} from "@/lib/whmcs-types";

/**
 * Hook for checking domain availability
 */
export function useDomainSearch(): UseDomainSearchReturn {
  const [results, setResults] = useState<DomainSearchResult[] | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Use ref to prevent duplicate requests
  const isFetchingRef = useRef(false);
  const lastSearchRef = useRef<string | null>(null);

  const search = useCallback(async (domain: string) => {
    // Prevent duplicate requests
    if (isFetchingRef.current) return;

    // Check if we already searched for this domain
    if (lastSearchRef.current === domain && results !== null) {
      return;
    }

    // Validate domain input
    if (!domain || domain.trim().length === 0) {
      setError("Please enter a domain name");
      return;
    }

    isFetchingRef.current = true;
    setLoading(true);
    setError(null);
    setResults(null);

    try {
      const response = await fetch("/api/whmcs/domain-check", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ domain: domain.trim() }),
      });

      const data: DomainSearchResponse = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || "Failed to check domain availability");
      }

      if (data.results && data.results.length > 0) {
        setResults(data.results);
      }

      lastSearchRef.current = domain;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Unknown error occurred";
      console.error("[useDomainSearch] Error:", errorMessage);
      setError(errorMessage);
    } finally {
      setLoading(false);
      isFetchingRef.current = false;
    }
  }, [results]);

  const reset = useCallback(() => {
    setResults(null);
    setError(null);
    setLoading(false);
    lastSearchRef.current = null;
  }, []);

  return {
    results,
    loading,
    error,
    search,
    reset,
  };
}
