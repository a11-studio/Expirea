export const site = {
  name: "Expirea",
  domain: "https://expirea.martinmroc.design",
  supportEmail: "martin@mroc.sk",
  dataController: "Martin Mroc",
  privacyLastUpdated: "September 27, 2026",
  termsLastUpdated: "July 2026",
  tagline: "Scan food. Track expiry. Waste less.",
  description:
    "Expirea helps you scan groceries, track expiry dates, get reminders, and cook from what’s already in your fridge — so less food goes to waste.",
} as const;

export function appStoreUrl(): string {
  return (
    process.env.NEXT_PUBLIC_APP_STORE_URL?.trim() ||
    "https://apps.apple.com/app/id6778392067"
  );
}
