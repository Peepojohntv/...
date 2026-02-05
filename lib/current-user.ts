import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

export async function requireCurrentUser() {
  const session = await getSession();
  if (!session?.sub) return null;

  const user = await prisma.user.findUnique({ where: { id: session.sub } });
  return user;
}
