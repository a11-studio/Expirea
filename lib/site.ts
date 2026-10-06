export const site = {
  name: "Expirea",
  domain: "https://expirea.martinmroc.design",
  supportEmail: "martin@mroc.sk",
  dataController: "Martin Mroc",
  privacyLastUpdated: "October 2, 2026",
  termsLastUpdated: "July 2026",
  tagline: "Scan food. Track expiry. Waste less.",
  description:
    "Scan groceries, track expiry dates, get reminders, and waste less — on your iPhone. Optional Household Sharing and Expirea Pro for recipes and sync.",
} as const;

export function appStoreUrl(): string {
  return (
    process.env.NEXT_PUBLIC_APP_STORE_URL?.trim() ||
    "https://apps.apple.com/us/app/expirea/id6778392067"
  );
}
