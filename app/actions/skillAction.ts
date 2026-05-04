"use server";

import { SKILLS, SkillType } from "../constants";
import prisma from "@/lib/prisma";
import { getServerSession } from "@/lib/get-session";
import { revalidatePath } from "next/cache";

export const skillAction = async (formdata: FormData) => {
  const session = await getServerSession();
  const user = session?.user;

  if (!user) {
    return "User not found";
  }

  const rawSkillName = formdata.get("skillName");

  if (typeof rawSkillName !== "string" || !(rawSkillName in SKILLS)) {
    return "Invalid skill Name";
  }

  const skillName = rawSkillName as SkillType;
  const dbField = SKILLS[skillName].dbField;
  const maxLvl = SKILLS[skillName].levels.length - 1;

  const dbUser = await prisma.user.findUnique({
    where: { id: user.id },
    select: { gold: true, skillChance: true, skillExp: true, skillGold: true },
  });

  if (!dbUser) return "User not found";

  const userGold = dbUser.gold;
  const userSkill = dbUser[dbField];

  if (userSkill >= maxLvl) {
    return `${SKILLS[skillName].label} is already at Level ${userSkill} (Max)`;
  }

  const upgradeCost = SKILLS[skillName].levels[userSkill + 1].cost;

  if (userGold < upgradeCost) {
    return "You dont have enough gold for upgrade this skill";
  }

  try {
    await prisma.user.update({
      where: { id: user.id },
      data: {
        [dbField]: { increment: 1 },
        gold: { decrement: upgradeCost },
      },
    });

    revalidatePath("/test");
    return String(
      `Skill ${SKILLS[skillName].label} has been upgraded successfully`,
    );
  } catch (error) {
    return "Database Error";
  }
};
