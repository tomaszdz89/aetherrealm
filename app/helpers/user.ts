import prisma from "@/lib/prisma";

export async function getUserRank(userId: string): Promise<number | null> {
  const userExp = await prisma.user.findUnique({
    where: { id: userId },
    select: { exp: true },
  });

  if (!userExp) return null;

  return (
    (await prisma.user.count({
      where: { exp: { gt: userExp.exp } },
    })) + 1
  );
}
