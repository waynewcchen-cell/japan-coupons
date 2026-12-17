# Japan Coupons Maintenance Rules

This repository powers the static PWA at `https://waynewcchen-cell.github.io/japan-coupons/`.

## Required Checklist on Every Update
1. **Update `data.js` cleanly**:
   - Keep `id` stable for existing coupons (user favorites in `localStorage` key off `id`).
   - Update `window.TRIP.updated` to today's date (`YYYY/MM/DD`).
   - Keep `end` in `YYYY-MM-DD` format (or `null` if no printed expiration date).
   - If an embedded image (`img/*.jpg`) has an older printed expiry date than a newly extended web campaign, NEVER silently extend `end` without either replacing the image or adding a clear `warn` telling the user to open `link` after the image's printed date.
2. **Bump Service Worker cache version**:
   - Whenever `index.html`, `data.js`, `manifest.json`, or icons change, increment `SHELL` in `sw.js` (e.g., `japan-coupons-shell-v65` -> `v66`) so installed PWAs detect updates cleanly.
3. **Verify before committing**:
   - Validate `data.js` has no JS syntax errors and no duplicate `id`s.
   - Verify every filename listed in `img:[...]` exists in `img/`.
4. **Privacy**:
   - This is a **public** GitHub repository. Never commit local machine paths, personal NAS paths, or credentials. Keep local-only scripts and sync rules in `.gitignore`d files (`*.local.*`, `scripts/sync-to-nas.ps1`, `.agents/rules/local-*.md`).

## Coupon Search & Renewal Guidelines
- Focus areas: Tokyo (especially Ikebukuro, Ginza, Tokyo Station, Tokyo Dome, Shinjuku, Ueno, Shibuya, Asakusa), Narita/Haneda airports, Nagano/Madarao ski area, and nationwide drugstore/electronics chains.
- Payment perks to watch: Taiwan cards (Cathay CUBE, Taishin Richart, CTBC, Fubon Costco) and Singapore cards / wallets (YouTrip, OCBC 365, HSBC, UOB, DBS, Amex).
- Preferred reputable coupon sources: official brand/department store pages, 林氏璧 (linshibi.com), 樂吃購 (letsgojp.com), LIVE JAPAN, MATCHA, 步步日本 (bubu-jp.com), NAVITIME.
- Always verify live coupon URLs and expiration dates before adding or extending entries.
