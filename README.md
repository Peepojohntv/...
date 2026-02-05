# BloxBuddy (MVP Starter)

BloxBuddy ist eine Roblox-Companion-Web-App (PWA-fähig) für Profilanzeige, Watchlist und In-App-Notifications.

## MVP-Konzept
- **Ziele:** Roblox OAuth Login, eigenes Dashboard, Watchlist-Verwaltung, Game-Basisdaten via offizielle Roblox-Endpoints, In-App-Benachrichtigungen via Polling/Cron.
- **Nicht-Ziele:** Cheats, Exploits, Auto-Farming, Passwort-Login, nicht-offizielle/gescrapte Roblox-Daten.

## Roblox OAuth App anlegen (offiziell)
1. Im Roblox Creator Dashboard eine **OAuth 2.0 Application** erstellen.
2. Redirect URI setzen auf:
   - lokal: `http://localhost:3000/api/auth/roblox/callback`
   - prod: `https://<deine-domain>/api/auth/roblox/callback`
3. Client ID + Client Secret in ENV eintragen.
4. Scopes: `openid profile` (MVP).

## Offizielle API-Limits / Placeholder
- Spielerdaten kommen über `games.roblox.com/v1/games?universeIds=...`.
- Falls `favoritedCount` oder andere Felder nicht zurückkommen, zeigt die UI Placeholder (`Nicht offiziell verfügbar`).
- Werte, die Roblox nicht offiziell bereitstellt, sollten als **manuelle Eingabe** oder Placeholder behandelt werden.

## Datenbank (Supabase + Prisma)
1. Supabase Projekt erstellen.
2. `DATABASE_URL`/`DIRECT_URL` aus Supabase in `.env` eintragen.
3. Prisma Migration ausführen:
   ```bash
   npm install
   npx prisma generate
   npx prisma migrate dev --name init
   ```

## Lokal starten
```bash
npm install
cp .env.example .env
npm run dev
```

## Deployment auf Vercel
1. Repo nach Vercel importieren.
2. Alle ENV-Variablen aus `.env.example` in Vercel setzen.
3. `vercel.json` aktiviert einen Cron-Job, der `/api/cron/poll` aufruft.
4. Cron-Aufruf muss Header `Authorization: Bearer <CRON_SECRET>` senden (in Produktion über Vercel Scheduled Function Konfiguration oder Middleware/Proxy absichern).

## Security-Checkliste
- Keine Roblox-Passwörter erfassen/speichern.
- OAuth mit `state` + PKCE (`code_verifier`/`code_challenge`).
- Session nur in httpOnly Cookie.
- Tokens/Secrets nur über ENV.
- API-Routen prüfen Session serverseitig.
- Input-Validation mit Zod.
- Cron Endpoint mit Bearer Secret geschützt.
- Optional (empfohlen): zusätzliches Rate-Limiting (z. B. Upstash Redis).

## API-Übersicht
- `GET /api/auth/roblox/start`
- `GET /api/auth/roblox/callback`
- `POST /api/auth/logout`
- `GET/POST/PATCH/DELETE /api/watchlist`
- `GET/PATCH /api/notifications`
- `GET /api/cron/poll`
