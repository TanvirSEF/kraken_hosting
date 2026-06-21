/**
 * PricingSkeleton Component
 * Loading skeleton for pricing cards that matches existing card layouts
 */

"use client";

import { Skeleton } from "@/components/ui/skeleton";
import { PricingSkeletonProps } from "@/lib/whmcs-types";

export function PricingSkeleton({ count = 4, className = "" }: PricingSkeletonProps) {
  return (
    <div
      className={`grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 ${className}`}
    >
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="bg-[#090a19] rounded-2xl p-6 md:p-8 flex flex-col h-full border border-gray-800"
        >
          {/* Header Skeleton */}
          <div className="mb-6">
            <Skeleton className="h-8 w-3/4 mb-3 bg-gray-800" />
            <Skeleton className="h-4 w-full bg-gray-800" />
            <Skeleton className="h-4 w-2/3 mt-2 bg-gray-800" />
          </div>

          {/* Save Badge Skeleton */}
          <div className="flex justify-end mb-6">
            <Skeleton className="h-6 w-24 bg-gray-800" />
          </div>

          {/* Price Skeleton */}
          <div className="mb-8">
            <Skeleton className="h-4 w-20 mb-2 bg-gray-800" />
            <Skeleton className="h-16 w-32 mb-2 bg-gray-800" />
            <Skeleton className="h-3 w-24 bg-gray-800" />
          </div>

          {/* Features Skeleton */}
          <div className="flex-grow mb-10 space-y-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="flex items-center gap-3">
                <Skeleton className="w-1.5 h-1.5 rounded-full bg-gray-800" />
                <Skeleton className="h-4 w-full bg-gray-800" />
              </div>
            ))}
          </div>

          {/* CTA Skeleton */}
          <div className="mt-auto space-y-4 text-center pt-6">
            <Skeleton className="h-3 w-32 mx-auto bg-gray-800" />
            <Skeleton className="h-12 w-full bg-gray-800" />
          </div>
        </div>
      ))}
    </div>
  );
}

/**
 * VPS Pricing Skeleton
 * Specialized skeleton for VPS pricing cards
 */
export function VPSPricingSkeleton({ count = 4, className = "" }: PricingSkeletonProps) {
  return (
    <div
      className={`grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 ${className}`}
    >
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="bg-[#090a19] border border-gray-800 rounded-3xl p-6 flex flex-col h-full"
        >
          {/* Header Skeleton */}
          <div className="mb-4">
            <Skeleton className="h-6 w-3/4 mb-2 bg-gray-800" />
            <Skeleton className="h-4 w-full bg-gray-800" />
          </div>

          {/* Price Skeleton */}
          <div className="mb-6">
            <Skeleton className="h-10 w-24 bg-gray-800" />
          </div>

          {/* Dropdown Skeleton */}
          <div className="mb-6">
            <Skeleton className="h-10 w-full bg-gray-800" />
          </div>

          {/* Model Skeleton */}
          <div className="mb-4">
            <Skeleton className="h-5 w-1/2 bg-gray-800" />
          </div>

          {/* Features Skeleton */}
          <div className="flex-grow mb-8 space-y-2">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="flex items-start gap-2">
                <Skeleton className="w-1.5 h-1.5 rounded-full mt-1.5 bg-gray-800" />
                <Skeleton className="h-4 w-full bg-gray-800" />
              </div>
            ))}
          </div>

          {/* Bandwidth Skeleton */}
          <div className="mb-6 text-center">
            <Skeleton className="h-3 w-40 mx-auto bg-gray-800" />
          </div>

          {/* Button Skeleton */}
          <div className="mt-auto">
            <Skeleton className="h-12 w-full bg-gray-800" />
          </div>
        </div>
      ))}
    </div>
  );
}

/**
 * Simple Pricing Skeleton
 * For simpler pricing cards (like VPN)
 */
export function SimplePricingSkeleton({ className = "" }: { className?: string }) {
  return (
    <div className={`w-full max-w-[400px] bg-[#090a19] border border-[#2a3a2a] rounded-3xl p-8 ${className}`}>
      {/* Title Skeleton */}
      <Skeleton className="h-6 w-3/4 mx-auto mb-4 bg-gray-800" />

      {/* Description Skeleton */}
      <Skeleton className="h-4 w-full mx-auto mb-8 bg-gray-800" />

      {/* Price Skeleton */}
      <div className="flex items-baseline justify-center gap-2 mb-8">
        <Skeleton className="h-4 w-12 bg-gray-800" />
        <Skeleton className="h-10 w-24 bg-gray-800" />
        <Skeleton className="h-4 w-16 bg-gray-800" />
      </div>

      {/* Dropdown Skeleton */}
      <Skeleton className="h-12 w-full mb-6 bg-gray-800" />

      {/* Button Skeleton */}
      <Skeleton className="h-12 w-full bg-gray-800" />
    </div>
  );
}
