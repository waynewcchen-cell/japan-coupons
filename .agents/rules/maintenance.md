# Japan Coupons Maintenance Rules

This repository powers the personal static PWA at `https://waynewcchen-cell.github.io/japan-coupons/`.

## 1. Strict Coupon Inclusion Standards (from Owner's Design Philosophy)
1. **Single Store / Single Brand Only**:
   - Every card in `data.js` MUST represent an individual store, restaurant, or brand.
   - NEVER add aggregator/booking platform cards or multi-store bundle cards (e.g., no generic HOT PEPPER, Tabelog, GURUNAVI, SAVOR JAPAN, or multi-shop bundle cards — split into individual stores if needed).
2. **Direct Coupon Page Links ONLY**:
   - Every `link` MUST go directly to that specific store's coupon / discount page (or official PDF).
   - NEVER link to a brand homepage, a generic coupon directory/list page (e.g., `/coupons/popular`), or URL shorteners (`reurl.cc`).
   - If a store does not have a verifiable direct coupon page (and no valid embedded coupon image), **do not include it**.
3. **Cross-Language Sourcing & Copyright Hygiene**:
   - Search across TW (林氏璧、樂吃購、步步日本、Mimi 韓、福寶媽), HK (LikeJapan、香港 01), KR (taxfreecoupon.com、Joy Pass、LIVE JAPAN KR), JP, and EN (LIVE JAPAN、MATCHA、NAVITIME、TAXFREESHOPS.JP、Tokyo Cheapo) sources.
   - Use clean text summaries + official/direct coupon links or public generic coupon images/PDFs; never copy third-party editorial artwork.
4. **YouTrip & Credit Card Tagging Rules**:
   - Do NOT write redundant "可刷 YouTrip" on ordinary store cards (YouTrip works everywhere Mastercard is accepted; general 0% FX / JPY wallet rules live in `card_perks_sg_amex`).
   - Only mention **YouTrip Perks** on actual partner bonus stores (e.g., Don Quijote, Mitsui Outlet).
   - Put store-specific Taiwan / Singapore card bonuses directly into the corresponding store's `tip` / `tip2027`, using `cond2027` / `tip2027` so `2027-01-01` auto-switches expired year-end promos cleanly.
   - **Cards held by group**:
     - TW: 國泰世華 CUBE、台新 Richart（黑狗）、中國信託（uniopen / LINE Pay）、富邦 Costco、台灣 JCB / Visa.
     - SG: YouTrip、OCBC 365、HSBC（Live+ / Revolution / TravelOne）、UOB（One / PRVI Miles）、Maybank Horizon、DBS（Takashimaya Amex / Visa）、Amex（Explore Japan）. Avoid Citi Cash Back+ and DBS yuu.

## 2. Trip Context & Core Focus Areas
- **Primary Trip**: 2026/12/30 – 2027/01/08 (Tokyo New Year + Madarao Ski).
- **7 Core Quick-Filter Spots**:
  1. 🏨 **池袋** (staying at MIMARU Tokyo Ikebukuro, 12/30–1/3; Yamato airport luggage delivery to Narita T1)
  2. 🍽 **銀座** (12/31 dinner at 銀座 しゃぶ通 本店; 1/1 dinner at 大衆すき焼き 北斗 銀座コリドー店)
  3. 🚄 **東京站** (1/3 Hokuriku Shinkansen to Iiyama; 1/8 N'EX return)
  4. 🏟 **東京巨蛋／LaQua** (Seijo Ishii tax-free, Spa LaQua, Matsukiyo)
  5. ⛷ **斑尾・飯山** (1/3–1/8 skiing; Iiyama/Nagano drugstores; Tokyo ski gear shops like Alpen / Victoria / Snow Peak)
  6. ✈ **成田 T1** (BR198 arrival 12/30, BR195 departure 1/8)
  7. ✈ **羽田機場** (keep airport filter & TIAT/ANA coverage)
- **Pre-Departure Milestone**: Around **2026/12/28**, re-check CTBC (中國信託 uniopen / LINE Pay) 2027 new perks and any `2026-12-31` expiring coupons that renewed early.

## 3. UI/UX & Asset Design Guidelines
- **Mobile-portrait first** (2-column grid on mobile, single column `<=340px`, safe-area aware, desktop landscape secondary).
- **Visual identity**: Preserve the 6 Winnie-the-Pooh (TW+JP flags, 洋流 scarf) background themes + random mode, semi-transparent cards (86%), and lightweight Canvas 3D snowflake + ledge/ground snow-pile animation (`pointer-events: none`).
- **Image optimization**: Keep coupon/background images lightweight (around 900–1000px wide, ~120–180 KB JPG for backgrounds) and keep PWA icons at true 192×192 / 512×512.
- **Offline PWA**: Keep image cache (`IMG`) separate from app shell cache (`SHELL`) so app updates do not wipe offline-downloaded coupons. Always increment `SHELL` in `sw.js` on every release.
- **Privacy & Anti-Indexing**: Keep `<meta name="robots" content="noindex, nofollow, noarchive">`, `robots.txt` (`Disallow: /`), and the personal-use disclaimer footer. Never commit local machine or NAS paths to this public repo (keep local scripts/rules in `.gitignore`d files).

## 4. Required Pre-Commit Checklist
1. Keep existing coupon `id` values stable (`localStorage` favorites depend on `id`).
2. Update `window.TRIP.updated` (`YYYY/MM/DD`).
3. Verify embedded image expiry dates match `end` (never extend `end` past an image's printed expiry without replacing the image or adding a clear `warn` + live `link`).
4. Validate `data.js` has 0 syntax errors, 0 duplicate `id`s, valid `cat` & `area` codes (`tokyo`, `nationwide`, `airport`, `other`), and 0 missing `img/` files.
5. Bump `SHELL` version in `sw.js` (e.g., `v67` → `v68`).
