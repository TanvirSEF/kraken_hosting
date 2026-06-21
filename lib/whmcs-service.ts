/**
 * WHMCS Service Layer
 * Server-side service for fetching and transforming WHMCS product data
 */

import { whmcsApi } from "./whmcs";
import {
  WHMCSProduct,
  WHMCSProductsResponse,
  WHMCSPricing,
  PricingPlan,
  ProductFeature,
  BillingCycle,
  GetProductsOptions,
  TransformOptions,
  ProductMappingConfig,
  PlanOverrideConfig,
} from "./whmcs-types";

/**
 * Product mapping configurations for each GID
 * Maps WHMCS products to frontend plan names and overrides
 * Supports context-specific mappings for different page types
 */
export const PRODUCT_MAPPINGS: Record<
  number,
  Record<string, ProductMappingConfig>
> = {
  // Shared Hosting (GID 11)
  // 100% DYNAMIC - all data (names, prices, features, descriptions) comes directly from WHMCS API
  // No hardcoded prices, no mapped values, no fallbacks - pure WHMCS data
  11: {
    // Default shared hosting (/shared-hosting page) - 100% from WHMCS
    default: {
      mapping: {},
      planOrder: ["Mini", "Starter", "Growster", "Entrepreneur"],
    },
    // Anonymous/Privacy hosting (/privacy-shared-hosting page) - 100% from WHMCS
    anonymous: {
      mapping: {},
      planOrder: ["Mini", "Starter", "Growster", "Entrepreneur"],
    },
    // WordPress hosting (/wordpress-hosting page) - 100% from WHMCS
    wordpress: {
      mapping: {},
      planOrder: ["Mini", "Starter", "Growster", "Entrepreneur"],
    },
  },
  // Linux VPS (GID 2) - 100% from WHMCS
  2: {
    default: {
      mapping: {},
    },
  },
  // Media Servers (GID 4)
  4: {
    default: {
      mapping: {
        "Media Server Starter": {
          name: "Media Starter",
          description: "Perfect entry-level media streaming server for small projects.",
          price: "€84.53",
          renewal: "Then €84.53/mo",
          saveBadge: "",
          productUrl: "https://my.krakenhosting.io/store/media-server/media-server-starter",
          features: [
            "Intel Xeon E5-2697v2 (Single)",
            "64 GB DDR4 ECC RAM",
            "1TB SSD Storage",
            "1 Gbit/s Duplex - unmetered",
            "Dedicated Resources",
            "24/7 Professional Support",
          ],
          position: 0,
        },
        "Media Server Pro": {
          name: "Media Pro",
          description: "Professional media server for growing streaming needs.",
          price: "€120.00",
          renewal: "Then €120.00/mo",
          saveBadge: "",
          productUrl: "https://my.krakenhosting.io/store/media-server/media-server-pro",
          features: [
            "Intel Xeon E5-2697v2 (Dual)",
            "128 GB DDR4 ECC RAM",
            "2TB SSD Storage",
            "1 Gbit/s Duplex - unmetered",
            "Dedicated Resources",
            "24/7 Professional Support",
          ],
          position: 1,
        },
        "Media Server Enterprise": {
          name: "Media Enterprise",
          description: "Enterprise-grade media server for high-demand streaming.",
          price: "€180.00",
          renewal: "Then €180.00/mo",
          saveBadge: "",
          productUrl: "https://my.krakenhosting.io/store/media-server/media-server-enterprise",
          features: [
            "Intel Xeon E5-2699v4 (Dual)",
            "256 GB DDR4 ECC RAM",
            "4TB SSD Storage",
            "10 Gbit/s Duplex - unmetered",
            "Dedicated Resources",
            "24/7 Priority Support",
          ],
          position: 2,
        },
        "Media Server Premium": {
          name: "Media Premium",
          description: "Premium media server with enhanced performance.",
          price: "€250.00",
          renewal: "Then €250.00/mo",
          saveBadge: "",
          productUrl: "https://my.krakenhosting.io/store/media-server/media-server-premium",
          features: [
            "Intel Xeon Gold 6248R",
            "512 GB DDR4 ECC RAM",
            "8TB SSD Storage",
            "10 Gbit/s Duplex - unmetered",
            "Dedicated Resources",
            "24/7 Priority Support",
          ],
          position: 3,
        },
        "Media Server Ultra": {
          name: "Media Ultra",
          description: "Ultra-performance media server for maximum capacity.",
          price: "€400.00",
          renewal: "Then €400.00/mo",
          saveBadge: "",
          productUrl: "https://my.krakenhosting.io/store/media-server/media-server-ultra",
          features: [
            "Intel Xeon Platinum 8280",
            "1 TB DDR4 ECC RAM",
            "16TB SSD Storage",
            "25 Gbit/s Duplex - unmetered",
            "Dedicated Resources",
            "24/7 Priority Support",
          ],
          position: 4,
        },
        "Media Server Extreme": {
          name: "Media Extreme",
          description: "Extreme performance for the most demanding media workloads.",
          price: "€650.00",
          renewal: "Then €650.00/mo",
          saveBadge: "",
          productUrl: "https://my.krakenhosting.io/store/media-server/media-server-extreme",
          features: [
            "Intel Xeon Platinum 8380",
            "2 TB DDR4 ECC RAM",
            "32TB SSD Storage",
            "40 Gbit/s Duplex - unmetered",
            "Dedicated Resources",
            "24/7 Priority Support",
          ],
          position: 5,
        },
      },
      planOrder: ["Media Starter", "Media Pro", "Media Enterprise", "Media Premium", "Media Ultra", "Media Extreme"],
    },
  },
  // Security Services (GID 9)
  9: {
    default: {
      // Keep GID 9 title/description fully dynamic from WHMCS.
      mapping: {},
      planOrder: [
        "Kraken Secure Web",
        "BitNinja",
        "Kraken Patchman",
        "Sectigo SSL Wildcard",
        "Managed Server",
        "Business VPN Plan",
      ],
    },
    security: {
      // Same behavior for security-specific context: no static title/description overrides.
      mapping: {},
      planOrder: [
        "Kraken Secure Web",
        "BitNinja",
        "Kraken Patchman",
        "Sectigo SSL Wildcard",
        "Managed Server",
        "Business VPN Plan",
      ],
    },
  },
  // VPN (GID 7)
  7: {
    default: {
      mapping: {
        "Privacy Focus VPN": {
          name: "Privacy VPN",
          description: "Secure, private VPN service with global coverage and no logging.",
          price: "€3.00",
          renewal: "Then €3.00/mo",
          saveBadge: "",
          productUrl: "https://my.krakenhosting.io/store/vpn/privacy-focus-vpn",
          features: [
            "53 Global Locations",
            "Unlimited Download",
            "OpenVPN UDP/TCP, IKEv2, L2TP/IPsec, PPTP",
            "10 Devices Allowed",
            "No Logs Policy",
            "P2P Allowed",
            "1 & 10 Gbps port servers",
          ],
          position: 0,
        },
      },
      planOrder: ["Privacy VPN"],
    },
  },
};

