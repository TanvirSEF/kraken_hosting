# WHMCS Dynamic Pricing Implementation Guide

## Executive Summary

This guide provides a complete implementation approach for transforming static pricing pages to dynamically load pricing data from the WHMCS API in a Next.js application. The implementation follows the proven working pattern from the static site, ensuring backward compatibility and proper error handling.

**Key Findings:**
- Direct WHMCS API (`https://my.krakenhosting.io/includes/api.php`) is **working**
- Static site's `api.php` proxy returns HTML error (not functional)
- Authentication uses Admin Credentials (username/password)
- IP whitelisting is enabled in WHMCS (Cloudflare IPs must be allowed)

---

## Table of Contents

1. [Architecture Overview](#1-architecture-overview)
2. [WHMCS API Configuration](#2-whmcs-api-configuration)
3. [Implementation Steps](#3-implementation-steps)
4. [Component Integration](#4-component-integration)
5. [Error Handling & Fallbacks](#5-error-handling--fallbacks)
6. [Testing Procedures](#6-testing-procedures)
7. [Reference Implementation](#7-reference-implementation)

---

## 1. Architecture Overview

### 1.1 Data Flow

```
┌─────────────────┐     ┌──────────────────┐     ┌─────────────────┐
│  Next.js Page   │────▶│  /api/whmcs/     │────▶│  WHMCS API      │
│  (Component)    │     │  products        │     │  (Direct)       │
└─────────────────┘     └──────────────────┘     └─────────────────┘
         │                       │                       │
         │                       │                       │
         ▼                       ▼                       ▼
┌─────────────────┐     ┌──────────────────┐     ┌─────────────────┐
│  usePricing     │     │  whmcs-service   │     │  Response:      │
│  Hook           │◀────│  (Server-side)   │◀────│  Product Data   │
└─────────────────┘     └──────────────────┘     └─────────────────┘
```

### 1.2 Authentication Method

**Use Admin Credentials (Legacy Method)** - Matches static site implementation:

```
POST https://my.krakenhosting.io/includes/api.php
Content-Type: application/x-www-form-urlencoded

action=GetProducts
username=M2T3UKTBC0RrQSemUSmjQeTcCAusXZzm
password=w0X513WxPPhCi9gIZpnS9HcCOM1mWDup
gid=1
responsetype=json
```

**Why this method?**
- Proven working in production static site
- No API key management required
- Full access to all WHMCS functions

### 1.3 Product Group Mapping (GID)

| GID | Product Group | Page |
|-----|---------------|------|
| 1 | Shared Hosting | `/shared-hosting` |
| 2 | Linux VPS | `/vps` |
| 3 | Dedicated Servers | `/dedicated` |
| 4 | Media Servers | `/media-servers` |
| 5 | Windows VPS | `/vps` (Windows tab) |
| 6 | Plesk VPS | `/vps` (Plesk tab) |
| 7 | VPN | `/vpn` |
| 8 | Shared Hosting Alt | `/shared-hosting` |

---

## 2. WHMCS API Configuration

### 2.1 Environment Variables

Create/update `.env.local`:

```bash
# WHMCS API Configuration
WHMCS_API_URL=https://my.krakenhosting.io/includes/api.php
WHMCS_API_USERNAME=M2T3UKTBC0RrQSemUSmjQeTcCAusXZzm
WHMCS_API_PASSWORD=w0X513WxPPhCi9gIZpnS9HcCOM1mWDup

# Optional: Cache TTL (seconds)
WHMCS_CACHE_TTL=3600
```

### 2.2 WHMCS Admin Configuration

**Required: IP Whitelisting**

1. Log into WHMCS Admin: `https://my.krakenhosting.io/admin/`
2. Navigate to: **Setup → General Settings → Security**
3. Find: **API IP Access Restriction**
4. Add Cloudflare IP ranges:
   ```
   104.22.29.0/24
   172.70.251.0/24
   104.22.28.0/24
   ```

**Test the API:**
```bash
curl -X POST https://my.krakenhosting.io/includes/api.php \
  -d "action=GetProducts&username=M2T3UKTBC0RrQSemUSmjQeTcCAusXZzm&password=w0X513WxPPhCi9gIZpnS9HcCOM1mWDup&gid=1&responsetype=json" \
  -H "Content-Type: application/x-www-form-urlencoded"
```

Expected response:
```json
{
  "result": "success",
  "totalresults": 3,
  "products": {
    "product": [...]
  }
}
```

---

## 3. Implementation Steps

### 3.1 Server-Side Service Layer

**File:** `lib/whmcs-service.ts`

The service layer handles:
- API authentication
- Data normalization
- Product name/feature mapping
- Caching
- Error handling

**Key Functions:**

```typescript
// Fetch products by Group ID
export async function getProducts(gid: number, options?: { currency?: string; useCache?: boolean }): Promise<Product[]>

// Fetch single product by ID
export async function getProductById(pid: number, options?: { currency?: string; useCache?: boolean }): Promise<Product | null>

// Get transformed pricing plans for UI
export async function getPricingPlans(gid: number, options?: { currency?: string; popularPlanIndex?: number }): Promise<PricingPlan[]>

// Transform product to UI format
export function transformToPricingPlan(product: Product, currency: string, options?: TransformOptions): PricingPlan

// Apply product mapping configuration
export function applyProductMapping(plans: PricingPlan[], gid: number, currency: string): PricingPlan[]
```

**Product Mapping:**

The service includes a `PRODUCT_MAPPINGS` configuration that maps WHMCS product names to frontend plan names. This allows the API product names (e.g., "Basic Plan") to be displayed with user-friendly names (e.g., "Shared Starter").

Example mapping for GID=1 (Shared Hosting):
```typescript
1: {
  mapping: {
    "Basic Plan": {
      name: "Shared Starter",
      description: "The ideal starting point...",
      price: "€0.9",
      renewal: "Then €6.99/mo.",
      saveBadge: "You save 75%",
      features: ["Free domain", "1 website", ...],
    },
    // ... more mappings
  },
  additionalPlans: [
    // Plans not in WHMCS (e.g., Kraken)
  ],
  planOrder: ["Shared Starter", "Growster", "Entrepreneur", "Kraken"],
}
```

### 3.2 API Route

**File:** `app/api/whmcs/products/route.ts`

Handles HTTP requests and delegates to service layer:

```typescript
// GET /api/whmcs/products?gid=1&currency=USD&transform=true
// POST /api/whmcs/products
// Body: { gid: 1, currency: "USD", transform: true, popular: 3 }
```

### 3.3 React Hook

**File:** `hooks/usePricing.ts`

Client-side data fetching with state management:

```typescript
export function usePricing({
  gid,
  currency = 'EUR',
  transform = true,
  fallbackPlans,
  enabled = true,
}: UsePricingOptions): UsePricingReturn
```

**Returns:**
- `plans`: Transformed pricing plans
- `products`: Raw product data
- `loading`: Loading state
- `error`: Error message
- `isUsingFallback`: Whether using fallback data
- `refetch`: Function to reload data

---

## 4. Component Integration

### 4.1 Update Existing Pricing Component

**Pattern: Wrap with DynamicPricingGrid**

```tsx
// components/shared-hosting/Pricing.tsx
'use client';

import { useTranslations } from 'next-intl';
import { DynamicPricingGrid } from '@/components/pricing/DynamicPricingGrid';
import { PRODUCT_GROUP_IDS } from '@/lib/whmcs-types';

export const Pricing = () => {
  const t = useTranslations('Pricing');
  const fallbackPlans = t.raw('plans');

  return (
    <DynamicPricingGrid
      gid={PRODUCT_GROUP_IDS.SHARED_HOSTING}
      currency="USD"
      popularPlanIndex={2}
      fallbackPlans={fallbackPlans}
      showLoading={true}
    />
  );
};
```

### 4.2 DynamicPricingGrid Component

**File:** `components/pricing/DynamicPricingGrid.tsx`

**Features:**
- Fetches data from WHMCS API
- Displays loading skeleton
- Shows error state with retry
- Falls back to static data on failure
- Maintains existing design/styling

**Props:**
```typescript
interface DynamicPricingGridProps {
  gid: number;
  currency?: string;
  popularPlanIndex?: number;
  fallbackPlans?: PricingPlan[];
  showLoading?: boolean;
  className?: string;
}
```

### 4.3 Backward Compatibility

**Opt-in Dynamic Loading:**

```tsx
// components/homepage/PricingPlans.tsx

export interface PricingPlansProps {
  title?: string;
  subtitle?: string;
  plans?: PricingPlan[];
  // WHMCS integration (optional)
  whmcsGid?: number;
  whmcsCurrency?: string;
  enableDynamicPricing?: boolean;
}

export const PricingPlans = ({
  title,
  subtitle,
  plans: staticPlans,
  whmcsGid,
  whmcsCurrency = 'EUR',
  enableDynamicPricing = false,
}: PricingPlansProps) => {
  const { plans: dynamicPlans, loading, error, isUsingFallback } = usePricing({
    gid: whmcsGid || 0,
    currency: whmcsCurrency,
    fallbackPlans: staticPlans,
    enabled: enableDynamicPricing && !!whmcsGid,
  });

  // Use dynamic plans if enabled and available, otherwise static
  const displayPlans = enableDynamicPricing && dynamicPlans.length > 0
    ? dynamicPlans
    : staticPlans;

  // ... render logic
};
```

---

## 5. Error Handling & Fallbacks

### 5.1 Fallback Strategy

```
1. Try to fetch from WHMCS API
   ↓ Success
   Display dynamic pricing
   ↓ Error
2. Check for cached data
   ↓ Cache available
   Display cached pricing (stale data)
   ↓ No cache
3. Use static fallback data
   ↓ No fallback
4. Display error state
```

### 5.2 Error States

**Loading State:**
- Show skeleton cards matching pricing card layout
- Maintain page structure

**Error State:**
- Display user-friendly message
- Show "Retry" button
- Optionally show fallback data

**Example:**
```tsx
if (error && !isUsingFallback) {
  return (
    <div className="pricing-error">
      <p>Unable to load pricing. Please try again.</p>
      <button onClick={refetch}>Retry</button>
    </div>
  );
}
```

### 5.3 Feature Parsing from Description

WHMCS product descriptions contain HTML with feature lists. Parse them dynamically:

```typescript
// From whmcs-service.ts
export function parseFeaturesFromDescription(description: string): ProductFeature[] {
  // Parse .list-info elements
  // Extract spec and value
  // Map to icon classes
}
```

**Example Description HTML:**
```html
<div class="list-info">
  <span>✓</span>
  <span class="spec">RAM</span>
  <span>1GB Memory</span>
</div>
```

**Parsed Feature:**
```typescript
{
  icon: 'icon-ram',
  spec: 'RAM',
  value: '1GB Memory'
}
```

---

## 6. Testing Procedures

### 6.1 Unit Tests

**Test the service layer:**
```typescript
// __tests__/lib/whmcs-service.test.ts
describe('WHMCS Service', () => {
  it('should fetch products successfully', async () => {
    const products = await getProducts(1);
    expect(products).toHaveLength(3);
  });

  it('should transform products to pricing plans', async () => {
    const plans = await getPricingPlans(1);
    expect(plans[0]).toHaveProperty('price');
    expect(plans[0]).toHaveProperty('features');
  });

  it('should handle API errors gracefully', async () => {
    // Mock API failure
    // Expect fallback behavior
  });
});
```

### 6.2 Integration Tests

**Test the API route:**
```bash
# Test GET endpoint
curl "http://localhost:3000/api/whmcs/products?gid=1&currency=USD&transform=true"

# Test POST endpoint
curl -X POST http://localhost:3000/api/whmcs/products \
  -H "Content-Type: application/json" \
  -d '{"gid":1,"currency":"USD","transform":true}'
```

### 6.3 E2E Tests

**Verify component rendering:**
1. Load page with dynamic pricing enabled
2. Verify loading state appears
3. Verify pricing cards render with API data
4. Verify fallback works when API fails

### 6.4 Manual Testing Checklist

- [ ] API returns valid JSON
- [ ] Pricing cards display correct prices
- [ ] Features parse correctly from description
- [ ] Currency switching works
- [ ] Loading state shows during fetch
- [ ] Error state shows on API failure
- [ ] Fallback data displays when API fails
- [ ] Static pages work without dynamic pricing enabled

---

## 7. Reference Implementation

### 7.1 API Response Format

**Raw WHMCS Response:**
```json
{
  "result": "success",
  "totalresults": 3,
  "products": {
    "product": [
      {
        "pid": 1,
        "gid": 1,
        "type": "hostingaccount",
        "name": "Basic Plan",
        "slug": "basic-plan",
        "product_url": "https://my.krakenhosting.io/store/...",
        "description": "<div class=\"list-info\">...</div>",
        "pricing": {
          "USD": {
            "prefix": "$",
            "suffix": " USD",
            "monthly": "11.95",
            "quarterly": "29.85",
            "annually": "83.40"
          }
        }
      }
    ]
  }
}
```

**Transformed PricingPlan (Before Mapping):**
```typescript
{
  id: "product_1",
  name: "Basic Plan",
  description: "...",
  price: "5.08",
  formattedPrice: "€5.08",
  period: "/month",
  features: ["RAM 1GB Memory", "DISK 100GB SSD", ...],
  isPopular: false,
  saveBadge: "You save 40%",
  productUrl: "https://my.krakenhosting.io/store/...",
  pid: 1,
  billingCycles: [...]
}
```

**Mapped PricingPlan (After applyProductMapping):**
```typescript
{
  id: "product_1",
  name: "Shared Starter",           // Mapped from "Basic Plan"
  description: "The ideal starting point into your digital journey",
  price: "0.9",
  formattedPrice: "€0.9",           // Custom price display
  period: "/year",
  features: [                       // Custom feature list
    "Free domain",
    "1 website",
    "Website Builder",
    "3 email accounts",
    "50 GB SSD storage",
    "Daily backup",
    "SSL certificate",
    "One click installer"
  ],
  isPopular: false,
  saveBadge: "You save 75%",        // Custom badge
  renewal: "Then €6.99/mo.",        // Custom renewal text
  productUrl: "https://my.krakenhosting.io/store/...",
  pid: 1,
  billingCycles: [...]
}
```

### 7.2 Complete Component Example

```tsx
// app/shared-hosting/page.tsx
import { Pricing } from '@/components/shared-hosting/Pricing';
import { Features } from '@/components/shared-hosting/Features';

export default function SharedHostingPage() {
  return (
    <main>
      <Hero />
      <Pricing /> {/* Dynamic pricing from WHMCS */}
      <Features />
      <FAQ />
    </main>
  );
}
```

### 7.3 Migration Checklist

For each pricing page:

1. [ ] Identify the GID for the product group
2. [ ] Update the pricing component to use `DynamicPricingGrid`
3. [ ] Pass fallback plans from translations
4. [ ] Test dynamic loading works
5. [ ] Test fallback works (disable API temporarily)
6. [ ] Verify styling matches existing design
7. [ ] Update tests if needed

---

## Summary

This implementation provides:

✅ **Direct WHMCS API integration** - No proxy needed  
✅ **Admin credential authentication** - Matches static site  
✅ **Product name mapping** - Maps WHMCS names to frontend names  
✅ **Custom pricing display** - Override prices and renewal text  
✅ **Feature list customization** - Define custom feature lists  
✅ **Additional plan support** - Add plans not in WHMCS (e.g., Kraken)  
✅ **Server-side caching** - 1 hour TTL  
✅ **Automatic fallback** - Static data on API failure  
✅ **Backward compatibility** - Opt-in dynamic loading  
✅ **Error handling** - Loading, error, and success states  
✅ **Feature parsing** - Dynamic extraction from HTML  

**Next Steps:**
1. Ensure WHMCS IP whitelist includes Cloudflare IPs
2. Update components to use `DynamicPricingGrid`
3. Configure `PRODUCT_MAPPINGS` for each GID as needed
4. Test each pricing page
5. Deploy to production
