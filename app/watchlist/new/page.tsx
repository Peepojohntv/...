"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function NewWatchlistPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  async function onSubmit(formData: FormData) {
    setLoading(true);
    setError(null);
    const payload = {
      universeId: formData.get("universeId"),
      placeId: formData.get("placeId") || undefined,
      nickname: formData.get("nickname") || undefined,
      thresholdPlayers: Number(formData.get("thresholdPlayers"))
    };

    const res = await fetch("/api/watchlist", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    setLoading(false);
    if (!res.ok) {
      setError("Konnte Watchlist-Item nicht anlegen.");
      return;
    }

    router.push("/dashboard");
  }

  return (
    <form
      action={onSubmit}
      className="space-y-3 rounded-xl border border-slate-300 p-4 dark:border-slate-700"
    >
      <h1 className="text-2xl font-semibold">Watchlist Game hinzufügen</h1>
      <input name="universeId" required placeholder="UniverseId" className="w-full rounded border p-2" />
      <input name="placeId" placeholder="PlaceId (optional)" className="w-full rounded border p-2" />
      <input name="nickname" placeholder="Nickname" className="w-full rounded border p-2" />
      <input
        name="thresholdPlayers"
        type="number"
        defaultValue={10}
        min={0}
        className="w-full rounded border p-2"
      />
      {error ? <p className="text-sm text-red-500">{error}</p> : null}
      <button disabled={loading} className="rounded bg-blue-600 px-3 py-2 text-white">
        {loading ? "Speichern..." : "Speichern"}
      </button>
    </form>
  );
}
