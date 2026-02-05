import Link from "next/link";
import { redirect } from "next/navigation";
import { requireCurrentUser } from "@/lib/current-user";
import { prisma } from "@/lib/prisma";
import { getUniverseStats } from "@/lib/roblox";

export default async function DashboardPage() {
  const user = await requireCurrentUser();
  if (!user) redirect("/");

  const watchlist = await prisma.watchlistItem.findMany({ where: { userId: user.id }, orderBy: { createdAt: "desc" } });
  const gameMap = new Map<number, Awaited<ReturnType<typeof getUniverseStats>>[number]>();
  if (watchlist.length) {
    try {
      const stats = await getUniverseStats(watchlist.map((item) => item.universeId));
      stats.forEach((game) => gameMap.set(game.id, game));
    } catch {
      // official endpoint can fail due to limits/network; UI handles placeholders.
    }
  }

  return (
    <div className="space-y-6">
      <section className="rounded-xl border border-slate-300 p-4 dark:border-slate-700">
        <h2 className="text-xl font-semibold">Profil</h2>
        <div className="mt-3 flex items-center gap-4">
          {user.avatarUrl ? <img src={user.avatarUrl} alt="avatar" className="h-16 w-16 rounded-full" /> : null}
          <div>
            <p>Name: {user.robloxName}</p>
            <p>UserId: {user.robloxUserId}</p>
          </div>
        </div>
      </section>

      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Watchlist</h2>
          <Link href="/watchlist/new" className="rounded bg-blue-600 px-3 py-2 text-white">
            Add Game
          </Link>
        </div>
        <div className="overflow-x-auto rounded-xl border border-slate-300 dark:border-slate-700">
          <table className="min-w-full text-sm">
            <thead className="bg-slate-200 dark:bg-slate-800">
              <tr>
                <th className="px-3 py-2 text-left">UniverseId</th>
                <th className="px-3 py-2 text-left">Nickname</th>
                <th className="px-3 py-2 text-left">Spieler</th>
                <th className="px-3 py-2 text-left">Visits</th>
                <th className="px-3 py-2 text-left">Favorites</th>
              </tr>
            </thead>
            <tbody>
              {watchlist.map((item) => {
                const game = gameMap.get(Number(item.universeId));
                return (
                  <tr key={item.id} className="border-t border-slate-200 dark:border-slate-700">
                    <td className="px-3 py-2">{item.universeId}</td>
                    <td className="px-3 py-2">{item.nickname ?? "-"}</td>
                    <td className="px-3 py-2">{game?.playing ?? "Placeholder"}</td>
                    <td className="px-3 py-2">{game?.visits ?? "Placeholder"}</td>
                    <td className="px-3 py-2">{game?.favoritedCount ?? "Nicht offiziell verfügbar"}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
