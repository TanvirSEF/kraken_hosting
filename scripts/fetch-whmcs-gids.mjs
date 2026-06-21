/**
 * One-off script: fetch WHMCS product group IDs (GIDs) from the API.
 * Run from project root: node scripts/fetch-whmcs-gids.mjs
 * Uses .env.local for WHMCS_API_URL, WHMCS_API_USERNAME, WHMCS_API_PASSWORD.
 */

import https from "https";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const envPath = path.join(__dirname, "..", ".env.local");

function loadEnv() {
  const content = fs.readFileSync(envPath, "utf8");
  const env = {};
  for (const line of content.split("\n")) {
    const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
    if (m) env[m[1].trim()] = m[2].trim().replace(/^["']|["']$/g, "");
  }
  return env;
}

function postForm(url, formData) {
  return new Promise((resolve, reject) => {
    const u = new URL(url);
    const body = new URLSearchParams(formData).toString();
    const req = https.request(
      {
        hostname: u.hostname,
        port: u.port || 443,
        path: u.pathname + u.search,
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          "Content-Length": Buffer.byteLength(body),
        },
        rejectUnauthorized: false,
      },
      (res) => {
        let data = "";
        res.on("data", (ch) => (data += ch));
        res.on("end", () => {
          try {
            resolve(JSON.parse(data));
          } catch {
            reject(new Error("Invalid JSON: " + data.slice(0, 200)));
          }
        });
      }
    );
    req.on("error", reject);
    req.write(body);
    req.end();
  });
}

async function main() {
  const env = loadEnv();
  const url = env.WHMCS_API_URL || env.API_ENDPOINT;
  const identifier = env.WHMCS_API_USERNAME || env.API_IDENTIFIER;
  const secret = env.WHMCS_API_PASSWORD || env.API_SECRET;

  if (!url || !identifier || !secret) {
    console.error("Missing .env.local: need WHMCS_API_URL, WHMCS_API_USERNAME, WHMCS_API_PASSWORD");
    process.exit(1);
  }

  console.log("Fetching products from WHMCS (no gid filter)...\n");

  const response = await postForm(url, {
    identifier,
    secret,
    action: "GetProducts",
    responsetype: "json",
  });

  if (response.result === "error") {
    console.error("API error:", response.message || response);
    process.exit(1);
  }

  const raw = response.products?.product;
  const products = Array.isArray(raw) ? raw : raw ? [raw] : [];

  const gidSet = new Set();
  const byGid = {};
  for (const p of products) {
    const gid = String(p.gid ?? "").trim();
    if (gid) {
      gidSet.add(gid);
      if (!byGid[gid]) byGid[gid] = [];
      byGid[gid].push({ pid: p.pid, name: p.name });
    }
  }

  const gids = [...gidSet].sort((a, b) => Number(a) - Number(b));

  console.log("Group IDs (GIDs) found:", gids.length ? gids.join(", ") : "(none)");
  console.log("");
  if (gids.length) {
    for (const gid of gids) {
      const list = (byGid[gid] || []).map((p) => `  - [${p.pid}] ${p.name}`);
      console.log(`GID ${gid}:`);
      console.log(list.join("\n") || "  (no products)");
      console.log("");
    }
  }
}

main().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
