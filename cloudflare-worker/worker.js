/**
 * DRY FRUIT FARM (DFF) — CLOUDFLARE WORKER FOR AUTO WHATSAPP & SMS CONFIRMATION
 * Deploy on Cloudflare Workers (free tier: 100k req/day).
 * Store secrets securely in Cloudflare Dashboard -> Settings -> Variables:
 *   - AISENSY_API_KEY      (optional: WhatsApp Business API via AiSensy)
 *   - AISENSY_CAMPAIGN     (optional: approved WhatsApp campaign name, e.g. "dff_order_confirm")
 *   - FAST2SMS_API_KEY     (optional: Indian DLT SMS key from Fast2SMS)
 *   - OWNER_WHATSAPP       (optional: e.g. "919460812233")
 * Paste deployed worker URL into integrations.js -> notifyWorkerUrl.
 */

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type'
};

export default {
  async fetch(request, env) {
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }
    if (request.method !== 'POST') {
      return new Response('Method Not Allowed', { status: 405, headers: CORS_HEADERS });
    }

    try {
      const body = await request.json();
      const order = body.order || body;
      const cust = order.customer || {};
      const phone10 = String(cust.phone || '').replace(/\D/g, '').slice(-10);

      if (phone10.length !== 10 || !order.orderId) {
        return jsonRes({ ok: false, error: 'Missing customer phone or orderId' }, 400);
      }

      const results = { ok: true, channels: [] };

      // 1. Optional AiSensy WhatsApp Template Push
      if (env.AISENSY_API_KEY) {
        const waResp = await fetch('https://backend.aisensy.com/campaign/t1/api/v2', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            apiKey: env.AISENSY_API_KEY,
            campaignName: env.AISENSY_CAMPAIGN || 'dff_order_confirmed',
            destination: `91${phone10}`,
            userName: cust.name || 'Customer',
            templateParams: [
              cust.name || 'Customer',
              order.orderId,
              `₹${order.subtotal}`,
              order.etaText || '3-5 Working Days'
            ]
          })
        });
        results.channels.push({ channel: 'whatsapp_aisensy', status: waResp.status });
      }

      // 2. Optional Fast2SMS Transactional SMS
      if (env.FAST2SMS_API_KEY) {
        const smsText = `Namaste ${cust.name} ji, your Dry Fruit Farm order ${order.orderId} (Rs.${order.subtotal}) is confirmed. Delivery: ${order.etaText || '3-5 days'}. Help: +919460812233`;
        const smsResp = await fetch('https://www.fast2sms.com/dev/bulkV2', {
          method: 'POST',
          headers: {
            authorization: env.FAST2SMS_API_KEY,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            route: 'q',
            message: smsText,
            language: 'english',
            flash: 0,
            numbers: phone10
          })
        });
        results.channels.push({ channel: 'sms_fast2sms', status: smsResp.status });
      }

      return jsonRes(results, 200);
    } catch (err) {
      return jsonRes({ ok: false, error: String(err) }, 500);
    }
  }
};

function jsonRes(obj, status = 200) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { 'Content-Type': 'application/json', ...CORS_HEADERS }
  });
}
