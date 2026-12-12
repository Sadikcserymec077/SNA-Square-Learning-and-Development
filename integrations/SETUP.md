# Google Sheets Sync + Real-Time Telegram / Slack Alerts Setup

Both the **Hero Quick Enquiry** form and the **Contact Us** form submit to `INQUIRY_ENDPOINT_URL` in `src/data/siteData.js`.

## Step 1: Set Up Google Sheets + Email + Alerts (3 Minutes)
1. Sign in to Google Drive / Google Sheets with **mohammedsadiq4850@gmail.com** and create a Google Sheet (for example: **SNA Square L&D Inquiries**).
2. Open **Extensions -> Apps Script** and paste the code from `integrations/google-apps-script.js` (`NOTIFICATION_EMAIL` is already set to `mohammedsadiq4850@gmail.com`).
3. Optional: Add your alert destination(s) at the top of the script:
   - **Telegram:** Create a bot via `@BotFather` to get `TELEGRAM_BOT_TOKEN`, add the bot to your counselor group, and set `TELEGRAM_CHAT_ID`.
   - **Slack:** Create an Incoming Webhook in your Slack workspace and paste it into `SLACK_WEBHOOK_URL`.
   - Every alert automatically includes a pre-filled `https://wa.me/91...` one-tap WhatsApp follow-up link.
4. Click **Deploy -> New deployment -> Web app**:
   - **Execute as:** `Me`
   - **Who has access:** `Anyone`
5. Copy the generated `https://script.google.com/macros/s/.../exec` URL.

## Step 2: Connect to the Website (Choose A or B)

### Option A — Direct Static Setup (Works on Any Hostinger Plan)
In `src/data/siteData.js`, replace:
```js
export const INQUIRY_ENDPOINT_URL = '#REPLACE_WITH_INQUIRY_ENDPOINT';
```
with your Google Apps Script URL:
```js
export const INQUIRY_ENDPOINT_URL = 'https://script.google.com/macros/s/YOUR_ID/exec';
```
Run `npm run build` and upload `dist/` to Hostinger `public_html`.

### Option B — Hostinger PHP Relay (Keeps Webhook URLs Hidden Server-Side)
1. In `public/api/inquiry.php`, paste your Google Apps Script URL into `$GOOGLE_APPS_SCRIPT_URL`.
2. In `src/data/siteData.js`, set:
   ```js
   export const INQUIRY_ENDPOINT_URL = '/api/inquiry.php';
   ```
3. Run `npm run build` and upload the contents of `dist/` (which automatically includes `api/inquiry.php`) to Hostinger `public_html`.
