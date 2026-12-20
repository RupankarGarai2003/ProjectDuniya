# New Year popup offer

- Component: `src/components/layout/NewYearOffer.tsx`
- Mounted globally from `src/app/layout.tsx`.
- Campaign window: 1–7 January 2027, using each visitor's local browser time.
- Offer shown: 30% off eligible new project orders + free project consultation.
- Code: `NEWYEAR30` (customers mention it when requesting a quote; no checkout coupon system exists in this project).
- First visit during the campaign: popup opens automatically.
- Closing it stores the close timestamp in localStorage; it reopens automatically after 6 hours.
- The floating **Offer** button reopens it immediately at any time.
- To change the campaign dates or offer, edit the constants and copy in `NewYearOffer.tsx`.
- The old top-bar 40% promotion is disabled in `src/lib/site.ts` to avoid showing conflicting discounts.
