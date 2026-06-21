# Dynamic Pricing Integration Prompt Template

Use this template to implement dynamic pricing systems with API integration, product mapping, and order page redirection for web applications.

---

## Context

**Project:** Kraken Hosting  
**Framework:** Next.js 14+ with TypeScript  
**Pricing API:** WHMCS (Web Host Manager Complete Solution)  
**API Endpoint:** `https://my.krakenhosting.io/includes/api.php`  
**Authentication:** Admin Username/Password  
**Target Pages:** Shared Hosting, VPS, Dedicated Servers, Media Servers, VPN  
**Product Group IDs (GIDs):**
- GID 1: Shared Hosting
- GID 2: Linux VPS
- GID 3: Dedicated Servers
- GID 4: Media Servers
- GID 5: Windows VPS
- GID 6: Plesk VPS
- GID 7: VPN
- GID 8: Shared Hosting Alt

---

## Implementation Requirements

### 1. API Integration Layer

**Objective:** Create a server-side service to fetch real-time product data from the WHMCS API.

**Requirements:**
- [ ] Create service file at `lib/whmcs-service.ts`
- [ ] Implement authentication using WHMCS Admin Username/Password
- [ ] Add server-side caching with TTL (e.g., 1 hour)
- [ ] Handle API response normalization (array vs single object)
- [ ] Implement error handling with meaningful messages

**Key Functions to Implement:**
```typescript
// Fetch products by Group ID
async function getProducts(gid: number, options?: { currency?: string; useCache?: boolean }): Promise<WHMCSProduct[]>

// Transform API product to UI format
function transformToPricingPlan(product: WHMCSProduct, currency: string): PricingPlan

// Parse features from API description (if HTML)
function parseFeaturesFromDescription(description: string): ProductFeature[]
```

**WHMCS API Authentication:**
The WHMCS API uses Admin Credentials authentication (legacy method):
```
POST https://my.krakenhosting.io/includes/api.php
Content-Type: application/x-www-form-urlencoded

action=GetProducts
username=YOUR_ADMIN_USERNAME
password=YOUR_ADMIN_PASSWORD
gid=1
responsetype=json
```

**Environment Variables Needed:**
```bash
# WHMCS API Configuration
WHMCS_API_URL=https://my.krakenhosting.io/includes/api.php
WHMCS_API_USERNAME=your_admin_username
WHMCS_API_PASSWORD=your_admin_password
WHMCS_CACHE_TTL=3600
```

**Important: IP Whitelisting**
WHMCS requires IP whitelisting for API access. Ensure your server IPs are added:
1. Log into WHMCS Admin: `https://my.krakenhosting.io/admin/`
2. Navigate to: **Setup → General Settings → Security**
3. Find: **API IP Access Restriction**
4. Add your server IP addresses (including Cloudflare IPs if using Cloudflare)

---

### 2. Product Name Mapping

**Objective:** Map API product names to user-friendly frontend display names.

**Requirements:**
- [ ] Define `PRODUCT_MAPPINGS` configuration in service file
- [ ] Support context-specific mappings (e.g., "default", "anonymous", "premium")
- [ ] Map product descriptions, features, and pricing displays
- [ ] Support additional plans not in API (e.g., enterprise tiers)
- [ ] Define plan ordering for consistent display

