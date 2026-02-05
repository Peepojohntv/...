"use client";

import { useState } from "react";

export default function SettingsPage() {
  const [dark, setDark] = useState(false);
  const [threshold, setThreshold] = useState(10);

  function toggleDarkMode() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("bb-theme", next ? "dark" : "light");
  }

  async function save() {
    await fetch("/api/watchlist", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ defaultThresholdPlayers: threshold })
    });
  }

  return (
    <section className="space-y-3 rounded-xl border border-slate-300 p-4 dark:border-slate-700">
      <h1 className="text-2xl font-semibold">Settings</h1>
      <label className="flex items-center gap-3">
        <input type="checkbox" checked={dark} onChange={toggleDarkMode} />
        Dark Mode
      </label>
      <label className="block">
        Default Threshold
        <input
          type="number"
          value={threshold}
          onChange={(e) => setThreshold(Number(e.target.value))}
          className="mt-1 w-full rounded border p-2"
        />
      </label>
      <button onClick={save} className="rounded bg-blue-600 px-3 py-2 text-white">
        Save
      </button>
    </section>
  );
}
