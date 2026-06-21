import axios from "axios";
import https from "https";

const API_URL = process.env.WHMCS_API_URL;
const API_USERNAME = process.env.WHMCS_API_USERNAME;
const API_PASSWORD = process.env.WHMCS_API_PASSWORD;
const USE_PROXY = process.env.WHMCS_USE_PROXY === "true";
const PROXY_URL = process.env.WHMCS_PROXY_URL;

export interface WHMCSParams {
  [key: string]: string | number | boolean | undefined;
}

export interface WHMCSResponse {
  result?: string;
  message?: string;
  [key: string]: string | number | boolean | object | undefined;
}

/**
 * Validate that all required environment variables are set
 */
function validateEnvironment(): void {
  const missing: string[] = [];

  if (!API_URL) missing.push("WHMCS_API_URL");
  if (!API_USERNAME) missing.push("WHMCS_API_USERNAME");
  if (!API_PASSWORD) missing.push("WHMCS_API_PASSWORD");

  if (missing.length > 0) {
    throw new Error(
      `Missing required environment variables: ${missing.join(", ")}. ` +
      `Please ensure these are set in your .env.local file or deployment environment.`
    );
  }
}

export const whmcsApi = async (
  action: string,
  params: WHMCSParams = {},
): Promise<WHMCSResponse> => {
  // Validate environment variables before making the request
  validateEnvironment();

  // Determine which URL to use (proxy or direct)
  const targetUrl = USE_PROXY && PROXY_URL ? PROXY_URL : API_URL!;

  // After validation, we can safely use non-null assertions
  const postData: Record<string, string> = {
    username: API_USERNAME!,
    password: API_PASSWORD!,
    action: action,
    responsetype: "json",
    ...Object.fromEntries(
      Object.entries(params).map(([key, value]) => [
        key,
        value?.toString() ?? "",
      ])
    ),
  };

  try {
    const config = {
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      httpsAgent: new https.Agent({
        rejectUnauthorized: false,
      }),
    };

    const response = await axios.post(
      targetUrl,
      new URLSearchParams(postData).toString(),
      config,
    );

    const responseData = response.data as WHMCSResponse;

    if (responseData.result === "error") {
      throw new Error(responseData.message || "Unknown error occurred");
    }

    return responseData;
  } catch (error: unknown) {
    const typedError = error as {
      response?: { data: unknown; status?: number; statusText?: string };
      request?: unknown;
      message: string;
      code?: string;
    };

    // Enhanced error logging
    console.error(`WHMCS API Error [${action}]:`, {
      message: typedError.message,
      code: typedError.code,
      responseStatus: typedError.response?.status,
      responseStatusText: typedError.response?.statusText,
      responseData: typedError.response?.data,
    });

    // Create a more informative error
    const enhancedError = new Error(
      typedError.response?.data && typeof typedError.response.data === 'object' && 'message' in typedError.response.data
        ? String(typedError.response.data.message)
        : typedError.message || `WHMCS API call failed for action: ${action}`
    );

    // Attach additional error info
    (enhancedError as Error & { originalError?: unknown; responseStatus?: number }).originalError = error;
    (enhancedError as Error & { originalError?: unknown; responseStatus?: number }).responseStatus = typedError.response?.status;

    throw enhancedError;
  }
};
