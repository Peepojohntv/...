import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { env } from "@/lib/env";
import { getUniverseStats } from "@/lib/roblox";

export async function GET(req: NextRequest) {
  const auth = req.headers.get("authorization");
  if (!env.cronSecret || auth !== `Bearer ${env.cronSecret}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const items = await prisma.watchlistItem.findMany();
  const universeIds = [...new Set(items.map((i) => i.universeId))];
  const stats = await getUniverseStats(universeIds);
  const byUniverse = new Map(stats.map((s) => [String(s.id), s]));

  const createOps = items.flatMap((item) => {
    const game = byUniverse.get(item.universeId);
    if (!game) return [];
    if (game.playing <= item.thresholdPlayers) return [];

    return prisma.notification.create({
      data: {
        userId: item.userId,
        universeId: item.universeId,
        message: `${item.nickname ?? game.name}: ${game.playing} Spieler online (> ${item.thresholdPlayers})`
      }
    });
  });

  await prisma.$transaction(createOps);

  return NextResponse.json({ ok: true, created: createOps.length });
}
