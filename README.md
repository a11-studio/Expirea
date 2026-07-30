# Expirea website

Promo landing page and Privacy Policy for **Expirea** (App Store product name).

- Site: https://expirea.martinmroc.design  
- Privacy (App Store Connect URL): https://expirea.martinmroc.design/privacy  
- Terms of Use (required for subscriptions): https://expirea.martinmroc.design/terms  

## Develop

```bash
cd website
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## App Store link

Set the live App Store URL when available:

```bash
# .env.local
NEXT_PUBLIC_APP_STORE_URL=https://apps.apple.com/app/idXXXXXXXX
```

Without this env var, the CTA falls back to a placeholder App Store path.

## Deploy

Deploy the `website/` folder to Vercel and attach the domain `expirea.martinmroc.design`. Point App Store Connect → App Privacy → Privacy Policy URL to `/privacy`.

## Design notes

- Light surface, brown UI (aligned with the LessWaste / Expirea iOS app)
- Primary CTAs use dark brown (`#461E18`)
- Typography (system, same as the app): **SF Rounded** for headlines / UI, **SF Display** for body text
  (`ui-rounded` / `SF Pro Rounded` + `SF Pro Display` on Apple; system fallbacks elsewhere)
