import { redirect } from "next/navigation";
import { requireCurrentUser } from "@/lib/current-user";
import { prisma } from "@/lib/prisma";

export default async function NotificationsPage() {
  const user = await requireCurrentUser();
  if (!user) redirect("/");

  const notifications = await prisma.notification.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
    take: 100
  });

  return (
    <section className="space-y-3">
      <h1 className="text-2xl font-semibold">Notifications</h1>
      {notifications.map((n) => (
        <article key={n.id} className="rounded border border-slate-300 p-3 dark:border-slate-700">
          <p>{n.message}</p>
          <p className="text-xs text-slate-500">{new Date(n.createdAt).toLocaleString()}</p>
          <p className="text-xs">{n.readAt ? "Read" : "Unread"}</p>
        </article>
      ))}
    </section>
  );
}
