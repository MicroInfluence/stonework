export function getSiteUrl(): string {
  const configured =
    process.env.APP_URL?.trim() ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL.trim()}`
      : "");

  if (configured) {
    return configured.replace(/\/$/, "");
  }

  return "https://swhil.microinfluence.com.ng";
}
