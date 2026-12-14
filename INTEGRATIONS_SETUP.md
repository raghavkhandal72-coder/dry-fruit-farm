# Dry Fruit Farm (DFF) — Backend & Payment Integrations Setup

All frontend code (`integrations.js` + `script.js`) is already wired. Paste your live keys/URLs into `integrations.js` when ready:

## 1. Free Google Sheets Order Register + Auto Email Receipt (Feature #10)
1. Create a new Google Sheet in Google Drive (e.g., `DFF Orders & B2B`).
2. Open **Extensions -> Apps Script**, paste `google-apps-script/Code.gs`, save.
3. Click **Deploy -> New deployment -> Web app** (`Execute as: Me`, `Who has access: Anyone`).
4. Copy the `/exec` Web App URL into `integrations.js -> googleSheetWebhook`.
- Every retail order is logged in tab `DFF_Orders`, every corporate quote in `DFF_B2B_Quotes`, owner gets an email alert, and buyers who enter an email receive an HTML E-Receipt!

## 2. Official Razorpay Cards / NetBanking / Auto-UPI Popup (Feature #9)
1. Open [Razorpay Dashboard](https://dashboard.razorpay.com/) -> **Account & Settings -> API Keys** and generate your Live Key ID (`rzp_live_...`).
2. Paste `rzp_live_...` into `integrations.js -> razorpayKeyId`.
- Checkout Step 2 automatically enables **"Cards, NetBanking & Auto-UPI (Razorpay)"** alongside Zero-Fee Direct UPI QR & COD.

## 3. Automated Customer WhatsApp & SMS Notification (Feature #8)
1. Deploy `cloudflare-worker/worker.js` to **Cloudflare Workers** (free tier).
2. Add your **AiSensy** (`AISENSY_API_KEY`, `AISENSY_CAMPAIGN`) and/or **Fast2SMS** (`FAST2SMS_API_KEY`) tokens as encrypted Worker Environment Secrets.
3. Paste the Worker `*.workers.dev` URL into `integrations.js -> notifyWorkerUrl`.
- Customer SMS/WhatsApp fires automatically on every confirmed order without exposing any API secret in frontend code.
