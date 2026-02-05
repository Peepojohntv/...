import "./globals.css";
import type { Metadata } from "next";
import Link from "next/link";
import { ThemeScript } from "@/components/theme-script";
import { PwaRegister } from "@/components/pwa-register";

export const metadata: Metadata = {
  title: "BloxBuddy",
  description: "Roblox Companion Dashboard",
  manifest: "/manifest.webmanifest"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de">
      <body>
        <ThemeScript />
        <PwaRegister />
        <header className="border-b border-slate-300 bg-white/80 px-4 py-3 dark:border-slate-800 dark:bg-slate-900/80">
          <nav className="mx-auto flex max-w-5xl items-center gap-4">
            <Link href="/" className="font-bold">
              BloxBuddy
            </Link>
            <Link href="/dashboard">Dashboard</Link>
            <Link href="/notifications">Notifications</Link>
            <Link href="/settings">Settings</Link>
          </nav>
        </header>
        <main className="mx-auto max-w-5xl px-4 py-8">{children}</main>
      </body>
    </html>
  );
}