// Simple in-memory cache for server-side caching
const cache = new Map<string, { data: unknown; timestamp: number }>();
const CACHE_TTL = 3600 * 1000; // 1 hour in milliseconds

/**
 * Generate cache key for products
 */
function getCacheKey(gid: number, currency: string): string {
  return `products:${gid}:${currency}`;
}

/**
 * Check if cache entry is valid
 */
function isCacheValid(timestamp: number): boolean {
  return Date.now() - timestamp < CACHE_TTL;
}

/**
 * Fetch products from WHMCS API by Group ID
 */
export async function getProducts(
  gid: number,
  options: GetProductsOptions = {}
): Promise<WHMCSProduct[]> {
  const { currency = "EUR", useCache = true } = options;

  // Check cache first
  const cacheKey = getCacheKey(gid, currency);
  if (useCache) {
    const cached = cache.get(cacheKey);
    if (cached && isCacheValid(cached.timestamp)) {
      console.log(`[WHMCS Service] Cache hit for GID ${gid}`);
      return cached.data as WHMCSProduct[];
    }
  }

  try {
    const response = await whmcsApi("GetProducts", {
      gid,
      currency,
    }) as unknown as WHMCSProductsResponse;

    if (response.result !== "success") {
      throw new Error(response.message || "Failed to fetch products");
    }

    // Normalize products to always be an array
    let products: WHMCSProduct[] = [];
    if (response.products?.product) {
      products = Array.isArray(response.products.product)
        ? response.products.product
        : [response.products.product];
    }

    // Cache the results
    if (useCache) {
      cache.set(cacheKey, { data: products, timestamp: Date.now() });
    }

    return products;
  } catch (error) {
    console.error(`[WHMCS Service] Error fetching products for GID ${gid}:`, error);
    throw error;
  }
}

