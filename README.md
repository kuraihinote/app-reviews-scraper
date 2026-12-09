# App Store & Google Play Scraper — Python & Node.js examples

Get reviews, full app details, keyword search results and top charts from both the Apple App Store and Google Play, in one format — as JSON, CSV or Excel — by calling the **[App Store & Google Play Scraper](https://apify.com/viable_crewel/app-reviews-scraper)** on Apify from your own code.

This repository contains ready-to-run **Python** and **Node.js** examples. The scraper itself runs in the Apify cloud: no browser, proxies or servers to manage on your side.

[![Run on Apify](https://img.shields.io/badge/Run%20on-Apify-blue)](https://apify.com/viable_crewel/app-reviews-scraper)

## What you can do with it

- Monitor your app's reviews on both stores
- Competitor review and feature-request analysis
- App Store Optimization (keyword rankings, top charts)
- Sentiment analysis datasets

## Quick start (no code)

1. Open the Actor: **https://apify.com/viable_crewel/app-reviews-scraper**
2. Click **Try for free** — the input is prefilled, so one click on **Start** shows real results in seconds.
3. Export the results as CSV, Excel or JSON.

## Quick start (code)

Get your API token at [console.apify.com/settings/integrations](https://console.apify.com/settings/integrations).

**Python** ([examples/python/run_actor.py](examples/python/run_actor.py))

```bash
cd examples/python
pip install -r requirements.txt
export APIFY_TOKEN=your_token   # Windows PowerShell: $env:APIFY_TOKEN="your_token"
python run_actor.py
```

**Node.js** ([examples/node/run_actor.mjs](examples/node/run_actor.mjs))

```bash
cd examples/node
npm install
export APIFY_TOKEN=your_token
node run_actor.mjs
```

**cURL** — run and get the results as CSV in one request:

```bash
curl -X POST "https://api.apify.com/v2/acts/viable_crewel~app-reviews-scraper/run-sync-get-dataset-items?token=$APIFY_TOKEN&format=csv" \
  -H "Content-Type: application/json" \
  -d '{"apps": ["https://apps.apple.com/us/app/whatsapp-messenger/id310633997", "https://play.google.com/store/apps/details?id=com.whatsapp"], "maxReviewsPerApp": 200}'
```

## Example input

```json
{
    "apps": [
        "https://apps.apple.com/us/app/whatsapp-messenger/id310633997",
        "https://play.google.com/store/apps/details?id=com.whatsapp"
    ],
    "maxReviewsPerApp": 200
}
```

## Input reference

| Field | Type | Description |
|---|---|---|
| `mode` | string | Reviews of the apps below; full details of the apps below (rating, installs, price, version, description...); apps matching search keywords; or a top chart (fre… |
| `apps` | array | For Reviews and App details: apps, one per line, both stores mixed. Accepted: App Store links (https://apps.apple.com/us/app/whatsapp-messenger/id310633997) or … |
| `maxReviewsPerApp` | integer | For Reviews: Stop after this many reviews for each app. 0 = all available. Apple's public feed serves up to about 500 reviews per app, country and sort order; G… |
| `sort` | string | Newest first (needed for the date filter), or most relevant/helpful first as the stores rank them. |
| `ratings` | array | Only keep reviews with these star ratings, e.g. 1 and 2 to collect complaints. Empty = all ratings. |
| `oldestReviewDate` | string | Stop at reviews older than this, with newest-first sorting. A date (2026-01-31) or a period ("30 days", "6 months"). Empty = no date limit. Schedule the Actor d… |
| `searchTerms` | array | For Search results: keywords to search both stores for, e.g. "habit tracker". Results keep the store's ranking order (rank 1 = top result). |
| `chart` | string | For Top charts: which chart to read. |
| `category` | string | For Top charts: the whole store or one category. Communication exists on Google Play only. |
| `stores` | array | For Search results and Top charts: which stores to read. Empty = both. |
| `maxResults` | integer | For Search results and Top charts, per store. Charts go up to 200; Google Play search shows about 30 apps per keyword, App Store search up to 200. |
| `includeDetails` | boolean | For Search results and Top charts: open each Google Play app page to add rating count, star histogram, description, version, release and update dates. Slower (o… |
| `country` | string | Two-letter store country code (us, gb, de, in, br ...). Reviews, prices, search results and charts differ by country. An App Store link with a country (apps.app… |
| `language` | string | Language code for Google Play (en, de, es, pt-BR ...): reviews, app texts and search. Apple returns the texts of the chosen country. |
| `maxConcurrency` | integer | How many apps are read at the same time. |

## Example output (one record)

```json
{
  "store": "googlePlay",
  "appId": "com.whatsapp",
  "appName": "WhatsApp Messenger",
  "reviewId": "f48266db-fd06-4872-bca0-a14a84e98f16",
  "userName": "A Google user",
  "rating": 2,
  "title": null,
  "text": "Since the last update the app crashes when I open a video.",
  "date": "2026-12-07T17:59:08Z",
  "appVersion": "2.26.47.82",
  "helpfulCount": 14,
  "developerReply": "Sorry for the trouble! Please update to the latest version...",
  "developerReplyDate": "2026-12-08T03:20:00Z",
  "country": "us",
  "language": "en",
  "appUrl": "https://play.google.com/store/apps/details?id=com.whatsapp&hl=en&gl=us",
  "scrapedAt": "2026-12-08T18:00:00Z"
}
```

## n8n workflow

Ready-to-import n8n workflow using the official Apify node (`@apify/n8n-nodes-apify`):

- [Negative Google Play and App Store reviews to Slack daily](workflows/n8n/app-reviews-to-slack.json)

In n8n: **Workflows > Import from file**, add your Apify API credential, then follow the sticky note. No keys are stored in the file.

## Make scenario

Make blueprint (Apify "Watch Actor Runs" > "Get Dataset Items" > Google Sheets "Add a Row"):

- [app-reviews-scraper.blueprint.json](workflows/make/app-reviews-scraper.blueprint.json)

In Make: create a scenario, then **... > Import Blueprint**, pick the file, connect your own Apify and Google accounts and choose the sheet. No keys are stored in the file.

## Pricing

Pay per result: **$0.10 per 1,000 reviews, $0.30 per 1,000 app records**, plus a tiny start fee. No subscription; failed sources cost nothing. New Apify accounts get free monthly credit to try it.

## More

- Full documentation and live runs: **https://apify.com/viable_crewel/app-reviews-scraper**
- Works with n8n, Make, Zapier, Google Sheets, webhooks and the Apify MCP server for AI agents.
- Issues with the scraper itself: open an issue on the [Actor page](https://apify.com/viable_crewel/app-reviews-scraper/issues).

## License

The example code in this repository is MIT licensed.