**WHMCS Product Mapping Structure:**
```typescript
export const PRODUCT_MAPPINGS: Record<number, Record<string, ProductMappingConfig>> = {
  // GID 1: Shared Hosting
  1: {
    default: {
      mapping: {
        "Basic Plan": {
          name: "Shared Starter",
          description: "The ideal starting point into your digital journey",
          price: "€0.9",
          renewal: "Then €6.99/mo.",
          saveBadge: "You save 75%",
          productUrl: "https://my.krakenhosting.io/store/shared-hosting/shared-starter",
          features: ["Free domain", "1 website", "50 GB SSD storage", ...],
          position: 0,
        },
        "Superior Plan": { ... },
        "Ultimate Plan": { ... },
      },
      additionalPlans: [
        // Plans not in WHMCS (e.g., Kraken tier)
        {
          id: "kraken_plan",
          pid: 999,
          name: "Kraken",
          description: "Unrivaled power for elite projects",
          price: "75",
          formattedPrice: "€75",
          period: "/year",
          features: [...],
          isPopular: true,
          productUrl: "https://my.krakenhosting.io/store/shared-hosting/kraken",
        },
      ],
      planOrder: ["Shared Starter", "Growster", "Entrepreneur", "Kraken"],
    },
    // Context-specific mapping for anonymous/privacy hosting
    anonymous: {
      mapping: {
        "Basic Plan": {
          name: "Kraken Starter",
          description: "Entry-level anonymity for those who value privacy",
          price: "€99",
          productUrl: "https://my.krakenhosting.io/store/offshore-shared-hosting/kraken-starter",
          features: [...],
        },
      },
      planOrder: ["Kraken Starter", "Kraken Grow", "Kraken Bigger"],
    },
  },
  // GID 2: Linux VPS
  2: {
    default: {
      mapping: {
        "VPS Standard": { name: "VPS Basic", ... },
        "VPS Pro": { name: "VPS Business", ... },
        "VPS Premium": { name: "VPS Growster", ... },
      },
      additionalPlans: [
        { name: "VPS Kraken one", ... },
      ],
      planOrder: ["VPS Basic", "VPS Business", "VPS Growster", "VPS Kraken one"],
    },
  },
};
```

**WHMCS Product Name Mapping Notes:**

The actual WHMCS product names that need mapping are:
- **GID 1 (Shared Hosting):** "Basic Plan", "Superior Plan", "Ultimate Plan"
- **GID 2 (Linux VPS):** "VPS Standard", "VPS Pro", "VPS Premium"
- **GID 4 (Media Servers):** "Media Server Starter", "Media Server Pro", "Media Server Enterprise", "Media Server Premium", "Media Server Ultra", "Media Server Extreme"
- **GID 7 (VPN):** "Privacy Focus VPN"

**Implementation Checklist:**
- [ ] Add `productUrl` to mapping for order button redirection
- [ ] Add `PlanOverrideConfig` type with `productUrl` field
- [ ] Update `applyProductMapping()` to preserve `productUrl`
- [ ] Define fallback URLs in component for when API fails
- [ ] Verify actual WHMCS product names match mapping keys

---

### 3. Pricing Transformations

**Objective:** Handle custom pricing displays and transformations.

**Requirements:**
- [ ] Format prices with currency prefix/suffix
- [ ] Calculate savings percentages for badges
- [ ] Support multiple billing cycles (monthly, annual, etc.)
- [ ] Handle free/trial pricing scenarios
- [ ] Transform API prices to display prices (e.g., annual → monthly equivalent)

**Transformations to Implement:**
```typescript
// Format price with currency
function formatPrice(price: string, pricing: PricingData): string

// Calculate savings badge
function calculateSavings(pricing: PricingData): string | undefined

// Transform billing cycles
function buildBillingCycles(pricing: PricingData): BillingCycle[]

// Determine display price (prefer annual, fallback to monthly)
function determineDisplayPrice(pricing: PricingData): { price: string; period: string }
```

---

### 4. Fallback Mechanisms

**Objective:** Ensure pricing displays even when API calls fail.

**Fallback Hierarchy:**
```
1. API Data (real-time)
   ↓ Success
   Display dynamic pricing
   ↓ Error
2. Cached Data (stale)
   ↓ Cache available
   Display cached pricing with warning
   ↓ No cache
3. Static Fallback Data
   ↓ Fallback defined
   Display static pricing from translations
   ↓ No fallback
4. Error State
   Display error message with retry option
```

**Requirements:**
- [ ] Implement fallback plans from translation files
- [ ] Add `isUsingFallback` flag to hook return value
- [ ] Display warning banner when using cached/stale data
- [ ] Ensure fallback plans include all required fields (especially `productUrl`)
- [ ] Add retry functionality for failed API calls

**Fallback Plan Structure:**
```typescript
const fallbackPlans = [
  {
    id: "fallback_1",
    pid: 901,
    name: "[Plan Name]",
    description: "[Description]",
    price: "[Price]",
    formattedPrice: "[Formatted Price]",
    period: "/month",
    features: ["Feature 1", "Feature 2"],
    isPopular: false,
    saveBadge: "[Badge Text]",
    productUrl: "[Order URL]", // Critical for order buttons
    billingCycles: [],
  },
];
```

