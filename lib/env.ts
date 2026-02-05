const requiredEnv = [
  "DATABASE_URL",
  "ROBLOX_OAUTH_CLIENT_ID",
  "ROBLOX_OAUTH_CLIENT_SECRET",
  "ROBLOX_OAUTH_REDIRECT_URI",
  "APP_URL",
  "SESSION_SECRET"
] as const;

for (const key of requiredEnv) {
  if (!process.env[key]) {
    console.warn(`Missing env: ${key}`);
  }
}

export const env = {
  appUrl: process.env.APP_URL ?? "http://localhost:3000",
  clientId: process.env.ROBLOX_OAUTH_CLIENT_ID ?? "",
  clientSecret: process.env.ROBLOX_OAUTH_CLIENT_SECRET ?? "",
  redirectUri: process.env.ROBLOX_OAUTH_REDIRECT_URI ?? "",
  sessionSecret: process.env.SESSION_SECRET ?? "dev-secret",
  cronSecret: process.env.CRON_SECRET ?? ""
};
