/**
 * WHMCS API Types
 * TypeScript interfaces for WHMCS API responses and UI data structures
 */

// Product Group IDs mapping
export const PRODUCT_GROUP_IDS = {
  PRIVACY_SHARED_HOSTING: 1,
  LINUX_VPS: 2,
  DEDICATED_SERVERS: 3, // Europe
  DEDICATED_NORTH_AMERICA: 12,
  DEDICATED_ASIA: 13,
  DEDICATED_SOUTH_AMERICA: 14,
  DEDICATED_AFRICA: 15,
  DEDICATED_MIDDLE_EAST: 16,
  DEDICATED_OCEANIA: 17,
  MEDIA_SERVERS: 4,
  WINDOWS_VPS: 5,
  PLESK_VPS: 6,
  VPN: 7,
  SHARED_HOSTING_ALT: 8,
  SECURITY_SERVICES: 9,
  SHARED_HOSTING: 11,
} as const;

export type ProductGroupId = typeof PRODUCT_GROUP_IDS[keyof typeof PRODUCT_GROUP_IDS];

// WHMCS API Response Types
export interface WHMCSProduct {
  pid: string;
  gid: string;
  type: string;
  name: string;
  slug?: string;
  product_url?: string;
  description: string;
  module?: string;
  paytype?: string;
  pricing: WHMCSPricingMap;
  [key: string]: string | number | boolean | object | undefined;
}

export interface WHMCSPricingMap {
  [currency: string]: WHMCSPricing;
}

export interface WHMCSPricing {
  prefix: string;
  suffix: string;
  msetupfee: string;
  qsetupfee: string;
  ssetupfee: string;
  asetupfee: string;
  bsetupfee: string;
  tsetupfee: string;
  monthly: string;
  quarterly: string;
  semiannually: string;
  annually: string;
  biennially: string;
  triennially: string;
}

export interface WHMCSProductsResponse {
  result: string;
  totalresults: number;
  products?: {
    product: WHMCSProduct[] | WHMCSProduct;
  };
  message?: string;
}

// UI Data Types
export type FeatureSectionType = "header" | "feature" | "footer";

export interface ProductFeature {
  icon?: string;
  spec?: string;
  value: string;
  /** Section type: header (before features), feature (bullet point), footer (after features) */
  type?: FeatureSectionType;
}

export interface BillingCycle {
  cycle: string;
  price: string;
  formattedPrice: string;
}

export interface PricingPlan {
  id: string;
  pid: number;
  name: string;
  description: string;
  price: string;
  formattedPrice: string;
  period: string;
  originalPrice?: string;
  originalFormattedPrice?: string;
  features: string[];
  rawFeatures?: ProductFeature[];
  isPopular: boolean;
  saveBadge?: string;
  productUrl?: string;
  billingCycles: BillingCycle[];
  renewalPrice?: number;
  // Monthly and yearly pricing from API
  monthlyPrice?: string;
  monthlyFormattedPrice?: string;
  annualPrice?: string;
  annualFormattedPrice?: string;
  // Legacy compatibility fields
  renewal?: string;
  save_badge?: string;
}

// Hook Types
export interface UsePricingOptions {
  gid: number;
  currency?: string;
  transform?: boolean;
  enabled?: boolean;
  popularPlanIndex?: number;
  /** Context for product mapping (e.g., "default", "anonymous", "privacy") */
  context?: string;
}

export interface UsePricingReturn {
  plans: PricingPlan[];
  products: WHMCSProduct[];
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

// Service Types
export interface GetProductsOptions {
  currency?: string;
  useCache?: boolean;
}

export interface TransformOptions {
  currency?: string;
  popularPlanIndex?: number;
  isPopular?: boolean;
}

// API Route Types
export interface ProductsApiRequest {
  gid: number;
  currency?: string;
  transform?: boolean;
  popular?: number;
}

export interface ProductsApiResponse {
  success: boolean;
  data?: PricingPlan[];
  products?: WHMCSProduct[];
  error?: string;
  cached?: boolean;
  isConfigError?: boolean;
  isConnectionError?: boolean;
  isIPWhitelistError?: boolean;
}

// Product Mapping Types
export interface ProductMappingConfig {
  /** Map WHMCS product ID or name to frontend plan configuration */
  mapping: Record<string, PlanOverrideConfig>;
  /** Plans to add that don't exist in WHMCS (e.g., Kraken) */
  additionalPlans?: PricingPlan[];
  /** Order of plans in the UI */
  planOrder?: string[];
}

export interface PlanOverrideConfig {
  /** Override the plan name */
  name?: string;
  /** Override the description */
  description?: string;
  /** Override the price display (e.g., "€0.9") */
  price?: string;
  /** Override the renewal text */
  renewal?: string;
  /** Override the save badge */
  saveBadge?: string;
  /** Override features list */
  features?: string[];
  /** Whether this plan is popular */
  isPopular?: boolean;
  /** Position in the grid (0-indexed) */
  position?: number;
  /** Override the product/order URL */
  productUrl?: string;
}

/** Context-specific mapping key for different page types using the same GID */
export type MappingContext =
  | "default"
  | "privacy"
  | "anonymous"
  | "wordpress"
  | "vps-linux"
  | "vps-windows"
  | "vps-plesk"
  | "security";

// Component Prop Types
export interface DynamicPricingGridProps {
  gid: number;
  currency?: string;
  popularPlanIndex?: number;
  showLoading?: boolean;
  className?: string;
  onError?: (error: string) => void;
}

export interface PricingSkeletonProps {
  count?: number;
  className?: string;
}

export interface PricingErrorProps {
  message: string;
  onRetry?: () => void;
  showFallback?: boolean;
}

// Domain Search Types
export interface DomainSearchResult {
  domain: string;
  available: boolean;
  message?: string;
  price?: string;
  currency?: string;
}

export interface DomainSearchResponse {
  success: boolean;
  results?: DomainSearchResult[];
  error?: string;
  isConfigError?: boolean;
  isConnectionError?: boolean;
}

export interface UseDomainSearchReturn {
  results: DomainSearchResult[] | null;
  loading: boolean;
  error: string | null;
  search: (domain: string) => Promise<void>;
  reset: () => void;
}
