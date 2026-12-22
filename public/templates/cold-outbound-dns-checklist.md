# Cold Outbound Infrastructure & DNS Checklist

Built by Great Obuzome (https://ppweb-flax.vercel.app)

Use this checklist before sending a single cold email from a new outbound workspace.

---

## 1. Domain Isolation
- [ ] Never send cold outbound from your primary brand domain.
- [ ] Register close lookalike secondary domains (e.g., `getbrand.com`, `trybrand.com`, `brandhq.com`).
- [ ] Set a 301 redirect on each secondary domain to your main website so curious prospects land cleanly.
- [ ] Keep 2–3 mailboxes max per sending domain to limit blast radius.

## 2. DNS Authentication (Per Domain)
- [ ] **MX records:** Point to your chosen provider (Google Workspace or Microsoft 365).
- [ ] **SPF record:** Single TXT record only (never two SPF records). Keep DNS lookups ≤ 10.
  - Example (Google Workspace): `v=spf1 include:_spf.google.com ~all`
- [ ] **DKIM record:** Enable 2048-bit DKIM in the admin console and verify selector resolves via DNS lookup.
- [ ] **DMARC record:** Start in monitoring mode before moving to quarantine/reject.
  - Example: `v=DMARC1; p=none; rua=mailto:dmarc@yourdomain.com`
- [ ] **Custom Tracking Domain (if tracking):** Configure CNAME only if open/click tracking is required. For maximum deliverability, disable open tracking pixels entirely.

## 3. Warmup & Sending Limits
- [ ] Warm up every new mailbox for at least 14–21 days before live campaign traffic.
- [ ] Ramp gradually: start low per mailbox and increase only while bounce rate stays under 2%.
- [ ] Enable inbox rotation across mailboxes within each campaign.
- [ ] Use plain-text (or ultra-light HTML) messages without heavy attachments or multiple links in step 1.

## 4. List Hygiene & Guardrails
- [ ] Verify every email through SMTP + disposable domain checks before sequence entry.
- [ ] Quarantine **catch-all** domains into a separate low-volume campaign or verify with a catch-all verifier.
- [ ] Hard-suppress existing customers, open opportunities, competitors, and prior unsubscribes in CRM before upload.
- [ ] Dedupe records on normalized `email` + `domain` keys.

## 5. Ongoing Monitoring
- [ ] Check Postmaster Tools / sender reputation weekly.
- [ ] Pause any mailbox immediately if hard bounces spike or reply rate drops abruptly.
- [ ] Maintain a shared global blocklist across all sequencers.