---

### 5. Order Page Redirection

**Objective:** Ensure "Order Now" buttons redirect to correct product ordering pages.

**Requirements:**
- [ ] Include `productUrl` in all pricing plan objects
- [ ] Use `<a>` tags with `href={plan.productUrl}` for order buttons
- [ ] Define product URLs in mapping configuration
- [ ] Define fallback URLs in component for API failure scenarios
- [ ] Open order pages in same tab (standard) or new tab (if external)

**Implementation Pattern:**
```typescript
// In mapping configuration
"[API Product Name]": {
  name: "[Display Name]",
  productUrl: "https://billing.example.com/order/[product-slug]",
  // ... other fields
}

// In component
<a
  href={plan.productUrl || "#"}
  className="order-button-classes"
>
  {uiText.order_now}
</a>
```

**URL Patterns by Scenario:**
- **WHMCS:** `https://my.krakenhosting.io/store/[group]/[product-slug]`
  - Example: `https://my.krakenhosting.io/store/shared-hosting/shared-starter`
  - Example: `https://my.krakenhosting.io/store/linux-vps/vps-basic`
  - Example: `https://my.krakenhosting.io/store/offshore-shared-hosting/kraken-starter`
- **Stripe:** `https://buy.stripe.com/[payment-link]`
- **Paddle:** `https://checkout.paddle.com/[product-id]`
- **Custom:** Define based on your billing system

---

### 6. Backward Compatibility

**Objective:** Maintain existing static content while adding dynamic functionality.

**Requirements:**
- [ ] Make dynamic pricing opt-in via `enableDynamicPricing` prop
- [ ] Preserve existing component props and behavior
- [ ] Support both static and dynamic data simultaneously
- [ ] Ensure existing tests continue to pass
- [ ] Maintain existing styling and CSS classes

**Implementation Pattern:**
```typescript
interface PricingComponentProps {
  // Existing props
  title?: string;
  subtitle?: string;
  plans?: PricingPlan[]; // Static plans
  
  // New dynamic pricing props
  whmcsGid?: number;
  whmcsCurrency?: string;
  enableDynamicPricing?: boolean;
  context?: string; // For context-specific mappings
}

// Usage
<PricingComponent
  title="Our Plans"
  plans={staticPlans} // Fallback data
  whmcsGid={1}
  enableDynamicPricing={true}
  context="default"
/>
```

---

### 7. Loading States, Error States & Caching

**Objective:** Provide smooth UX during data fetching and error scenarios.

**Loading State:**
- [ ] Create `PricingSkeleton` component matching card layout
- [ ] Show skeleton during initial load
- [ ] Maintain page structure while loading
- [ ] Use consistent animation/transition patterns

