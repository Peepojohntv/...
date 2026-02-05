import { NextRequest, NextResponse } from "next/server";
import { createSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { exchangeCodeForToken, getAvatarHeadshot, getRobloxUser } from "@/lib/roblox";

export async function GET(req: NextRequest) {
  const code = req.nextUrl.searchParams.get("code");
  const state = req.nextUrl.searchParams.get("state");
  const expectedState = req.cookies.get("rbx_oauth_state")?.value;
  const verifier = req.cookies.get("rbx_oauth_verifier")?.value;

  if (!code || !state || !expectedState || !verifier || state !== expectedState) {
    return NextResponse.json({ error: "Invalid OAuth state" }, { status: 400 });
  }

  const tokenData = await exchangeCodeForToken(code, verifier);
  const profile = await getRobloxUser(tokenData.access_token);
  const avatar = await getAvatarHeadshot(profile.sub);

  const user = await prisma.user.upsert({
    where: { robloxUserId: profile.sub },
    update: {
      robloxName: profile.preferred_username ?? profile.name ?? "Unknown",
      avatarUrl: avatar
    },
    create: {
      robloxUserId: profile.sub,
      robloxName: profile.preferred_username ?? profile.name ?? "Unknown",
      avatarUrl: avatar
    }
  });

  const session = await createSession({
    sub: user.id,
    robloxUserId: user.robloxUserId,
    robloxName: user.robloxName
  });

  const response = NextResponse.redirect(new URL("/dashboard", req.url));
  response.cookies.set("bloxbuddy_session", session, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7
  });
  response.cookies.delete("rbx_oauth_state");
  response.cookies.delete("rbx_oauth_verifier");
  return response;
}
