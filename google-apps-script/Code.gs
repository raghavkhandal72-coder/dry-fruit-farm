/**
 * DRY FRUIT FARM (DFF) — FREE GOOGLE SHEETS ORDER & B2B REGISTER + AUTO E-RECEIPT
 * Deploy inside any Google Sheet -> Extensions -> Apps Script -> Deploy -> Web App (Anyone).
 * Paste the resulting Web App /exec URL into integrations.js -> googleSheetWebhook.
 */

const STORE_OWNER_EMAIL = 'info@dryfruitfarm.com';

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents || '{}');
    const ss = SpreadsheetApp.getActiveSpreadsheet();

    if (data.type === 'B2B_QUOTE') {
      const b2bSheet = getOrCreateSheet_(ss, 'DFF_B2B_Quotes', [
        'Timestamp', 'Quote ID', 'Company', 'Contact Name', 'Phone',
        'City', 'Quantity Tier', 'Budget / Box', 'Logo Branding', 'GST Required', 'Occasion', 'Notes'
      ]);
      b2bSheet.appendRow([
        new Date(),
        data.quoteId || '',
        data.company || '',
        data.contactName || '',
        data.phone || '',
        data.city || '',
        data.qtyTier || '',
        data.budgetTier || '',
        data.branding ? 'Yes' : 'No',
        data.gst ? 'Yes' : 'No',
        data.occasion || '',
        data.notes || ''
      ]);

      MailApp.sendEmail({
        to: STORE_OWNER_EMAIL,
        subject: `[DFF B2B Quote] ${data.quoteId} — ${data.company} (${data.qtyTier})`,
        body: `New Corporate Gifting Inquiry:\n\nQuote ID: ${data.quoteId}\nCompany: ${data.company}\nContact: ${data.contactName} (+91 ${data.phone})\nCity: ${data.city}\nBoxes: ${data.qtyTier} @ ${data.budgetTier}\nCustom Branding: ${data.branding ? 'Yes' : 'No'}\nGST Required: ${data.gst ? 'Yes' : 'No'}\nOccasion: ${data.occasion}\nNotes: ${data.notes}`
      });

      return jsonOk_({ status: 'ok', kind: 'B2B_QUOTE', quoteId: data.quoteId });
    }

    const order = data.order || data;
    const cust = order.customer || {};
    const itemsText = (order.items || [])
      .map(it => `${it.name} [${it.weight}] x${it.qty} = Rs.${it.price * it.qty}`)
      .join(' | ');

    const ordersSheet = getOrCreateSheet_(ss, 'DFF_Orders', [
      'Timestamp', 'Order ID', 'Customer Name', 'Phone', 'Email',
      'Address', 'City', 'Pincode', 'ETA', 'Payment Mode', 'App/Ref/UTR',
      'Company/GST', 'Gift Note', 'Coupon', 'Discount', 'Total Payable (INR)', 'Items'
    ]);

    ordersSheet.appendRow([
      new Date(),
      order.orderId || '',
      cust.name || '',
      cust.phone || '',
      cust.email || '',
      cust.address || '',
      cust.city || '',
      cust.pincode || '',
      order.etaText || '3-5 Working Days',
      cust.paymentMode || '',
      [cust.selectedUpiApp, cust.utr].filter(Boolean).join(' / '),
      [cust.companyName, cust.companyGst].filter(Boolean).join(' | '),
      cust.giftNote || '',
      order.couponCode || '',
      order.discount || 0,
      order.subtotal || 0,
      itemsText
    ]);

    MailApp.sendEmail({
      to: STORE_OWNER_EMAIL,
      subject: `[DFF Order ${order.orderId}] Rs.${order.subtotal} (${cust.paymentMode}) — ${cust.name}`,
      body: `Order ID: ${order.orderId}\nCustomer: ${cust.name} (+91 ${cust.phone})\nAddress: ${cust.address}, ${cust.city} - ${cust.pincode}\nPayment: ${cust.paymentMode}\nTotal: Rs.${order.subtotal}\nGift Note: ${cust.giftNote || 'None'}\n\nItems:\n${itemsText}`
    });

    if (cust.email && cust.email.includes('@')) {
      MailApp.sendEmail({
        to: cust.email,
        subject: `Order Confirmed #${order.orderId} — Dry Fruit Farm`,
        htmlBody: `
          <div style="font-family:Arial,sans-serif;max-width:560px;margin:auto;border:1px solid #e2d9c8;border-radius:12px;overflow:hidden;">
            <div style="background:#0E1B2E;color:#FAF7F2;padding:18px 22px;">
              <h2 style="margin:0;color:#F3C668;">DRY FRUIT FARM</h2>
              <p style="margin:4px 0 0;font-size:12px;color:#86EFAC;">Order Confirmed · ${order.orderId}</p>
            </div>
            <div style="padding:20px 22px;color:#0E1B2E;">
              <p>Namaste <b>${cust.name}</b> ji,</p>
              <p>Thank you for ordering fresh, handpicked dry fruits from Dry Fruit Farm!</p>
              <p><b>Items:</b> ${itemsText}<br>
                 <b>Total Payable/Paid:</b> Rs.${order.subtotal} (${cust.paymentMode})<br>
                 <b>Delivering To:</b> ${cust.address}, ${cust.city} - ${cust.pincode}<br>
                 <b>Estimated Delivery:</b> ${order.etaText || '3-5 Working Days'}</p>
              ${cust.giftNote ? `<p style="background:#FAF7F2;padding:10px;border-left:3px solid #D4A228;"><b>Gift Note:</b> ${cust.giftNote}</p>` : ''}
              <p style="font-size:12px;color:#64748B;">Dispatch & Support: WhatsApp +91 94608 12233 · FSSAI Lic 12219027000189</p>
            </div>
          </div>`
      });
    }

    return jsonOk_({ status: 'ok', orderId: order.orderId });
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ status: 'error', message: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function getOrCreateSheet_(ss, name, headers) {
  let sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    sh.appendRow(headers);
    sh.getRange(1, 1, 1, headers.length).setFontWeight('bold');
  }
  return sh;
}

function jsonOk_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
