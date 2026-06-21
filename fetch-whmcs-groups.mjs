import axios from 'axios';
import https from 'https';

const API_URL = 'https://my.krakenhosting.io/includes/api.php';
const API_USERNAME = 'M2T3UKTBC0RrQSemUSmjQeTcCAusXZzm';
const API_PASSWORD = 'w0X513WxPPhCi9gIZpnS9HcCOM1mWDup';

async function whmcsApi(action, params = {}) {
  const postData = {
    username: API_USERNAME,
    password: API_PASSWORD,
    action: action,
    responsetype: 'json',
    ...params,
  };

  try {
    const config = {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      httpsAgent: new https.Agent({
        rejectUnauthorized: false,
      }),
    };

    const response = await axios.post(
      API_URL,
      new URLSearchParams(postData).toString(),
      config,
    );

    return response.data;
  } catch (error) {
    console.error(`WHMCS API Error [${action}]:`, error.message);
    throw error;
  }
}

async function main() {
  try {
    // Fetch all product groups
    console.log('Fetching product groups from WHMCS...\n');
    const response = await whmcsApi('GetProductGroups');
    
    if (response.result !== 'success') {
      console.error('Error:', response.message);
      process.exit(1);
    }

    const groups = response.groups || [];
    
    console.log('=== ALL PRODUCT GROUPS ===\n');
    
    groups.forEach(group => {
      console.log(`GID: ${group.id}`);
      console.log(`Name: ${group.name}`);
      console.log(`Headline: ${group.headline || 'N/A'}`);
      console.log('---');
    });

    // Find WordPress Hosting
    const wordpressGroup = groups.find(g => 
      g.name.toLowerCase().includes('wordpress')
    );

    console.log('\n=== WORDPRESS HOSTING GROUP ===');
    if (wordpressGroup) {
      console.log(`GID: ${wordpressGroup.id}`);
      console.log(`Name: ${wordpressGroup.name}`);
    } else {
      console.log('WordPress Hosting group not found by name search.');
    }

  } catch (error) {
    console.error('Failed to fetch groups:', error.message);
    process.exit(1);
  }
}

main();
