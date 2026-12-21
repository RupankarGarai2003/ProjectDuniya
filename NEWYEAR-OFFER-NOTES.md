# New Year popup offer

- Component: `src/components/layout/NewYearOffer.tsx` (mounted globally from `src/app/layout.tsx`).
- Promotion window: 20 December 2026 - 8 January 2027 (visitor's local time). The offer goes live on 25 December 2026; before that the popup shows a "coming soon" message.
- Offer: 50% off eligible new project orders + free project consultation. Code `NEWYEAR50` (customers mention it when requesting a quote; there is no checkout coupon system).
- Closing the popup stores a timestamp in localStorage; it reopens after 6 hours. The floating **Offer** button reopens it at any time.
- To change dates or wording, edit the constants and copy in `NewYearOffer.tsx`.
