# Free Fire Account Market

[Desktop preview](docs/desktop.png) · [Mobile preview](docs/mobile.png)

The homepage lists India-server accounts directly. Search by UID, level or item. Saved listings use browser storage. Buy Now opens a dedicated /buy/<listing-id> page with an account summary and contact form. Continue to WhatsApp prepares a message. The customer reviews it and taps Send. The storefront does not store form data. The storefront does not take payments.

## Run locally

Use Node.js 24. Run `npm ci` then `npm run dev`. For a production check, run `npm run lint`, `npm test`, `npm run build` and `npm start`. The last command serves the built site on port 8080 by default.

## Inventory

Edit `src/data/accountInventory.json` and `src/data/accountPhotos.ts`. Use a unique listing ID, a cover in `public/assets/store/account-covers/<id>.webp` and gallery files in `public/assets/store/accounts/<id>/`. Rebuild after changes. The read-only feed at `/accounts.json` contains public listing details and photo paths. Keep credentials and personal contact information out of the feed.

## Hosting

- **Vercel** uses the repository root, Vite, npm ci, npm run build and dist. See vercel.json for direct page links.
- **Google AI Studio / Cloud Run** can use the React/Vite source and the included Dockerfile. The Node server listens on 0.0.0.0 using the platform PORT. Browsing requires no Gemini key.
- Before publishing, check the support mailbox contactgarenaffmax@gmail.com, the phone number and the assumed hostname ffaccountwebsite.vercel.app in src/data/policies.ts, index.html and public/robots.txt. Review the seller policies and publisher restrictions.

Legacy player and payment service handlers remain separate from browsing. The account pages do not call them. New UID purchases are disabled. Keep any future gateway credentials on the server.

## Additional listings

The IDSell import in `src/data/idsell.json` is a snapshot. It includes accounts marked in stock at import time and excludes sold and booked listings. Update availability in this file when stock changes. Each listing has a short ID for its local gallery. A listing without a public numeric UID uses a reference. Watch Video opens a separate muted autoplay player in a new tab. Reviewed local clips use the exact filename in `Data/Video` as `videoFile` and `/assets/store/account-videos/<id>.mp4` as `videoUrl`. Vite copies only mapped videos into the build. All 23 clips are local. Inventory totals reflect the supplied media. Omit unreadable stats instead of recording them as zero. The stock lot has no single Prime level.