/**
 * Fetch a single product by ID
 */
export async function getProductById(
  pid: number,
  options: GetProductsOptions = {}
): Promise<WHMCSProduct | null> {
  const { currency = "EUR" } = options;

  try {
    const response = await whmcsApi("GetProducts", {
      pid,
      currency,
    }) as unknown as WHMCSProductsResponse;

    if (response.result !== "success" || !response.products?.product) {
      return null;
    }

    const products = Array.isArray(response.products.product)
      ? response.products.product
      : [response.products.product];

    return products[0] || null;
  } catch (error) {
    console.error(`[WHMCS Service] Error fetching product ${pid}:`, error);
    return null;
  }
}

/**
 * Parse features from WHMCS product description HTML
 * DYNAMIC PARSING: Extracts all content sections and categorizes them by type:
 * - header: Styled sections that appear BEFORE bullet features
 * - feature: Regular bullet-point features
 * - footer: Styled sections that appear AFTER bullet features
 *
 * This allows ANY styled content from WHMCS to be rendered dynamically.
 */
export function parseFeaturesFromDescription(description: string): ProductFeature[] {
  const features: ProductFeature[] = [];
  const headerSections: ProductFeature[] = [];
  const bulletFeatures: ProductFeature[] = [];
  const footerSections: ProductFeature[] = [];

  if (!description) return features;

  // Step 1: Extract all styled sections (green color #7CFF4E with font-weight:600)
  // These are "special" sections like Server Model, Bandwidth, etc.
  const styledSectionRegex = /<div[^>]*style="[^"]*(?:color:\s*#7CFF4E|font-weight:\s*600)[^"]*"[^>]*>([\s\S]*?)<\/div>/gi;
  const styledPositions: { index: number; text: string }[] = [];
  let match;

  while ((match = styledSectionRegex.exec(description)) !== null) {
    const text = match[1].replace(/<[^>]+>/g, "").trim();
    if (text && text.length > 0) {
      styledPositions.push({
        index: match.index,
        text,
      });
    }
  }

  // Step 2: Extract all bullet features (divs containing •, ✓, or ✔)
  const bulletDivRegex = /<div[^>]*>(.*?)<\/div>/gi;
  const bulletPositions: { index: number; text: string }[] = [];

  while ((match = bulletDivRegex.exec(description)) !== null) {
    const content = match[1];
    if (content.includes("•") || content.includes("✓") || content.includes("✔")) {
      const text = content
        .replace(/<span[^>]*>.*?<\/span>/gi, (spanMatch) => {
          const spanText = spanMatch.replace(/<[^>]+>/g, "").trim();
          if (spanText === "•" || spanText === "✓" || spanText === "✔" || /^•$/.test(spanText)) {
            return "";
          }
          return spanMatch;
        })
        .replace(/<[^>]+>/g, "")
        .replace(/[•✓✔]/g, "")
        .trim();

      if (text && text.length > 0 && !text.includes("Managed Hosting") && !text.startsWith("style=")) {
        bulletPositions.push({
          index: match.index,
          text,
        });
      }
    }
  }

  // Step 3: Find the first and last bullet feature positions
  const firstBulletIndex = bulletPositions.length > 0 ? bulletPositions[0].index : -1;
  const lastBulletIndex = bulletPositions.length > 0 ? bulletPositions[bulletPositions.length - 1].index : -1;

  // Step 4: Categorize styled sections based on position relative to bullets
  for (const section of styledPositions) {
    // Skip if this styled section contains bullet points (it's a container, not a section)
    if (section.text.includes("•") || section.text.includes("✓") || section.text.includes("✔")) {
      continue;
    }

    const feature: ProductFeature = {
      value: section.text,
      type: section.index < firstBulletIndex ? "header" : "footer",
    };

    if (section.index < firstBulletIndex) {
      headerSections.push(feature);
    } else if (section.index > lastBulletIndex) {
      footerSections.push(feature);
    }
  }

  // Step 5: Add bullet features
  for (const bullet of bulletPositions) {
    bulletFeatures.push({
      value: bullet.text,
      type: "feature",
    });
  }

  // If no bullet features found via div parsing, try alternative formats
  if (bulletFeatures.length === 0) {
    // Format 1: Parse list-info divs
    const listInfoRegex = /<div[^>]*class=["']list-info["'][^>]*>(.*?)<\/div>/gi;
    while ((match = listInfoRegex.exec(description)) !== null) {
      const content = match[1];
      const specMatch = content.match(/<span[^>]*class=["']spec["'][^>]*>(.*?)<\/span>/i);
      const spec = specMatch ? specMatch[1].trim() : undefined;

      const valueMatches = content.match(/<span[^>]*>(.*?)<\/span>/gi);
      if (valueMatches && valueMatches.length > 0) {
        const lastSpan = valueMatches[valueMatches.length - 1];
        const valueMatch = lastSpan.match(/<span[^>]*>(.*?)<\/span>/i);
        const value = valueMatch ? valueMatch[1].trim() : "";

        if (value) {
          bulletFeatures.push({
            spec,
            value,
            icon: spec ? getIconForSpec(spec) : undefined,
            type: "feature",
          });
        }
      }
    }

    // Format 2: Parse <li> elements
    if (bulletFeatures.length === 0) {
      const liRegex = /<li[^>]*>(.*?)<\/li>/gi;
      while ((match = liRegex.exec(description)) !== null) {
        const text = match[1].replace(/<[^>]+>/g, "").trim();
        if (text) {
          bulletFeatures.push({ value: text, type: "feature" });
        }
      }
    }

    // Format 3: Plain text with line breaks
    if (bulletFeatures.length === 0) {
      const lines = description
        .replace(/<br\s*\/?>/gi, "\n")
        .replace(/<[^>]+>/g, "")
        .split("\n")
        .map(line => line.trim())
        .filter(line => line.length > 0);

      for (const line of lines) {
        if (line && !line.startsWith("style") && !line.includes("text-align")) {
          bulletFeatures.push({ value: line, type: "feature" });
        }
      }
    }
  }

  // Combine all sections in order: headers, features, footers
  features.push(...headerSections, ...bulletFeatures, ...footerSections);

  return features;
}

/**
 * Get icon class or identifier for a spec type
 */
function getIconForSpec(spec: string): string {
  const specLower = spec.toLowerCase();

  if (specLower.includes("ram") || specLower.includes("memory")) return "ram";
  if (specLower.includes("disk") || specLower.includes("storage") || specLower.includes("ssd") || specLower.includes("nvme")) return "disk";
  if (specLower.includes("cpu") || specLower.includes("core") || specLower.includes("vcore")) return "cpu";
  if (specLower.includes("bandwidth") || specLower.includes("traffic")) return "bandwidth";
  if (specLower.includes("ip")) return "ip";
  if (specLower.includes("ssl")) return "ssl";
  if (specLower.includes("backup")) return "backup";

  return "check";
}

/**
 * Format price with currency prefix/suffix
 * Smart formatting: if prefix contains currency symbol, skip redundant suffix
 */
function formatPrice(price: string, pricing: WHMCSPricing): string {
  const numPrice = parseFloat(price);
  if (isNaN(numPrice) || numPrice === 0) return "Free";

  // Format to 2 decimal places if needed
  const formatted = numPrice % 1 === 0 ? numPrice.toString() : numPrice.toFixed(2);

  // Ensure prefix and suffix exist with defaults
  const prefix = pricing.prefix || "€";
  const suffix = pricing.suffix || "";

  // Skip suffix if it's redundant (e.g., "EUR" when prefix is "€")
  // Common currency codes to skip when symbol is present
  const currencyCodes = ["EUR", "USD", "GBP", "SEK", "NOK", "DKK"];
  const hasSymbol = /[€$£¥]/.test(prefix);
  const shouldSkipSuffix = hasSymbol && currencyCodes.includes(suffix.toUpperCase());

  return `${prefix}${formatted}${shouldSkipSuffix ? "" : suffix}`.trim();
}


/**
 * Convert WHMCS HTML description into readable plain text.
 * Keeps spacing between blocks so list-style descriptions do not merge.
 */
function toPlainDescription(description: string): string {
  if (!description) return "";

  return description
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/<\/(div|p|li|ul|ol|h1|h2|h3|h4|h5|h6)>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Transform WHMCS product to UI PricingPlan format
 */
export function transformToPricingPlan(
  product: WHMCSProduct,
  currency: string = "EUR",
  options: TransformOptions = {}
): PricingPlan {
  const { popularPlanIndex = -1, isPopular: forcePopular = false } = options;

  const pricing = product.pricing?.[currency] || product.pricing?.["USD"];

  if (!pricing) {
    console.error(`[transformToPricingPlan] No pricing found for product ${product.pid} in currency ${currency}`, {
      productId: product.pid,
      productName: product.name,
      availableCurrencies: product.pricing ? Object.keys(product.pricing) : [],
      requestedCurrency: currency,
    });
    throw new Error(`No pricing found for product ${product.pid} (${product.name}) in currency ${currency}`);
  }

  // Validate pricing has required fields
  if (!pricing.monthly && !pricing.annually) {
    console.error(`[transformToPricingPlan] Pricing data incomplete for product ${product.pid}`, {
      productId: product.pid,
      productName: product.name,
      pricing,
    });
    throw new Error(`Pricing data incomplete for product ${product.pid} (${product.name}): missing monthly and annually prices`);
  }

  // Parse features from description
  const rawFeatures = parseFeaturesFromDescription(product.description);
  // Only include "feature" type items in the features array (for bullet-point display)
  // Header and footer sections are kept in rawFeatures for separate rendering
  const features = rawFeatures
    .filter((f) => f.type === "feature" || !f.type)
    .map((f) => (f.spec ? `${f.spec} ${f.value}` : f.value)
      .replace(/^[\s•✓✔\-]\s*/g, "")
      .replace(/\s+/g, " ")
      .trim())
    .filter((s) => s.length > 0);
  const plainDescription = toPlainDescription(product.description);

  // Build billing cycles
  const billingCycles: BillingCycle[] = [];
  const cycles = [
    { key: "monthly", label: "/month" },
    { key: "quarterly", label: "/quarter" },
    { key: "semiannually", label: "/6 months" },
    { key: "annually", label: "/year" },
    { key: "biennially", label: "/2 years" },
    { key: "triennially", label: "/3 years" },
  ];

  for (const cycle of cycles) {
    const price = pricing[cycle.key as keyof WHMCSPricing];
    if (price && parseFloat(price) > 0) {
      billingCycles.push({
        cycle: cycle.key,
        price,
        formattedPrice: formatPrice(price, pricing),
      });
    }
  }

  // Use pricing directly from WHMCS API - no hardcoded values
  const monthlyPrice = pricing.monthly;
  const annualPrice = pricing.annually;
  
  // Default to monthly display
  const displayPrice = monthlyPrice;
  const displayPeriod = "/month";

  // Calculate save badge based on API data only
  let saveBadge = "";
  const monthlyNum = parseFloat(monthlyPrice || "0");
  const annualNum = parseFloat(annualPrice || "0");
  if (monthlyNum > 0 && annualNum > 0) {
    const regularAnnualCost = monthlyNum * 12;
    if (annualNum < regularAnnualCost) {
      const savingsPercent = Math.round(((regularAnnualCost - annualNum) / regularAnnualCost) * 100);
      if (savingsPercent > 0) {
        saveBadge = `You save ${savingsPercent}%`;
      }
    }
  }

  // Determine if this plan is popular
  const isPopular = forcePopular || parseInt(product.pid) === popularPlanIndex;

  return {
    id: `product_${product.pid}`,
    pid: parseInt(product.pid),
    name: product.name,
    description: plainDescription || product.name,
    price: displayPrice,
    formattedPrice: formatPrice(displayPrice, pricing),
    period: displayPeriod,
    features: features.length > 0 ? features : ["Managed Server", "24/7 Support"],
    rawFeatures,
    isPopular,
    saveBadge,
    productUrl: product.product_url,
    billingCycles,
    monthlyPrice,
    monthlyFormattedPrice: formatPrice(monthlyPrice, pricing),
    annualPrice,
    annualFormattedPrice: formatPrice(annualPrice, pricing),
    renewalPrice: parseFloat(monthlyPrice || "0"),
    renewal: `Then ${formatPrice(monthlyPrice, pricing)}/mo.`,
    save_badge: saveBadge,
  };
}

/**
 * Apply product mapping configuration to transform plans
 * Supports context-specific mappings (e.g., "default", "anonymous", "privacy")
 */
export function applyProductMapping(
  plans: PricingPlan[],
  gid: number,
  currency: string,
  context: string = "default"
): PricingPlan[] {
  const gidMappings = PRODUCT_MAPPINGS[gid];
  if (!gidMappings) {
    return plans;
  }

  // Get context-specific mapping or fall back to default
  const mapping = gidMappings[context] || gidMappings["default"];
  if (!mapping) {
    return plans;
  }

  const mappedPlans: PricingPlan[] = [];

  // Map existing plans
  for (const plan of plans) {
    const override = mapping.mapping[plan.name] || mapping.mapping[plan.pid.toString()];
    
    if (override) {
      const mappedPlan: PricingPlan = {
        ...plan,
        name: override.name || plan.name,
        description: override.description || plan.description,
        price: override.price?.replace(/[^0-9.,]/g, "") || plan.price,
        formattedPrice: override.price || plan.formattedPrice,
        renewal: override.renewal || plan.renewal,
        saveBadge: override.saveBadge || plan.saveBadge,
        save_badge: override.saveBadge || plan.save_badge,
        features: override.features || plan.features,
        isPopular: override.isPopular !== undefined ? override.isPopular : plan.isPopular,
        productUrl: override.productUrl || plan.productUrl,
      };

      mappedPlans.push(mappedPlan);
    } else {
      mappedPlans.push(plan);
    }
  }

  // Add additional plans (like Kraken)
  if (mapping.additionalPlans) {
    for (const additionalPlan of mapping.additionalPlans) {
      // Check if plan already exists
      const exists = mappedPlans.some(p => p.name === additionalPlan.name);
      if (!exists) {
        mappedPlans.push(additionalPlan);
      }
    }
  }

  // Sort by plan order if specified
  if (mapping.planOrder) {
    // Normalize planOrder for case-insensitive comparison
    const normalizedOrder = mapping.planOrder.map((name, index) => ({
      name: name.toLowerCase().trim(),
      originalIndex: index,
    }));

    mappedPlans.sort((a, b) => {
      const normalizedA = a.name.toLowerCase().trim();
      const normalizedB = b.name.toLowerCase().trim();
      const indexA = normalizedOrder.findIndex((item) => item.name === normalizedA);
      const indexB = normalizedOrder.findIndex((item) => item.name === normalizedB);
      if (indexA === -1 && indexB === -1) return 0;
      if (indexA === -1) return 1;
      if (indexB === -1) return -1;
      return indexA - indexB;
    });
  }

  return mappedPlans;
}

/**
 * Get transformed pricing plans for a product group
 * Applies product mapping if available
 */
export async function getPricingPlans(
  gid: number,
  options: GetProductsOptions & TransformOptions = {}
): Promise<PricingPlan[]> {
  const { currency = "EUR", popularPlanIndex = -1 } = options;

  const products = await getProducts(gid, { currency });

  const plans = products.map((product, index) =>
    transformToPricingPlan(product, currency, {
      popularPlanIndex,
      isPopular: index === popularPlanIndex,
    })
  );

  // Apply product mapping configuration
  return applyProductMapping(plans, gid, currency);
}

/**
 * Clear the products cache
 */
export function clearProductsCache(): void {
  cache.clear();
  console.log("[WHMCS Service] Cache cleared");
}

/**
 * Get cache statistics
 */
export function getCacheStats(): { size: number; keys: string[] } {
  return {
    size: cache.size,
    keys: Array.from(cache.keys()),
  };
}
