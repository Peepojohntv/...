import { z } from "zod";

export const watchlistSchema = z.object({
  universeId: z.string().min(1),
  placeId: z.string().optional(),
  nickname: z.string().max(80).optional(),
  thresholdPlayers: z.number().int().nonnegative().max(100000)
});

export const settingsSchema = z.object({
  defaultThresholdPlayers: z.number().int().nonnegative().max(100000)
});
