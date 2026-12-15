# Shopify EU Omnibus & Withdrawal Button Checker (CLI)

Zero-dependency Node.js CLI to audit any Shopify storefront's live `/cart.js` endpoint, **EU Omnibus 30-day prior-price** signals, and **Directive (EU) 2023/2673** electronic withdrawal-function readiness (mandatory across the EU from **June 19, 2026**).

## Quick Start

```bash
git clone https://github.com/toxicdreamsnederland/shopify-eu-omnibus-cart-checker.git
cd shopify-eu-omnibus-cart-checker
node check-store.mjs https://your-shopify-store.com
```

## What It Checks
- Live Shopify `/cart.js` availability and theme detection
- Public homepage signals for **Directive (EU) 2023/2673** withdrawal disclosure
- **EU Omnibus** 30-day lowest prior-price transparency cues
- VAT / BTW / MwSt inclusive pricing cues

## Lightweight Production Widget & Companion Tools
- **VeriCart (4.75 KB zero-dependency Shopify EU-Omnibus & Cart Cut-Off Widget):** https://vericart.dynonode.com/ (€29/mo ex VAT)
- **32 Engineering, n8n & AI FinOps Toolkits (Instant ZIP):** https://supalaunch.dynonode.com/toolkits.html
- **Open LLM API Pricing Benchmark (Dec 2026 JSON/CSV + CLI):** https://github.com/toxicdreamsnederland/llm-api-pricing-finops-2026

## License
MIT License — Toxic Dreams (KvK 74716344, Netherlands). *Static technical checker; not formal legal advice.*
