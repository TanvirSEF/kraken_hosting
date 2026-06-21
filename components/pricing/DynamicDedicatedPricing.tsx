/**
 * DynamicDedicatedPricing Component
 * Dynamic pricing table for Dedicated Servers that integrates with WHMCS API
 * Displays plans in a bare-metal server table layout with column groupings
 *
 * REGION SWITCHING: Supports 7 regions with different GIDs
 * - Europe (GID 3) - Default selected
 * - North America (GID 12)
 * - Asia (GID 13)
 * - South America (GID 14)
 * - Africa (GID 15)
 * - Middle East (GID 16)
 * - Oceania (GID 17)
 *
 * CURRENCY FIX: All cart URLs now include the currency parameter to ensure
 * the checkout currency matches the displayed price currency.
 */

"use client";

import { useState } from "react";
import { FadeIn } from "@/components/ui/FadeIn";
import { usePricing } from "@/hooks/usePricing";
import { PRODUCT_GROUP_IDS } from "@/lib/whmcs-types";
import { InlinePricingError } from "./PricingError";
import { getCheckoutUrl } from "@/lib/currency-utils";
import { useTranslations } from "next-intl";

interface DynamicDedicatedPricingProps {
  currency?: string;
  popularPlanIndex?: number;
  enableDynamicPricing?: boolean;
  context?: string;
}

// Region data with GIDs - Europe is default (selected by default)
const regions = [
  { id: "europe", gid: PRODUCT_GROUP_IDS.DEDICATED_SERVERS },
  { id: "north_america", gid: PRODUCT_GROUP_IDS.DEDICATED_NORTH_AMERICA },
  { id: "asia", gid: PRODUCT_GROUP_IDS.DEDICATED_ASIA },
  { id: "south_america", gid: PRODUCT_GROUP_IDS.DEDICATED_SOUTH_AMERICA },
  { id: "africa", gid: PRODUCT_GROUP_IDS.DEDICATED_AFRICA },
  { id: "middle_east", gid: PRODUCT_GROUP_IDS.DEDICATED_MIDDLE_EAST },
  { id: "oceania", gid: PRODUCT_GROUP_IDS.DEDICATED_OCEANIA },
] as const;

type RegionId = typeof regions[number]["id"];

// Brand green spec bullet icon
const SpecIcon = () => (
  <svg
    className="w-3 h-3 flex-shrink-0 text-[#89d957]"
    viewBox="0 0 16 16"
    fill="currentColor"
  >
    <rect x="2" y="2" width="12" height="12" rx="3" />
  </svg>
);

// Intel logo badge
const IntelBadge = () => (
  <div className="w-11 h-11 rounded-full bg-[#0071c5] flex items-center justify-center flex-shrink-0">
    <span className="text-white text-[9px] font-bold italic leading-none tracking-tight">
      intel
    </span>
  </div>
);

/**
 * Dynamically categorize features into columns based on their content.
 * Analyzes each feature's text to intelligently assign it to the appropriate column.
 * Fully dynamic - no hardcoded indices.
 */
function mapFeaturesToColumns(features: string[]) {
  const columns = {
    cpuRam: [] as string[],
    storage: [] as string[],
    options: [] as string[],
    highlights: [] as string[],
  };

  for (const feature of features) {
    const lowerFeature = feature.toLowerCase();

    // CPU & RAM column: Processor, CPU, RAM, Core, Xeon
    if (
      lowerFeature.includes("xeon") ||
      lowerFeature.includes("processor") ||
      lowerFeature.includes("cpu") ||
      lowerFeature.includes("ram") ||
      lowerFeature.includes("memory") ||
      lowerFeature.includes("core") ||
      lowerFeature.includes("vcore") ||
      lowerFeature.includes("ghz") ||
      lowerFeature.includes("ddr")
    ) {
      columns.cpuRam.push(feature);
    }
    // Storage column: Disk, Storage, SSD, NVMe, TB, GB (storage context)
    else if (
      lowerFeature.includes("storage") ||
      lowerFeature.includes("disk") ||
      lowerFeature.includes("ssd") ||
      lowerFeature.includes("nvme") ||
      lowerFeature.includes("hdd") ||
      (lowerFeature.includes("tb") && !lowerFeature.includes("bandwidth")) ||
      (lowerFeature.includes("gb") &&
        (lowerFeature.includes("storage") || lowerFeature.includes("disk") || lowerFeature.includes("ssd")))
    ) {
      columns.storage.push(feature);
    }
    // Options column: Port Speed, KVM, Root Access, IP addresses, DDoS
    else if (
      lowerFeature.includes("port") ||
      lowerFeature.includes("gbps") ||
      lowerFeature.includes("kvm") ||
      lowerFeature.includes("virtualization") ||
      lowerFeature.includes("root access") ||
      lowerFeature.includes("ip address") ||
      lowerFeature.includes("dedicated ips") ||
      lowerFeature.includes("ipv4") ||
      lowerFeature.includes("ddos")
    ) {
      columns.options.push(feature);
    }
    // Features column: Support, Bandwidth, SLA, ISO, Uptime
    else if (
      lowerFeature.includes("support") ||
      lowerFeature.includes("bandwidth") ||
      lowerFeature.includes("uptime") ||
      lowerFeature.includes("sla") ||
      lowerFeature.includes("iso") ||
      lowerFeature.includes("unmetered") ||
      lowerFeature.includes("dedicated resources") ||
      lowerFeature.includes("24/7") ||
      lowerFeature.includes("24x7")
    ) {
      columns.highlights.push(feature);
    }
    // Default: put in highlights if doesn't match anything else
    else {
      columns.highlights.push(feature);
    }
  }

  // Add default SLA to storage if not present
  if (!columns.storage.some(f => f.toLowerCase().includes("sla"))) {
    columns.storage.push("99.99% Uptime SLA");
  }

  return columns;
}

