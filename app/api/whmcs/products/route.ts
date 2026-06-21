/**
 * WHMCS Products API Route
 * Server-side API endpoint for fetching WHMCS product data
 */

import { NextRequest, NextResponse } from "next/server";
import { getProducts, getPricingPlans, transformToPricingPlan, applyProductMapping } from "@/lib/whmcs-service";
import { ProductsApiResponse } from "@/lib/whmcs-types";

/**
 * GET /api/whmcs/products?gid=1&currency=USD&transform=true&popular=2&context=default
 */
export async function GET(request: NextRequest): Promise<NextResponse> {
  try {
    const { searchParams } = new URL(request.url);

    // Parse query parameters
    const gidParam = searchParams.get("gid");
    const currency = searchParams.get("currency") || "EUR";
    const transform = searchParams.get("transform") === "true";
    const popularParam = searchParams.get("popular");
    const context = searchParams.get("context") || "default";

    // Validate required parameters
    if (!gidParam) {
      return NextResponse.json(
        {
          success: false,
          error: "Missing required parameter: gid",
        } as ProductsApiResponse,
        { status: 400 }
      );
    }

    const gid = parseInt(gidParam, 10);
    if (isNaN(gid) || gid <= 0) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid gid parameter. Must be a positive number.",
        } as ProductsApiResponse,
        { status: 400 }
      );
    }

    const popularPlanIndex = popularParam ? parseInt(popularParam, 10) : -1;
    const nocache = searchParams.get("nocache") === "true";

    // GID 9 (Security) and GID 3 (Dedicated Servers): skip cache when nocache=true or for specific GIDs
    const useCache = !nocache && gid !== 9;
    const products = await getProducts(gid, { currency, useCache });

    if (!products || products.length === 0) {
      return NextResponse.json(
        {
          success: false,
          error: "No products found for the specified group",
        } as ProductsApiResponse,
        { status: 404 }
      );
    }

    // Return transformed data if requested
    if (transform) {
      const plans = products.map((product, index) =>
        transformToPricingPlan(product, currency, {
          popularPlanIndex,
          isPopular: index === popularPlanIndex,
        })
      );

      // Apply product mapping for GID-specific overrides with context
      const mappedPlans = applyProductMapping(plans, gid, currency, context);

      return NextResponse.json({
        success: true,
        data: mappedPlans,
        products,
      } as ProductsApiResponse);
    }

    // Return raw products
    return NextResponse.json({
      success: true,
      products,
    } as ProductsApiResponse);
  } catch (error) {
    console.error("[API /whmcs/products] Error:", error);

    // Enhanced error logging for production debugging
    if (error && typeof error === 'object') {
      console.error("[API /whmcs/products] Error details:", {
        name: (error as Error).name,
        message: (error as Error).message,
        stack: (error as Error).stack,
        // Axios error details
        response: (error as { response?: { data?: unknown; status?: number; statusText?: string } }).response,
        request: (error as { request?: unknown }).request,
        code: (error as { code?: string }).code,
      });
    }

    const errorMessage = error instanceof Error ? error.message : "Unknown error occurred";

    // Check if it's a configuration error
    const isConfigError = errorMessage.includes("Missing required environment variables");

    // Check for specific error types
    const isAxiosError = errorMessage.includes("ECONNREFUSED") ||
                        errorMessage.includes("ENOTFOUND") ||
                        errorMessage.includes("ETIMEDOUT") ||
                        errorMessage.includes("Network Error");

    // Check for IP whitelisting errors - these require server-side configuration
    const isIPWhitelistError = errorMessage.includes("Invalid IP");

    return NextResponse.json(
      {
        success: false,
        error: errorMessage,
        isConfigError,
        isConnectionError: isAxiosError,
        isIPWhitelistError,
      } as ProductsApiResponse,
      { status: isConfigError ? 503 : 500 }
    );
  }
}

/**
 * POST /api/whmcs/products
 * Body: { gid: number, currency?: string, transform?: boolean, popular?: number, context?: string }
 */
export async function POST(request: NextRequest): Promise<NextResponse> {
  try {
    const body = await request.json();
    const { gid, currency = "EUR", transform = true, popular, context = "default" } = body;

    // Validate required parameters
    if (!gid || typeof gid !== "number" || gid <= 0) {
      return NextResponse.json(
        {
          success: false,
          error: "Missing or invalid required parameter: gid",
        } as ProductsApiResponse,
        { status: 400 }
      );
    }

    const popularPlanIndex = popular !== undefined ? parseInt(String(popular), 10) : -1;
    const nocache = body.nocache === true;

    // GID 9 (Security) and GID 3 (Dedicated Servers): skip cache when nocache=true or for specific GIDs
    const useCache = !nocache && gid !== 9;
    const products = await getProducts(gid, { currency, useCache });

    if (!products || products.length === 0) {
      return NextResponse.json(
        {
          success: false,
          error: "No products found for the specified group",
        } as ProductsApiResponse,
        { status: 404 }
      );
    }

    // Return transformed data if requested
    if (transform) {
      const plans = products.map((product, index) =>
        transformToPricingPlan(product, currency, {
          popularPlanIndex,
          isPopular: index === popularPlanIndex,
        })
      );

      // Apply product mapping for GID-specific overrides with context
      const mappedPlans = applyProductMapping(plans, gid, currency, context);

      return NextResponse.json({
        success: true,
        data: mappedPlans,
        products,
      } as ProductsApiResponse);
    }

    // Return raw products
    return NextResponse.json({
      success: true,
      products,
    } as ProductsApiResponse);
  } catch (error) {
    console.error("[API /whmcs/products] POST Error:", error);

    // Enhanced error logging for production debugging
    if (error && typeof error === 'object') {
      console.error("[API /whmcs/products] POST Error details:", {
        name: (error as Error).name,
        message: (error as Error).message,
        stack: (error as Error).stack,
        response: (error as { response?: { data?: unknown; status?: number; statusText?: string } }).response,
        request: (error as { request?: unknown }).request,
        code: (error as { code?: string }).code,
      });
    }

    const errorMessage = error instanceof Error ? error.message : "Unknown error occurred";

    // Check if it's a configuration error
    const isConfigError = errorMessage.includes("Missing required environment variables");

    // Check for specific error types
    const isAxiosError = errorMessage.includes("ECONNREFUSED") ||
                        errorMessage.includes("ENOTFOUND") ||
                        errorMessage.includes("ETIMEDOUT") ||
                        errorMessage.includes("Network Error");

    return NextResponse.json(
      {
        success: false,
        error: errorMessage,
        isConfigError,
        isConnectionError: isAxiosError,
      } as ProductsApiResponse,
      { status: isConfigError ? 503 : 500 }
    );
  }
}
