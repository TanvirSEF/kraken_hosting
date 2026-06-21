/**
 * WHMCS Domain Check API Route
 * Server-side API endpoint for checking domain availability
 */

import { NextRequest, NextResponse } from "next/server";
import { whmcsApi } from "@/lib/whmcs";
import { DomainSearchResponse, DomainSearchResult } from "@/lib/whmcs-types";

/**
 * POST /api/whmcs/domain-check
 * Body: { domain: string }
 */
export async function POST(request: NextRequest): Promise<NextResponse> {
  try {
    const body = await request.json();
    const { domain } = body;

    // Validate required parameters
    if (!domain || typeof domain !== "string" || domain.trim().length === 0) {
      return NextResponse.json(
        {
          success: false,
          error: "Missing or invalid required parameter: domain",
        } as DomainSearchResponse,
        { status: 400 }
      );
    }

    // Clean and validate domain name
    const cleanDomain = domain.trim().toLowerCase();
    
    // Basic domain validation regex
    const domainRegex = /^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?(\.[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)*$/;
    
    if (!domainRegex.test(cleanDomain)) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid domain name format. Please enter a valid domain name.",
        } as DomainSearchResponse,
        { status: 400 }
      );
    }

    // Call WHMCS DomainWhois API
    console.log(`[DomainCheck] Checking domain: ${cleanDomain}`);
    const response = await whmcsApi("DomainWhois", {
      domain: cleanDomain,
    });
    console.log(`[DomainCheck] WHMCS response:`, response);

    // Parse WHMCS response
    // WHMCS returns status: 0 for available, 1 for unavailable
    const isAvailable = response.status === 0 || response.status === "0";
    
    const result: DomainSearchResult = {
      domain: cleanDomain,
      available: isAvailable,
      message: isAvailable 
        ? "Domain is available for registration" 
        : "Domain is already registered",
    };

    return NextResponse.json({
      success: true,
      results: [result],
    } as DomainSearchResponse);

  } catch (error) {
    console.error("[API /whmcs/domain-check] Error:", error);

    // Enhanced error logging for production debugging
    if (error && typeof error === "object") {
      console.error("[API /whmcs/domain-check] Error details:", {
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

    // Check for IP whitelisting errors - these require server-side configuration
    const isIPWhitelistError = errorMessage.includes("Invalid IP");
    
    // Check for API permission errors
    const isPermissionError = errorMessage.includes("Invalid Permissions") || 
                              errorMessage.includes("not allowed");

    // Provide user-friendly message for specific errors
    let userErrorMessage = errorMessage;
    if (isIPWhitelistError) {
      userErrorMessage = "Domain search is temporarily unavailable. Please try again later or contact support.";
    } else if (isPermissionError) {
      userErrorMessage = "Domain search is temporarily unavailable. Please try again later or contact support.";
    }

    return NextResponse.json(
      {
        success: false,
        error: userErrorMessage,
        isConfigError,
        isConnectionError: isAxiosError,
        isIPWhitelistError,
      } as DomainSearchResponse,
      { status: isConfigError ? 503 : 500 }
    );
  }
}
