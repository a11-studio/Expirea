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

Default CTA points to:

`https://apps.apple.com/app/id6778392067`

Override anytime with:

```bash
# .env.local or Vercel env
NEXT_PUBLIC_APP_STORE_URL=https://apps.apple.com/app/id6778392067
```

## Deploy

Deploy the `website/` folder to Vercel and attach the domain `expirea.martinmroc.design`. Point App Store Connect → App Privacy → Privacy Policy URL to `/privacy`.

## Design notes

- Light surface, brown UI (aligned with the LessWaste / Expirea iOS app)
- Primary CTAs use dark brown (`#461E18`)
- Typography (system, same as the app): **SF Rounded** for headlines / UI, **SF Display** for body text
  (`ui-rounded` / `SF Pro Rounded` + `SF Pro Display` on Apple; system fallbacks elsewhere)
