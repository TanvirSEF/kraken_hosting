import { defineConfig } from "tinacms";
import aboutUsEn from "../translations/about-us/en.json";
import aboutUsSv from "../translations/about-us/sv.json";
import allEn from "../translations/all/en.json";
import allSv from "../translations/all/sv.json";
import anonymousHostingEn from "../translations/anonymous-hosting/en.json";
import anonymousHostingSv from "../translations/anonymous-hosting/sv.json";
import aupEn from "../translations/aup/en.json";
import aupSv from "../translations/aup/sv.json";
import clientAreaEn from "../translations/client-area/en.json";
import clientAreaSv from "../translations/client-area/sv.json";
import contactEn from "../translations/contact/en.json";
import contactSv from "../translations/contact/sv.json";
import copyrightEn from "../translations/copyright/en.json";
import copyrightSv from "../translations/copyright/sv.json";
import dedicatedEn from "../translations/dedicated/en.json";
import dedicatedSv from "../translations/dedicated/sv.json";
import domainEn from "../translations/domain/en.json";
import domainSv from "../translations/domain/sv.json";
import footerEn from "../translations/footer/en.json";
import footerSv from "../translations/footer/sv.json";
import homeEn from "../translations/home/en.json";
import homeSv from "../translations/home/sv.json";
import krakenSecureWebEn from "../translations/kraken-secure-web/en.json";
import krakenSecureWebSv from "../translations/kraken-secure-web/sv.json";
import managedServerEn from "../translations/managed-server/en.json";
import managedServerSv from "../translations/managed-server/sv.json";
import mediaServersEn from "../translations/media-servers/en.json";
import mediaServersSv from "../translations/media-servers/sv.json";
import navbarEn from "../translations/navbar/en.json";
import navbarSv from "../translations/navbar/sv.json";
import patchmanEn from "../translations/patchman/en.json";
import patchmanSv from "../translations/patchman/sv.json";
import privacyEn from "../translations/privacy/en.json";
import privacySv from "../translations/privacy/sv.json";
import productsEn from "../translations/products/en.json";
import productsSv from "../translations/products/sv.json";
import sharedHostingEn from "../translations/shared-hosting/en.json";
import sharedHostingSv from "../translations/shared-hosting/sv.json";
import slaEn from "../translations/sla/en.json";
import slaSv from "../translations/sla/sv.json";
import sslEn from "../translations/ssl/en.json";
import sslSv from "../translations/ssl/sv.json";
import termsEn from "../translations/terms/en.json";
import termsSv from "../translations/terms/sv.json";
import vpnEn from "../translations/vpn/en.json";
import vpnSv from "../translations/vpn/sv.json";
import vpsEn from "../translations/vps/en.json";
import vpsSv from "../translations/vps/sv.json";
import websiteSecurityEn from "../translations/website-security/en.json";
import websiteSecuritySv from "../translations/website-security/sv.json";
import wordpressHostingEn from "../translations/wordpress-hosting/en.json";
import wordpressHostingSv from "../translations/wordpress-hosting/sv.json";

type JsonValue = string | number | boolean | null | JsonValue[] | { [key: string]: JsonValue };

const branch =
  process.env.GITHUB_BRANCH ||
  process.env.VERCEL_GIT_COMMIT_REF ||
  process.env.HEAD ||
  "master";

const toLabel = (value: string) =>
  value
    .replace(/[_-]+/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());

const translationSamples: Record<string, JsonValue> = {
  // English translations (for schema generation)
  "about-us": aboutUsEn as JsonValue,
  all: allEn as JsonValue,
  "anonymous-hosting": anonymousHostingEn as JsonValue,
  aup: aupEn as JsonValue,
  "client-area": clientAreaEn as JsonValue,
  contact: contactEn as JsonValue,
  copyright: copyrightEn as JsonValue,
  dedicated: dedicatedEn as JsonValue,
  domain: domainEn as JsonValue,
  footer: footerEn as JsonValue,
  home: homeEn as JsonValue,
  "kraken-secure-web": krakenSecureWebEn as JsonValue,
  "managed-server": managedServerEn as JsonValue,
  "media-servers": mediaServersEn as JsonValue,
  navbar: navbarEn as JsonValue,
  patchman: patchmanEn as JsonValue,
  privacy: privacyEn as JsonValue,
  products: productsEn as JsonValue,
  "shared-hosting": sharedHostingEn as JsonValue,
  sla: slaEn as JsonValue,
  ssl: sslEn as JsonValue,
  terms: termsEn as JsonValue,
  vpn: vpnEn as JsonValue,
  vps: vpsEn as JsonValue,
  "website-security": websiteSecurityEn as JsonValue,
  "wordpress-hosting": wordpressHostingEn as JsonValue,
  // Swedish translations (for editing)
  "about-us_sv": aboutUsSv as JsonValue,
  all_sv: allSv as JsonValue,
  "anonymous-hosting_sv": anonymousHostingSv as JsonValue,
  aup_sv: aupSv as JsonValue,
  "client-area_sv": clientAreaSv as JsonValue,
  contact_sv: contactSv as JsonValue,
  copyright_sv: copyrightSv as JsonValue,
  dedicated_sv: dedicatedSv as JsonValue,
  domain_sv: domainSv as JsonValue,
  footer_sv: footerSv as JsonValue,
  home_sv: homeSv as JsonValue,
  "kraken-secure-web_sv": krakenSecureWebSv as JsonValue,
  "managed-server_sv": managedServerSv as JsonValue,
  "media-servers_sv": mediaServersSv as JsonValue,
  navbar_sv: navbarSv as JsonValue,
  patchman_sv: patchmanSv as JsonValue,
  privacy_sv: privacySv as JsonValue,
  products_sv: productsSv as JsonValue,
  "shared-hosting_sv": sharedHostingSv as JsonValue,
  sla_sv: slaSv as JsonValue,
  ssl_sv: sslSv as JsonValue,
  terms_sv: termsSv as JsonValue,
  vpn_sv: vpnSv as JsonValue,
  vps_sv: vpsSv as JsonValue,
  "website-security_sv": websiteSecuritySv as JsonValue,
  "wordpress-hosting_sv": wordpressHostingSv as JsonValue,
};

