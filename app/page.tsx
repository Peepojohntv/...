import Link from "next/link";

export default function LandingPage() {
  return (
    <section className="space-y-6">
      <h1 className="text-4xl font-bold">BloxBuddy</h1>
      <p className="max-w-2xl text-lg">
        Roblox‑Companion‑App für Profilübersicht, Watchlist und Benachrichtigungen mit offiziellen Roblox OAuth/Open APIs.
      </p>
      <Link
        href="/api/auth/roblox/start"
        className="inline-flex rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-500"
      >
        Mit Roblox einloggen
      </Link>
      <p className="text-sm text-slate-600 dark:text-slate-300">
        Keine Passwörter, keine Exploits, keine Cheats. Nur offizielle APIs.
      </p>
    </section>
  );
}
