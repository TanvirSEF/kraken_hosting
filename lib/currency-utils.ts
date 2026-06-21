/**
 * Currency Utilities
 * Handles currency persistence, conversion, and WHMCS cart URL generation
 * 
 * This module ensures currency consistency across the entire purchase flow:
 * - Product pages display prices in the selected currency
 * - Cart URLs include the currency parameter
 * - Currency selection persists in session/localStorage
 */

// WHMCS Currency ID mapping
// These IDs correspond to the currency IDs configured in WHMCS
// IMPORTANT: These IDs must match the actual WHMCS currency configuration
// Verified from WHMCS store currency selector:
// - USD = 1 (default)
// - EUR = 3
// - SEK = 4
export const WHMCS_CURRENCY_IDS: Record<string, number> = {
  USD: 1,  // US Dollar (default in WHMCS)
  EUR: 3,  // Euro
  SEK: 4,  // Swedish Krona
  // Note: GBP is not configured in WHMCS - removed to prevent errors
};

// Currency symbols for display
export const CURRENCY_SYMBOLS: Record<string, string> = {
  USD: "$",
  EUR: "€",
  SEK: "kr",
};

// Default currency for the application
export const DEFAULT_CURRENCY = "EUR";

// Storage key for persisting currency selection
const CURRENCY_STORAGE_KEY = "krakenhosting_currency";

/**
 * Get the currently selected currency from storage
 * Returns the default currency (EUR) if none is set
 */
export function getStoredCurrency(): string {
  if (typeof window === "undefined") {
    return DEFAULT_CURRENCY;
  }
  
  try {
    const stored = sessionStorage.getItem(CURRENCY_STORAGE_KEY) || 
                   localStorage.getItem(CURRENCY_STORAGE_KEY);
    
    if (stored && Object.keys(WHMCS_CURRENCY_IDS).includes(stored)) {
      return stored;
    }
  } catch (error) {
    console.warn("[Currency] Error reading stored currency:", error);
  }
  
  return DEFAULT_CURRENCY;
}

/**
 * Store the selected currency in session and local storage
 * This ensures the currency persists across page refreshes and sessions
 */
export function setStoredCurrency(currency: string): void {
  if (typeof window === "undefined") {
    return;
  }
  
  if (!Object.keys(WHMCS_CURRENCY_IDS).includes(currency)) {
    console.warn(`[Currency] Invalid currency: ${currency}`);
    return;
  }
  
  try {
    sessionStorage.setItem(CURRENCY_STORAGE_KEY, currency);
    localStorage.setItem(CURRENCY_STORAGE_KEY, currency);
  } catch (error) {
    console.warn("[Currency] Error storing currency:", error);
  }
}

/**
 * Get the WHMCS currency ID for a given currency code
 */
export function getWhmcsCurrencyId(currency: string): number {
  const id = WHMCS_CURRENCY_IDS[currency];
  if (id === undefined) {
    console.warn(`[Currency] Unknown currency: ${currency}, defaulting to EUR`);
    return WHMCS_CURRENCY_IDS[DEFAULT_CURRENCY];
  }
  return id;
}

/**
 * Get the currency symbol for a given currency code
 */
export function getCurrencySymbol(currency: string): string {
  return CURRENCY_SYMBOLS[currency] || currency;
}

/**
 * WHMCS Cart URL base
 */
export const WHMCS_CART_URL = "https://my.krakenhosting.io/cart.php";

/**
 * Billing cycle types
 */
export type BillingCycle = "monthly" | "quarterly" | "semiannually" | "annually" | "biennially" | "triennially";

/**
 * Billing cycle display labels
 */
export const BILLING_CYCLE_LABELS: Record<BillingCycle, string> = {
  monthly: "Monthly",
  quarterly: "Quarterly",
  semiannually: "Semiannually",
  annually: "Annually",
  biennially: "Biennially",
  triennially: "Triennially",
};

/**
 * Billing cycle period suffixes for display (e.g., /month, /year)
 */
export const BILLING_CYCLE_PERIODS: Record<BillingCycle, string> = {
  monthly: "month",
  quarterly: "quarter",
  semiannually: "6 months",
  annually: "year",
  biennially: "2 years",
  triennially: "3 years",
};

/**
 * Generate a WHMCS cart URL with currency parameter
 * This ensures the cart displays prices in the same currency as the product page
 *
 * @param pid - Product ID
 * @param currency - Currency code (EUR, USD, GBP, etc.)
 * @param billingCycle - Optional billing cycle (monthly, annually, etc.)
 * @returns Full cart URL with currency parameter
 */
export function getCartUrlWithCurrency(
  pid: number,
  currency: string = DEFAULT_CURRENCY,
  billingCycle?: BillingCycle
): string {
  const currencyId = getWhmcsCurrencyId(currency);
  let url = `${WHMCS_CART_URL}?a=add&pid=${pid}&currency=${currencyId}`;

  // Add billing cycle parameter if specified
  if (billingCycle) {
    url += `&billingcycle=${billingCycle}`;
  }

  return url;
}

/**
 * Generate a WHMCS product URL with currency parameter
 * For use with product detail pages in WHMCS client area
 * 
 * @param productUrl - Original product URL
 * @param currency - Currency code (EUR, USD, GBP, etc.)
 * @returns Product URL with currency parameter appended
 */
export function getProductUrlWithCurrency(
  productUrl: string | undefined, 
  currency: string = DEFAULT_CURRENCY
): string {
  if (!productUrl) {
    return "#";
  }
  
  // If the URL already has a currency parameter, don't add another
  if (productUrl.includes("currency=")) {
    return productUrl;
  }
  
  const currencyId = getWhmcsCurrencyId(currency);
  const separator = productUrl.includes("?") ? "&" : "?";
  return `${productUrl}${separator}currency=${currencyId}`;
}

/**
 * Generate a direct cart URL or use the provided product URL with currency
 * This is the main function to use for "Order now" buttons
 *
 * @param pid - Product ID
 * @param productUrl - Optional product URL (if different from direct cart)
 * @param currency - Currency code (EUR, USD, GBP, etc.)
 * @param billingCycle - Optional billing cycle (monthly, annually, etc.)
 * @returns URL with currency parameter
 */
export function getCheckoutUrl(
  pid: number,
  productUrl?: string,
  currency: string = DEFAULT_CURRENCY,
  billingCycle?: BillingCycle
): string {
  // If a specific product URL is provided (e.g., for landing pages), use it
  if (productUrl) {
    return getProductUrlWithCurrency(productUrl, currency);
  }

  // Otherwise, generate a direct cart URL with billing cycle
  return getCartUrlWithCurrency(pid, currency, billingCycle);
}

/**
 * Hook-like function to get currency utilities with current currency
 * Can be used in components that need consistent currency handling
 */
export function useCurrencyUtils(baseCurrency: string = DEFAULT_CURRENCY) {
  const currency = baseCurrency || getStoredCurrency();
  
  return {
    currency,
    currencyId: getWhmcsCurrencyId(currency),
    symbol: getCurrencySymbol(currency),
    getCartUrl: (pid: number) => getCartUrlWithCurrency(pid, currency),
    getProductUrl: (url: string | undefined) => getProductUrlWithCurrency(url, currency),
    getCheckoutUrl: (pid: number, productUrl?: string) => getCheckoutUrl(pid, productUrl, currency),
    setCurrency: (newCurrency: string) => {
      setStoredCurrency(newCurrency);
    },
  };
}