const ensureValidFieldName = (name: string, usedNames?: Set<string>) => {
  let safeName = name.replace(/[^A-Za-z0-9_]/g, "_");
  if (!safeName) {
    safeName = "field";
  }
  if (!/^[A-Za-z_]/.test(safeName)) {
    safeName = `k_${safeName}`;
  }

  if (!usedNames) {
    return safeName;
  }

  let uniqueName = safeName;
  let suffix = 1;
  while (usedNames.has(uniqueName)) {
    uniqueName = `${safeName}_${suffix++}`;
  }
  usedNames.add(uniqueName);
  return uniqueName;
};

const mergeObjectArray = (items: JsonValue[]) => {
  const merged: Record<string, JsonValue> = {};
  for (const item of items) {
    if (item && typeof item === "object" && !Array.isArray(item)) {
      Object.assign(merged, item as Record<string, JsonValue>);
    }
  }
  return merged;
};

const buildField = (
  key: string,
  value: JsonValue,
  usedNames?: Set<string>
): Record<string, unknown> => {
  const name = ensureValidFieldName(key, usedNames);
  const label = toLabel(key);

  if (Array.isArray(value)) {
    if (value.length === 0) {
      return { type: "string", name, label, list: true };
    }

    const everyObject = value.every(
      (item) => item && typeof item === "object" && !Array.isArray(item)
    );
    if (everyObject) {
      const mergedObject = mergeObjectArray(value);
      const childUsedNames = new Set<string>();
      return {
        type: "object",
        name,
        label,
        list: true,
        fields: Object.entries(mergedObject).map(([childKey, childValue]) =>
          buildField(childKey, childValue, childUsedNames)
        ),
      };
    }

    const everyNumber = value.every((item) => typeof item === "number");
    if (everyNumber) {
      return { type: "number", name, label, list: true };
    }

    const everyBoolean = value.every((item) => typeof item === "boolean");
    if (everyBoolean) {
      return { type: "boolean", name, label, list: true };
    }

    return { type: "string", name, label, list: true };
  }

  if (value && typeof value === "object") {
    const childUsedNames = new Set<string>();
    return {
      type: "object",
      name,
      label,
      fields: Object.entries(value).map(([childKey, childValue]) =>
        buildField(childKey, childValue as JsonValue, childUsedNames)
      ),
    };
  }

  if (typeof value === "number") {
    return { type: "number", name, label };
  }

  if (typeof value === "boolean") {
    return { type: "boolean", name, label };
  }

  return { type: "string", name, label };
};

const getTranslationCollections = () => {
  return Object.entries(translationSamples)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([folderName, sampleJson]) => {
      if (!sampleJson || typeof sampleJson !== "object" || Array.isArray(sampleJson)) {
        // For Swedish, check for sv.json; for English check for en.json
        const isSwedish = folderName.endsWith("_sv");
        const expectedFile = isSwedish ? "sv.json" : "en.json";
        throw new Error(`translations/${folderName.replace("_sv", "")}/${expectedFile} must be a JSON object at root`);
      }

      // Check if this is a Swedish translation
      const isSwedish = folderName.endsWith("_sv");
      const baseFolderName = isSwedish ? folderName.replace("_sv", "") : folderName;
      const translationsPath = isSwedish ? `${baseFolderName}/sv.json` : `${folderName}/en.json`;
      const translationsFolder = baseFolderName;

      const rootUsedNames = new Set<string>();
      return {
        name: ensureValidFieldName(folderName.replace(/-/g, "_")),
        label: `${toLabel(baseFolderName)} Translations${isSwedish ? " (Swedish)" : ""}`,
        path: `translations/${translationsFolder}`,
        format: "json",
        match: {
          include: isSwedish ? "sv" : "en",
        },
        ui: {
          allowedActions: {
            create: false,
            delete: false,
          },
          filename: {
            readonly: true,
          },
        },
        fields: Object.entries(sampleJson).map(([key, value]) =>
          buildField(key, value as JsonValue, rootUsedNames)
        ),
      };
    });
};

export default defineConfig({
  branch,
  clientId: "b441d2a6-e716-4d87-b4af-83d28e18cd81",
  token: process.env.NODE_ENV === "production" ? process.env.TINA_TOKEN : process.env.TINA_TOKEN || null,
  build: {
    outputFolder: "tina-admin",
    publicFolder: "public",
  },
  media: {
    tina: {
      mediaRoot: "",
      publicFolder: "public",
    },
  },
  schema: {
    collections: getTranslationCollections() as any,
  },
});
