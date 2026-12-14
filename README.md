# Free Fire Account Market

Free Fire Account Market is a React and Vite storefront for Free Fire items on the India server.

## Local development

Use Node.js 24 and install the locked dependencies.

```sh
npm ci
npm run dev
```

Run `npm run lint` for the TypeScript check and `npm run build` to generate the production site. Run `npm run preview` to serve that build locally.

## Vercel

Import this repository into Vercel and use the repository root. The Vite preset, locked install, build command, and `dist` output are configured in `vercel.json`. The configuration also supports direct links to category and product pages. The current storefront requires no environment variables.

## Google AI Studio and Cloud Run

Google AI Studio Build mode can import this repository from GitHub. To publish it from AI Studio, import the project, review the files, then use its Cloud Run publish flow. The project is a React/Vite storefront and does not require a Gemini API key.

The Cloud Run runtime is provided by `server/runtime.ts`; it serves the production Vite build and routes `/api/player`, `/api/player-image`, and `/api/checkout` to the same handlers used by Vercel. `npm start` listens on `0.0.0.0` and uses the platform-provided `PORT`. The included Dockerfile builds the frontend and runs the Node 24 server for direct Cloud Run deployments.

Set the server-side variables from `.env.example` in the Cloud Run service before enabling UID verification or live UPI checkout. Never put gateway secrets in frontend variables. If the private payment gateway sends order notifications to Telegram, its notification template must render the optional `shopOrder.customerIp` and `shopOrder.customerLocation` fields for those values to appear there.

## Order requests

Account enquiries open an email draft to support@kpindiashop.games. Confirm this mailbox and replace ffaccountwebsite.vercel.app with the assigned hostname before launch. Inventory lives in src/data/accountInventory.json and accountPhotos.ts. Run node --test tests/*.test.mjs for the full suite.

### UID verification and UPI checkout

Copy fields from `.env.example` into `.env.local` for development or the Vercel project environment for production. Keep all credentials server-side. The shop merchant key must match the gateway's `SHOP_MERCHANT_API_KEY`. Set both `PRIVATE_GATEWAY_URL` and `GATEWAY_SHARED_SECRET` for the authorized private player-profile gateway; the direct `UID_PROFILE_URL` fallback has been removed. Use the same gateway secret only through server-side environment configuration. Preview must have these variables before a live lookup. Equipped outfit and avatar images are proxied only for items present in the verified player session.

The storefront verifies India UIDs before showing UID products, prices orders from the server catalog, and reads confirmed payment status from the gateway. Staff can find the verified UID, items and confirmed bank reference in the gateway dashboard. Rare Account listings continue through the existing availability-request flow.

The production build exports GET /accounts.json with public listing details and gallery paths. Rebuild after inventory edits.
