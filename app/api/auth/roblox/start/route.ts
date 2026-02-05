import { NextResponse } from "next/server";
import { createCodeChallenge, createCodeVerifier, createOauthState, robloxOauthUrl } from "@/lib/roblox";

export async function GET() {
  const state = createOauthState();
  const verifier = createCodeVerifier();
  const challenge = createCodeChallenge(verifier);
  const redirect = robloxOauthUrl(state, challenge);

  const response = NextResponse.redirect(redirect);
  response.cookies.set("rbx_oauth_state", state, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 600
  });
  response.cookies.set("rbx_oauth_verifier", verifier, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 600
  });

  return response;
}
