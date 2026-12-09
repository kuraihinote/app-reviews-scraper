// Run the App Store & Google Play Scraper on Apify and print the results.
//
//   npm install
//   APIFY_TOKEN=... node run_actor.mjs
//
// Actor: https://apify.com/viable_crewel/app-reviews-scraper
import { ApifyClient } from 'apify-client';
import { writeFileSync } from 'node:fs';

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });

const input = {
    "apps": [
        "https://apps.apple.com/us/app/whatsapp-messenger/id310633997",
        "https://play.google.com/store/apps/details?id=com.whatsapp"
    ],
    "maxReviewsPerApp": 200
};

const run = await client.actor('viable_crewel/app-reviews-scraper').call(input);
const { items } = await client.dataset(run.defaultDatasetId).listItems();
console.log(`Got ${items.length} records`);

for (const item of items.slice(0, 10)) {
    console.log(item.store, '|', item.appName, '|', item.rating, '|', String(item.text ?? '').slice(0, 60));
}

writeFileSync('results.json', JSON.stringify(items, null, 2));
console.log('Saved results.json');