**Error State:**
- [ ] Create `PricingError` component with retry button
- [ ] Display user-friendly error message
- [ ] Show fallback data if available (don't block UI)
- [ ] Log errors to console/monitoring service

**Caching Strategy:**
- [ ] Implement server-side caching (Map with TTL)
- [ ] Cache key format: `products:{gid}:{currency}`
- [ ] Default TTL: 1 hour (3600000ms)
- [ ] Provide cache clear function for admin use
- [ ] Log cache hits/misses for debugging

**Implementation:**
```typescript
// Server-side cache
const cache = new Map<string, { data: unknown; timestamp: number }>();
const CACHE_TTL = 3600 * 1000;

function getCacheKey(gid: number, currency: string): string {
  return `products:${gid}:${currency}`;
}

function isCacheValid(timestamp: number): boolean {
  return Date.now() - timestamp < CACHE_TTL;
}
```

---

### 8. UI/UX Pattern Preservation

**Objective:** Maintain existing design while adding dynamic functionality.

**Requirements:**
- [ ] Preserve existing CSS classes and styling
- [ ] Maintain animation/transition patterns
- [ ] Keep responsive design behavior
- [ ] Preserve hover states and interactions
- [ ] Maintain accessibility attributes

**Pattern Matching Checklist:**
- [ ] Card layout structure (grid/flex)
- [ ] Typography (font sizes, weights, colors)
- [ ] Spacing (padding, margins, gaps)
- [ ] Colors (backgrounds, borders, text)
- [ ] Border radius and shadows
- [ ] Popular plan highlighting
- [ ] Feature list styling (icons, bullets)
- [ ] Button styling (primary, secondary)
- [ ] Badge styling (savings, popular)

**Height Equalization Pattern:**
```typescript
// For consistent card heights
const headerRefs = useRef<(HTMLDivElement | null)[]>([]);
const [maxHeaderHeight, setMaxHeaderHeight] = useState<number>(0);

useLayoutEffect(() => {
  const heights = headerRefs.current.map(ref => ref?.scrollHeight || 0);
  const max = Math.max(...heights);
  setMaxHeaderHeight(max);
}, [plans]);
```

---

## Component Implementation Template

### Step 1: Create Dynamic Pricing Component

**File:** `components/[category]/DynamicPricing.tsx`

```typescript
"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { usePricing } from "@/hooks/usePricing";
import { PricingPlan } from "@/lib/whmcs-types";
import { PricingSkeleton } from "@/components/pricing/PricingSkeleton";
import { InlinePricingError } from "@/components/pricing/PricingError";

interface DynamicPricingProps {
  gid: number;
  currency?: string;
  fallbackPlans: PricingPlan[];
  uiText: {
    title: string;
    subtitle: string;
    order_now: string;
    // ... other UI text
  };
  context?: string;
  enableDynamicPricing?: boolean;
}

export const DynamicPricing = ({
  gid,
  currency = "EUR",
  fallbackPlans,
  uiText,
  context = "default",
  enableDynamicPricing = true,
}: DynamicPricingProps) => {
  const headerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [maxHeaderHeight, setMaxHeaderHeight] = useState<number>(0);

  const { plans, loading, error, isUsingFallback, refetch } = usePricing({
    gid,
    currency,
    fallbackPlans,
    enabled: enableDynamicPricing,
    context,
  });

  // Height equalization logic
  useLayoutEffect(() => {
    const updateHeights = () => {
      const heights = headerRefs.current.map(ref => ref?.scrollHeight || 0);
      const max = Math.max(...heights);
      if (max > 0 && max !== maxHeaderHeight) {
        setMaxHeaderHeight(max);
      }
    };
    updateHeights();
    window.addEventListener("resize", updateHeights);
    return () => window.removeEventListener("resize", updateHeights);
  }, [plans, maxHeaderHeight]);

  // Loading state
  if (loading && plans.length === 0) {
    return (
      <section className="pricing-section">
        <div className="container">
          <PricingSkeleton count={3} />
        </div>
      </section>
    );
  }

  // Error state
  if (error && plans.length === 0) {
    return (
      <section className="pricing-section">
        <div className="container">
          <InlinePricingError message={error} onRetry={refetch} />
        </div>
      </section>
    );
  }

  return (
    <section className="pricing-section">
      <div className="container">
        {/* Header */}
        <div className="text-center mb-12">
          <h2>{uiText.title}</h2>
          <p>{uiText.subtitle}</p>
        </div>

        {/* Fallback warning */}
        {isUsingFallback && (
          <div className="fallback-warning">
            Using cached pricing data. Some prices may not be up to date.
          </div>
        )}

        {/* Pricing Grid */}
        <div className="pricing-grid">
          {plans.map((plan, index) => (
            <div
              key={plan.id || index}
              ref={el => { headerRefs.current[index] = el; }}
              className="pricing-card"
            >
              {/* Card content */}
              <h3>{plan.name}</h3>
              <p>{plan.description}</p>
              
              <div className="price">
                {plan.formattedPrice || plan.price}
              </div>
              
              <ul className="features">
                {plan.features.map((feature, idx) => (
                  <li key={idx}>{feature}</li>
                ))}
              </ul>
              
              {/* Order Button with Product URL */}
              <a
                href={plan.productUrl || "#"}
                className="order-button"
              >
                {uiText.order_now}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
```

### Step 2: Update Main Pricing Component

**File:** `components/[category]/Pricing.tsx`

```typescript
import { useTranslations } from "next-intl";
import { DynamicPricing } from "./DynamicPricing";
import { PRODUCT_GROUP_IDS } from "@/lib/whmcs-types";

export const Pricing = () => {
  const t = useTranslations("[TranslationNamespace]");

  // Build fallback plans with product URLs
  const plans = ["plan1", "plan2", "plan3"];
  const productUrls: Record<string, string> = {
    plan1: "https://billing.example.com/order/plan-1",
    plan2: "https://billing.example.com/order/plan-2",
    plan3: "https://billing.example.com/order/plan-3",
  };

  const fallbackPlans = plans.map((key) => {
    const base = `plans.${key}`;
    return {
      id: `fallback_${key}`,
      pid: 900 + plans.indexOf(key),
      name: t(`${base}.name`),
      description: t(`${base}.description`),
      price: t(`${base}.price`).replace(/[^0-9.]/g, ""),
      formattedPrice: t(`${base}.price`),
      period: "/month",
      features: t.raw(`${base}.features`) as string[],
      isPopular: false,
      saveBadge: t(`${base}.save_badge`),
      productUrl: productUrls[key] || "#",
      billingCycles: [],
    };
  });

  const uiText = {
    title: t("title"),
    subtitle: t("subtitle"),
    order_now: t("order_now"),
  };

  return (
    <DynamicPricing
      gid={PRODUCT_GROUP_IDS.[CATEGORY]}
      currency="EUR"
      fallbackPlans={fallbackPlans}
      uiText={uiText}
      context="[context-name]"
      enableDynamicPricing={true}
    />
  );
};
```

### Step 3: Update usePricing Hook

**File:** `hooks/usePricing.ts`

```typescript
import { useState, useEffect, useRef, useCallback } from "react";
import { PricingPlan, UsePricingOptions, UsePricingReturn } from "@/lib/whmcs-types";

export function usePricing({
  gid,
  currency = "EUR",
  transform = true,
  fallbackPlans = [],
  enabled = true,
  popularPlanIndex = -1,
  context = "default",
}: UsePricingOptions): UsePricingReturn {
  const [plans, setPlans] = useState<PricingPlan[]>(fallbackPlans);
  const [products, setProducts] = useState<unknown[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isUsingFallback, setIsUsingFallback] = useState(false);
  
  const lastFetchRef = useRef<{ gid: number; currency: string; context: string } | null>(null);

  const fetchPricing = useCallback(async () => {
    if (!enabled || !gid) return;

    // Prevent duplicate fetches
    if (
      lastFetchRef.current?.gid === gid &&
      lastFetchRef.current?.currency === currency &&
      lastFetchRef.current?.context === context
    ) {
      return;
    }

    setLoading(true);
    setError(null);
    setIsUsingFallback(false);

    try {
      const response = await fetch(
        `/api/whmcs/products?gid=${gid}&currency=${currency}&transform=${transform}&context=${context}`
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      if (data.success && data.plans && data.plans.length > 0) {
        setPlans(data.plans);
        setProducts(data.products || []);
        setIsUsingFallback(false);
      } else {
        // Use fallback if API returns empty
        setPlans(fallbackPlans);
        setIsUsingFallback(true);
      }

      lastFetchRef.current = { gid, currency, context };
    } catch (err) {
      console.error("[usePricing] Error fetching pricing:", err);
      setError(err instanceof Error ? err.message : "Failed to fetch pricing");
      setPlans(fallbackPlans);
      setIsUsingFallback(true);
    } finally {
      setLoading(false);
    }
  }, [gid, currency, transform, fallbackPlans, enabled, context]);

  useEffect(() => {
    fetchPricing();
  }, [fetchPricing]);

  const refetch = useCallback(() => {
    lastFetchRef.current = null;
    fetchPricing();
  }, [fetchPricing]);

  return {
    plans,
    products,
    loading,
    error,
    isUsingFallback,
    refetch,
  };
}
```

### Step 4: Update API Route

**File:** `app/api/whmcs/products/route.ts`

```typescript
import { NextRequest, NextResponse } from "next/server";
import { getPricingPlans, clearProductsCache } from "@/lib/whmcs-service";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const gid = parseInt(searchParams.get("gid") || "0");
    const currency = searchParams.get("currency") || "EUR";
    const transform = searchParams.get("transform") !== "false";
    const context = searchParams.get("context") || "default";

    if (!gid) {
      return NextResponse.json(
        { success: false, error: "GID is required" },
        { status: 400 }
      );
    }

    const plans = await getPricingPlans(gid, {
      currency,
      transform,
      context,
    });

    return NextResponse.json({
      success: true,
      plans,
      products: plans, // Include for backward compatibility
    });
  } catch (error) {
    console.error("[API] Error fetching products:", error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Failed to fetch products",
      },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { gid, currency = "EUR", transform = true, context = "default" } = body;

    if (!gid) {
      return NextResponse.json(
        { success: false, error: "GID is required" },
        { status: 400 }
      );
    }

    const plans = await getPricingPlans(gid, {
      currency,
      transform,
      context,
    });

    return NextResponse.json({
      success: true,
      plans,
      products: plans,
    });
  } catch (error) {
    console.error("[API] Error fetching products:", error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Failed to fetch products",
      },
      { status: 500 }
    );
  }
}
```

---

## Testing Checklist

### API Integration Tests
- [ ] API returns valid product data
- [ ] Authentication works correctly
- [ ] Caching functions as expected
- [ ] Error responses are handled gracefully

### Component Tests
- [ ] Loading skeleton displays correctly
- [ ] Error state shows with retry button
- [ ] Fallback data displays when API fails
- [ ] Dynamic data replaces fallback on success
- [ ] Warning banner shows for cached data

### UI/UX Tests
- [ ] Styling matches existing design
- [ ] Responsive layout works on all breakpoints
- [ ] Animations/transitions are smooth
- [ ] Order buttons link to correct URLs
- [ ] Popular plan highlighting works

### Integration Tests
- [ ] End-to-end flow from page load to order click
- [ ] Currency switching works (if applicable)
- [ ] Context-specific mappings work correctly
- [ ] Backward compatibility maintained

---

## Common Pitfalls & Solutions

### 1. TypeScript Type Casting Errors
**Problem:** `Conversion of type 'X' to type 'Y' may be a mistake`
**Solution:** Use `as unknown as Y` for safe casting

### 2. Missing Product URLs
**Problem:** Order buttons link to `#`
**Solution:** Ensure `productUrl` is defined in mapping and fallback plans

### 3. Context Parameter Not Passed
**Problem:** Context-specific mapping not applied
**Solution:** Pass `context` through entire chain: Component → Hook → API → Service

### 4. Cache Not Clearing
**Problem:** Stale data persists after updates
**Solution:** Implement cache clear function and call when needed

### 5. Hydration Mismatch
**Problem:** React hydration errors with dynamic data
**Solution:** Use `useEffect` for client-side fetching, ensure fallback matches initial render

---

## Example Usage Scenarios

### Scenario 1: Basic Shared Hosting
```typescript
<DynamicPricing
  gid={1}
  currency="EUR"
  fallbackPlans={sharedHostingPlans}
  uiText={sharedHostingUi}
  context="default"
/>
```

### Scenario 2: Anonymous/Privacy Hosting (Same GID, Different Mapping)
```typescript
<DynamicPricing
  gid={1} // Same GID as shared hosting
  currency="EUR"
  fallbackPlans={anonymousPlans}
  uiText={anonymousUi}
  context="anonymous" // Different context = different mapping
/>
```

### Scenario 3: VPS Hosting with Multiple Currencies
```typescript
<DynamicPricing
  gid={2}
  currency={userCurrency} // Dynamic currency
  fallbackPlans={vpsPlans}
  uiText={vpsUi}
  context="default"
/>
```

### Scenario 4: Static Only (Backward Compatibility)
```typescript
<DynamicPricing
  gid={1}
  fallbackPlans={staticPlans}
  uiText={uiText}
  enableDynamicPricing={false} // Use static only
/>
```

---

## Summary

This template provides a complete implementation pattern for dynamic pricing integration with:

✅ **API Integration** - Server-side service with authentication  
✅ **Product Mapping** - Flexible name/description/feature mapping  
✅ **Pricing Transformations** - Custom display formatting  
✅ **Fallback Mechanisms** - Graceful degradation on API failure  
✅ **Order Redirection** - Proper product URL handling  
✅ **Backward Compatibility** - Opt-in dynamic loading  
✅ **State Management** - Loading, error, and cache states  
✅ **UI Preservation** - Maintains existing design patterns  

**Next Steps:**
1. Fill in the [bracketed] placeholders with your specific values
2. Implement the service layer for your API
3. Define product mappings for your product groups
4. Test each scenario (success, error, fallback)
5. Deploy and monitor
