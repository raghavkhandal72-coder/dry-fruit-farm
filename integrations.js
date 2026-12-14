/* ==========================================================================
   DRY FRUIT FARM (DFF) — SERVERLESS & GATEWAY INTEGRATIONS CONFIG
   Fill in your live credentials/URLs below to activate:
   - #8 Auto WhatsApp & SMS via Cloudflare Worker (cloudflare-worker/worker.js)
   - #9 Official Razorpay Standard Checkout Popup (Cards / NetBanking / UPI)
   - #10 Free Google Sheets Order Register & Email Receipt (google-apps-script/Code.gs)
   See INTEGRATIONS_SETUP.md for 2-minute setup steps.
   ========================================================================== */
window.DFF_INTEGRATIONS = {
  // Feature 9: Paste your Razorpay Key ID (e.g. 'rzp_live_xxxxxxxxxxxxxx')
  // Leave blank to use direct Zero-Fee UPI QR / PhonePe / GPay / Paytm + COD.
  razorpayKeyId: '',

  // Feature 10: Paste your deployed Google Apps Script Web App URL
  // e.g. 'https://script.google.com/macros/s/AKfycb.../exec'
  googleSheetWebhook: '',

  // Feature 8: Paste your deployed Cloudflare Worker Notification URL
  // e.g. 'https://dff-notify.your-subdomain.workers.dev'
  notifyWorkerUrl: ''
};
