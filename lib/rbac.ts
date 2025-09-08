import { prisma } from "@/lib/db";

export async function getUserRole(userId: string, teamId: string) {
  const m = await prisma.membership.findUnique({
    where: { userId_teamId: { userId, teamId } },
    select: { role: true },
  });
  return m?.role ?? null;
}

export function canManageTeam(role?: string | null) {
  return role === "OWNER" || role === "ADMIN";
}