// Region button component
function RegionButton({
  regionId,
  isSelected,
  onClick,
  label,
  className = "",
}: {
  regionId: RegionId;
  isSelected: boolean;
  onClick: () => void;
  label: string;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group relative z-10 flex items-center justify-center px-6 py-3 lg:py-4 rounded-lg transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] pointer-events-auto ${className} ${
        isSelected
          ? "bg-gradient-to-r from-[#89d957] to-[#c9e265] border-2 border-[#89d957] hover:brightness-110"
          : "bg-[#1a1f2e] border-2 border-[#333333] hover:border-[#89d957]/50"
      }`}
    >
      <span className={`text-sm md:text-base font-semibold text-center transition-colors ${
        isSelected ? "text-[#1a1a1a]" : "text-gray-300 group-hover:text-white"
      }`}>
        {label}
      </span>
    </button>
  );
}

// Table loading skeleton
function TableSkeleton({ count = 4 }: { count?: number }) {
  return (
    <>
      {/* Region buttons skeleton */}
      <div className="max-w-4xl mx-auto mb-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 lg:gap-4 mb-3 lg:mb-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-14 bg-[#333333] rounded-lg animate-pulse" />
          ))}
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 lg:gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-14 bg-[#333333] rounded-lg animate-pulse" />
          ))}
        </div>
      </div>
      {/* Table skeleton */}
      <div className="bg-[#1e1e1e] rounded-2xl overflow-hidden border border-[#333333]">
        <div className="h-12 bg-[#222222] animate-pulse" />
        {Array.from({ length: count }).map((_, i) => (
          <div
            key={i}
            className="flex items-center gap-6 px-5 py-5 border-b border-[#333333] last:border-b-0"
          >
            <div className="w-11 h-11 rounded-full bg-[#333333] animate-pulse flex-shrink-0" />
            <div className="flex-1 space-y-2">
              <div className="h-4 w-32 bg-[#333333] rounded animate-pulse" />
              <div className="h-3 w-48 bg-[#2a2a2a] rounded animate-pulse" />
            </div>
            <div className="hidden xl:flex gap-8 flex-1">
              {Array.from({ length: 3 }).map((_, j) => (
                <div key={j} className="space-y-1.5 flex-1">
                  <div className="h-3 w-20 bg-[#333333] rounded animate-pulse" />
                  <div className="h-3 w-16 bg-[#2a2a2a] rounded animate-pulse" />
                  <div className="h-3 w-24 bg-[#2a2a2a] rounded animate-pulse" />
                </div>
              ))}
            </div>
            <div className="h-5 w-16 bg-[#333333] rounded animate-pulse" />
            <div className="h-8 w-24 bg-[#89d957]/30 rounded-[5px] animate-pulse" />
          </div>
        ))}
      </div>
    </>
  );
}

export function DynamicDedicatedPricing({
  currency = "EUR",
  popularPlanIndex = 2,
  enableDynamicPricing = true,
  context = "default",
}: DynamicDedicatedPricingProps) {
  const t = useTranslations("DedicatedHero");

  // Europe is selected by default
  const [selectedRegion, setSelectedRegion] = useState<RegionId>("europe");

  // Get the GID for the selected region
  const selectedRegionData = regions.find(r => r.id === selectedRegion);
  const currentGid = selectedRegionData?.gid || PRODUCT_GROUP_IDS.DEDICATED_SERVERS;

  const { plans, loading, error, refetch } = usePricing({
    gid: currentGid,
    currency,
    enabled: enableDynamicPricing,
    popularPlanIndex,
    context,
  });

  // Handle region change
  const handleRegionChange = (regionId: RegionId) => {
    setSelectedRegion(regionId);
  };

  // Show loading skeleton
  if (loading && plans.length === 0) {
    return (
      <section className="relative w-full bg-[#13191d] pb-20 lg:pb-32">
        <div className="w-[90%] lg:w-[85%] mx-auto container-ultrawide relative z-10">
          <TableSkeleton count={4} />
        </div>
      </section>
    );
  }

  // Show error when API fails
  if (error) {
    return (
      <section className="relative w-full bg-[#13191d] pb-20 lg:pb-32">
        <div className="w-[90%] lg:w-[85%] mx-auto container-ultrawide relative z-10">
          {/* Region buttons even on error */}
          <div className="max-w-4xl mx-auto mb-8">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 lg:gap-4 mb-3 lg:mb-4">
              {regions.slice(0, 3).map((region) => (
                <RegionButton
                  key={region.id}
                  regionId={region.id}
                  isSelected={selectedRegion === region.id}
                  onClick={() => handleRegionChange(region.id)}
                  label={t(`regions.${region.id}`)}
                />
              ))}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 lg:gap-4">
              {regions.slice(3).map((region) => (
                <RegionButton
                  key={region.id}
                  regionId={region.id}
                  isSelected={selectedRegion === region.id}
                  onClick={() => handleRegionChange(region.id)}
                  label={t(`regions.${region.id}`)}
                />
              ))}
            </div>
          </div>
          <InlinePricingError message={error} onRetry={refetch} />
        </div>
      </section>
    );
  }

  return (
    <section className="relative w-full bg-[#13191d] pb-20 lg:pb-32">
      <div className="w-[90%] lg:w-[85%] mx-auto container-ultrawide relative z-10">
        {/* ── Country/Region Buttons ── */}
        <FadeIn direction="up" delay={100} duration={600}>
          <div className="max-w-4xl mx-auto mb-8 relative z-20">
            {/* First Row - Europe, North America, Asia */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 lg:gap-4 mb-3 lg:mb-4">
              {regions.slice(0, 3).map((region) => (
                <RegionButton
                  key={region.id}
                  regionId={region.id}
                  isSelected={selectedRegion === region.id}
                  onClick={() => handleRegionChange(region.id)}
                  label={t(`regions.${region.id}`)}
                />
              ))}
            </div>

            {/* Second Row - South America, Africa, Middle East, Oceania */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 lg:gap-4">
              {regions.slice(3).map((region) => (
                <RegionButton
                  key={region.id}
                  regionId={region.id}
                  isSelected={selectedRegion === region.id}
                  onClick={() => handleRegionChange(region.id)}
                  label={t(`regions.${region.id}`)}
                />
              ))}
            </div>
          </div>
        </FadeIn>

        <FadeIn direction="up" delay={200} duration={600}>
          <div className="bg-[#1e1e1e] rounded-2xl overflow-hidden border border-[#333333] shadow-[0_4px_8px_rgba(0,0,0,0.2)]">
            {/* ── Desktop Table (xl and up) ── */}
            <div className="hidden xl:block overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-[#222222] border-b border-[#333333]">
                    <th className="text-[#89d957] text-sm font-semibold py-4 px-5 text-left uppercase tracking-wide">
                      Product
                    </th>
                    <th className="text-[#89d957] text-sm font-semibold py-4 px-4 text-left uppercase tracking-wide">
                      CPU &amp; RAM
                    </th>
                    <th className="text-[#89d957] text-sm font-semibold py-4 px-4 text-left uppercase tracking-wide">
                      Storage
                    </th>
                    <th className="text-[#89d957] text-sm font-semibold py-4 px-4 text-left uppercase tracking-wide">
                      Options
                    </th>
                    <th className="text-[#89d957] text-sm font-semibold py-4 px-4 text-left uppercase tracking-wide">
                      Features
                    </th>
                    <th className="text-[#89d957] text-sm font-semibold py-4 px-4 text-center uppercase tracking-wide">
                      Price
                    </th>
                    <th className="text-[#89d957] text-sm font-semibold py-4 px-5 text-center uppercase tracking-wide">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {plans.map((plan, index) => {
                    const cols = mapFeaturesToColumns(plan.features);
                    return (
                      <tr
                        key={plan.id || index}
                        className="border-b border-[#333333] last:border-b-0 hover:bg-[#2a2a2a] transition-colors"
                      >
                        {/* Product */}
                        <td className="py-5 px-5">
                          <div className="flex items-center gap-3 min-w-[180px]">
                            <IntelBadge />
                            <div>
                              <p className="font-bold text-sm text-white leading-tight">
                                {plan.name}
                              </p>
                            </div>
                          </div>
                        </td>
                        {/* CPU & RAM */}
                        <td className="py-5 px-4">
                          <ul className="space-y-1.5">
                            {cols.cpuRam.map((item, i) => (
                              <li
                                key={i}
                                className="flex items-center gap-2 text-xs text-gray-300"
                              >
                                <SpecIcon />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </td>
                        {/* Storage */}
                        <td className="py-5 px-4">
                          <ul className="space-y-1.5">
                            {cols.storage.map((item, i) => (
                              <li
                                key={i}
                                className="flex items-center gap-2 text-xs text-gray-300"
                              >
                                <SpecIcon />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </td>
                        {/* Options */}
                        <td className="py-5 px-4">
                          <ul className="space-y-1.5">
                            {cols.options.map((item, i) => (
                              <li
                                key={i}
                                className="flex items-center gap-2 text-xs text-gray-300"
                              >
                                <SpecIcon />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </td>
                        {/* Features */}
                        <td className="py-5 px-4">
                          <ul className="space-y-1.5">
                            {cols.highlights.map((item, i) => (
                              <li
                                key={i}
                                className="flex items-center gap-2 text-xs text-gray-300"
                              >
                                <SpecIcon />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </td>
                        {/* Price */}
                        <td className="py-5 px-4 text-center whitespace-nowrap">
                          <span className="text-2xl font-bold text-[#89d957]">
                            {plan.formattedPrice}
                          </span>
                          <span className="text-sm text-gray-500 ml-1">
                            {plan.period}
                          </span>
                        </td>
                        {/* Action */}
                        <td className="py-5 px-5 text-center">
                          <a
                            href={getCheckoutUrl(plan.pid, undefined, currency)}
                            className="inline-block bg-gradient-to-r from-[#89d957] to-[#c9e265] text-[#1a1a1a] text-xs font-bold px-5 py-2.5 rounded-[5px] hover:brightness-110 hover:shadow-[0_2px_6px_rgba(0,0,0,0.3)] transition-all duration-200 whitespace-nowrap"
                          >
                            ORDER NOW
                          </a>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* ── Mobile / Tablet Cards (below xl) ── */}
            <div className="xl:hidden divide-y divide-[#333333]">
              {plans.map((plan, index) => {
                const cols = mapFeaturesToColumns(plan.features);
                return (
                  <div key={plan.id || index} className="p-5 space-y-4 bg-[#1e1e1e]">
                    {/* Plan header */}
                    <div className="flex items-center gap-3">
                      <IntelBadge />
                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-sm text-white leading-tight">
                          {plan.name}
                        </p>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <span className="text-2xl font-bold text-[#89d957]">
                          {plan.formattedPrice}
                        </span>
                        <span className="text-sm text-gray-500 ml-1">
                          {plan.period}
                        </span>
                      </div>
                    </div>

                    {/* Specs grid */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-[11px] font-semibold text-[#89d957] uppercase tracking-wide mb-1.5">
                          CPU &amp; RAM
                        </p>
                        <ul className="space-y-1">
                          {cols.cpuRam.map((item, i) => (
                            <li
                              key={i}
                              className="flex items-center gap-1.5 text-xs text-gray-300"
                            >
                              <SpecIcon /> {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="text-[11px] font-semibold text-[#89d957] uppercase tracking-wide mb-1.5">
                          Storage
                        </p>
                        <ul className="space-y-1">
                          {cols.storage.map((item, i) => (
                            <li
                              key={i}
                              className="flex items-center gap-1.5 text-xs text-gray-300"
                            >
                              <SpecIcon /> {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="text-[11px] font-semibold text-[#89d957] uppercase tracking-wide mb-1.5">
                          Options
                        </p>
                        <ul className="space-y-1">
                          {cols.options.map((item, i) => (
                            <li
                              key={i}
                              className="flex items-center gap-1.5 text-xs text-gray-300"
                            >
                              <SpecIcon /> {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="text-[11px] font-semibold text-[#89d957] uppercase tracking-wide mb-1.5">
                          Features
                        </p>
                        <ul className="space-y-1">
                          {cols.highlights.map((item, i) => (
                            <li
                              key={i}
                              className="flex items-center gap-1.5 text-xs text-gray-300"
                            >
                              <SpecIcon /> {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Order button */}
                    <a
                      href={getCheckoutUrl(plan.pid, undefined, currency)}
                      className="block w-full text-center bg-gradient-to-r from-[#89d957] to-[#c9e265] text-[#1a1a1a] text-sm font-bold py-2.5 rounded-[5px] hover:brightness-110 hover:shadow-[0_2px_6px_rgba(0,0,0,0.3)] transition-all duration-200"
                    >
                      ORDER NOW
                    </a>
                  </div>
                );
              })}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
