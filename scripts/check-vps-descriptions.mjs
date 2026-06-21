/**
 * Script to fetch VPS products from WHMCS and check for short descriptions
 */

const API_URL = "https://my.krakenhosting.io/includes/api.php";
const API_USERNAME = "M2T3UKTBC0RrQSemUSmjQeTcCAusXZzm";
const API_PASSWORD = "w0X513WxPPhCi9gIZpnS9HcCOM1mWDup";

async function fetchVPSProducts() {
  try {
    const postData = new URLSearchParams({
      username: API_USERNAME,
      password: API_PASSWORD,
      action: "GetProducts",
      responsetype: "json",
      gid: "2", // Linux VPS GID
    });

    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: postData.toString(),
    });

    const data = await response.json();

    if (data.result !== "success") {
      console.error("API Error:", data.message);
      return;
    }

    console.log("\n=== VPS Products (GID 2) ===\n");
    console.log(`Total products: ${data.totalresults}\n`);

    const products = data.products?.product;
    const productsArray = Array.isArray(products) ? products : [products];

    for (const product of productsArray) {
      console.log("─".repeat(60));
      console.log(`PID: ${product.pid}`);
      console.log(`Name: ${product.name}`);
      console.log(`Has Description: ${product.description ? "YES" : "NO"}`);
      console.log(`Description length: ${product.description?.length || 0} chars`);

      if (product.description) {
        // Show first 200 chars of description
        const preview = product.description.substring(0, 200).replace(/\n/g, " ");
        console.log(`Description preview: ${preview}...`);
      }

      // Check for shortdescription field explicitly
      console.log(`Has 'shortdescription' field: ${product.shortdescription !== undefined ? "YES" : "NO"}`);
      if (product.shortdescription) {
        console.log(`Short Description: ${product.shortdescription}`);
      }

      console.log("");
    }

    // Summary
    const withDesc = productsArray.filter(p => p.description && p.description.length > 0).length;
    const withShortDesc = productsArray.filter(p => p.shortdescription && p.shortdescription.length > 0).length;

    console.log("\n" + "=".repeat(60));
    console.log("SUMMARY:");
    console.log(`- Total VPS products: ${productsArray.length}`);
    console.log(`- Products with description: ${withDesc}`);
    console.log(`- Products with 'shortdescription' field: ${withShortDesc}`);
    console.log("=".repeat(60));

  } catch (error) {
    console.error("Error fetching products:", error);
  }
}

fetchVPSProducts();
