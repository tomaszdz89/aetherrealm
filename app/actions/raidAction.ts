"use server";

import { RAIDS, SKILLS, RAID_COOLDOWN } from "../constants";
import prisma from "@/lib/prisma";
import { getServerSession } from "@/lib/get-session";
import { revalidatePath } from "next/cache";

type RaidResult =
  | string
  | {
      name: string;
      success: boolean;
      expGained: number;
      goldGained: number;
    };

export const raidAction = async (formdata: FormData): Promise<RaidResult> => {
  const session = await getServerSession();
  const user = session?.user;
  const userId = user?.id;

  const raidId = Number(formdata.get("raidId"));

  const raidDetails = RAIDS.find((raid) => raid.id === raidId);

  type SkillType = "exp" | "gold" | "chance";

  function getSkillBonus(level: number, skillName: SkillType): number {
    const skillBonus = SKILLS[skillName].levels[level];

    return skillBonus.bonus;
  }

  if (!raidDetails) {
    return "Raid not founded";
  }

  if (!user) {
    return "User not found";
  }

  try {
    const lastRaid = await prisma.raid.findFirst({
      where: {
        userId: session?.user.id,
      },
      orderBy: {
        timestamp: "desc",
      },
    });

    let isCooldown = false;
    let nextRaidTime: number | null = null;
    if (lastRaid) {
      nextRaidTime = new Date(lastRaid.timestamp).getTime() + RAID_COOLDOWN;
      isCooldown = Date.now() <= nextRaidTime;
    }

    if (isCooldown) {
      return `You need to rest before next raid`;
    }

    const finalSuccessChance =
      raidDetails.successChance + getSkillBonus(user.skillChance, "chance");

    if (Math.random() * 100 < finalSuccessChance) {
      const calcExp = Math.round(
        raidDetails.exp * (1 + getSkillBonus(user.skillExp, "exp") / 100),
      );
      const calcGold = Math.round(
        raidDetails.gold * (1 + getSkillBonus(user.skillGold, "gold") / 100),
      );

      await prisma.$transaction([
        prisma.raid.create({
          data: {
            name: raidDetails.name,
            timestamp: new Date(),
            success: true,
            expGained: calcExp,
            goldGained: calcGold,
            user: {
              connect: { id: userId },
            },
          },
        }),

        prisma.user.update({
          where: { id: userId },
          data: {
            exp: { increment: calcExp },
            gold: { increment: calcGold },
          },
        }),
      ]);
      return {
        name: raidDetails.name,
        success: true,
        expGained: calcExp,
        goldGained: calcGold,
      };
    } else {
      await prisma.raid.create({
        data: {
          name: raidDetails.name,
          timestamp: new Date(),
          success: false,
          expGained: 0,
          goldGained: 0,
          user: {
            connect: { id: userId },
          },
        },
      });
      return {
        name: raidDetails.name,
        success: false,
        expGained: 0,
        goldGained: 0,
      };
    }
  } catch (error) {
    return "Unexpected Error";
  } finally {
    revalidatePath("/raid");
  }
};
