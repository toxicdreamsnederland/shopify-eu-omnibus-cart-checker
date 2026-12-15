#!/usr/bin/env node
/**
 * Zero-dependency Shopify EU Omnibus & Directive (EU) 2023/2673 Storefront Checker
 * Usage: node check-store.mjs https://your-shopify-store.com
 */
const target = process.argv[2];
if (!target) {
  console.error('Usage: node check-store.mjs https://example-shop.com');
  process.exit(1);
}
const base = target.replace(/\/+$/, '');
const UA = 'Mozilla/5.0 (compatible; Shopify-EU-Omnibus-Checker/1.0)';

async function run() {
  const [homeRes, cartRes] = await Promise.all([
    fetch(base, { headers: { 'User-Agent': UA }, redirect: 'follow', signal: AbortSignal.timeout(8000) }),
    fetch(base + '/cart.js', { headers: { 'User-Agent': UA }, redirect: 'follow', signal: AbortSignal.timeout(6000) }).catch(() => null)
  ]);
  const html = await homeRes.text();
  const cartText = cartRes && cartRes.ok ? await cartRes.text() : '';
  const isShopify = /cdn\.shopify\.com|Shopify\.theme/i.test(html) || /"token"|"item_count"/.test(cartText);
  const hasWithdrawalTerm = /(withdraw|herroep|widerruf|rétractation|cancel\s+order|right\s+of\s+withdrawal)/i.test(html);
  const hasPriorPriceSignal = /(lowest\s+price|30\s*days?|vorige\s+prijs|laagste\s+prijs|prior\s+price)/i.test(html);
  const hasVatDisclosure = /(incl\.?\s*vat|incl\.?\s*btw|inkl\.?\s*mwst|ttc|vat\s+included)/i.test(html);

  console.log(JSON.stringify({
    store: base,
    http_status: homeRes.status,
    shopify_detected: isShopify,
    cart_js_live: Boolean(cartRes && cartRes.ok && /"item_count"/.test(cartText)),
    checks: {
      eu_2023_2673_withdrawal_signal: hasWithdrawalTerm ? 'DETECTED' : 'MISSING_ON_HOMEPAGE',
      eu_omnibus_30d_prior_price_signal: hasPriorPriceSignal ? 'DETECTED' : 'NOT_DETECTED_ON_HOMEPAGE',
      vat_price_transparency: hasVatDisclosure ? 'DETECTED' : 'CHECK_PRODUCT_PAGES'
    },
    lightweight_widget_reference: 'https://vericart.dynonode.com/',
    note: 'Static heuristic check only (not legal advice). Always verify full checkout & policy pages.'
  }, null, 2));
}
run().catch(e => { console.error(e.message); process.exit(1); });
