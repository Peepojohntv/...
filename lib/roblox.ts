import crypto from "crypto";
import { env } from "./env";

const AUTH_BASE = "https://apis.roblox.com/oauth/v1";

export function createOauthState() {
  return crypto.randomBytes(16).toString("hex");
}

export function createCodeVerifier() {
  return crypto.randomBytes(32).toString("base64url");
}

export function createCodeChallenge(verifier: string) {
  return crypto.createHash("sha256").update(verifier).digest("base64url");
}

export function robloxOauthUrl(state: string, codeChallenge: string) {
  const url = new URL(`${AUTH_BASE}/authorize`);
  url.searchParams.set("client_id", env.clientId);
  url.searchParams.set("redirect_uri", env.redirectUri);
  url.searchParams.set("response_type", "code");
  url.searchParams.set("scope", "openid profile");
  url.searchParams.set("state", state);
  url.searchParams.set("code_challenge", codeChallenge);
  url.searchParams.set("code_challenge_method", "S256");
  return url.toString();
}

export async function exchangeCodeForToken(code: string, verifier: string) {
  const response = await fetch(`${AUTH_BASE}/token`, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded"
    },
    body: new URLSearchParams({
      grant_type: "authorization_code",
      client_id: env.clientId,
      client_secret: env.clientSecret,
      redirect_uri: env.redirectUri,
      code,
      code_verifier: verifier
    }).toString(),
    cache: "no-store"
  });

  if (!response.ok) {
    throw new Error(`Token exchange failed: ${response.status}`);
  }

  return (await response.json()) as { access_token: string };
}

export async function getRobloxUser(accessToken: string) {
  const response = await fetch(`${AUTH_BASE}/userinfo`, {
    headers: {
      Authorization: `Bearer ${accessToken}`
    },
    cache: "no-store"
  });

  if (!response.ok) {
    throw new Error("Could not fetch Roblox user profile.");
  }

  return (await response.json()) as { sub: string; preferred_username?: string; name?: string };
}

export async function getAvatarHeadshot(userId: string) {
  const url = new URL("https://thumbnails.roblox.com/v1/users/avatar-headshot");
  url.searchParams.set("userIds", userId);
  url.searchParams.set("size", "150x150");
  url.searchParams.set("format", "Png");
  url.searchParams.set("isCircular", "false");

  const response = await fetch(url.toString(), { cache: "no-store" });
  if (!response.ok) return null;
  const data = (await response.json()) as { data?: Array<{ imageUrl?: string }> };
  return data.data?.[0]?.imageUrl ?? null;
}

export async function getUniverseStats(universeIds: string[]) {
  if (!universeIds.length) return [];
  const url = new URL("https://games.roblox.com/v1/games");
  url.searchParams.set("universeIds", universeIds.join(","));

  const res = await fetch(url.toString(), { next: { revalidate: 60 } });
  if (!res.ok) {
    throw new Error("Games endpoint unavailable.");
  }

  const data = (await res.json()) as {
    data: Array<{
      id: number;
      name: string;
      description: string;
      playing: number;
      visits: number;
      favoritedCount?: number;
    }>;
  };

  return data.data;
}
