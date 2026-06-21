/**
 * PricingError Component
 * Error state display for pricing components with retry functionality
 */

"use client";

import { AlertCircle, RefreshCw } from "lucide-react";
import { PricingErrorProps } from "@/lib/whmcs-types";

export function PricingError({
  message,
  onRetry,
  showFallback = true,
}: PricingErrorProps) {
  return (
    <div className="w-full py-12 px-4">
      <div className="max-w-md mx-auto text-center">
        {/* Error Icon */}
        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-red-500/10 flex items-center justify-center">
          <AlertCircle className="w-8 h-8 text-red-500" />
        </div>

        {/* Error Message */}
        <h3 className="text-xl font-semibold text-white mb-2">
          Unable to Load Pricing
        </h3>
        <p className="text-gray-400 text-sm mb-6">
          {message || "We encountered an issue loading the pricing information."}
        </p>

        {/* Retry Button */}
        {onRetry && (
          <button
            onClick={onRetry}
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#BFF747] text-[#13191d] font-semibold rounded-xl hover:bg-[#a8e040] transition-colors duration-200"
          >
            <RefreshCw className="w-4 h-4" />
            Try Again
          </button>
        )}

        {/* Fallback Notice */}
        {showFallback && (
          <p className="mt-4 text-xs text-gray-500">
            Showing fallback pricing information
          </p>
        )}
      </div>
    </div>
  );
}

/**
 * Inline Pricing Error
 * Smaller error display for inline use within pricing sections
 */
export function InlinePricingError({
  message,
  onRetry,
}: {
  message?: string;
  onRetry?: () => void;
}) {
  return (
    <div className="flex items-center justify-center gap-4 py-8 px-4 bg-[#090a19] rounded-2xl border border-red-500/20">
      <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
      <div className="text-left">
        <p className="text-sm text-gray-300">
          {message || "Failed to load pricing"}
        </p>
      </div>
      {onRetry && (
        <button
          onClick={onRetry}
          className="flex items-center gap-1 px-3 py-1.5 text-sm font-medium text-[#BFF747] hover:text-[#a8e040] transition-colors"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          Retry
        </button>
      )}
    </div>
  );
}
