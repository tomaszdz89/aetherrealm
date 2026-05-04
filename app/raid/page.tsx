import { getServerSession } from "@/lib/get-session";
import prisma from "@/lib/prisma";
import { redirect } from "next/navigation";
import { SKILLS, RAID_COOLDOWN } from "../constants";
import { getUserRank } from "@/app/helpers/user";
import RaidCounter from "../components/RaidCounter";
import SkillUpgrade from "../components/SkillUpgrade";
import RaidsWrapper from "../components/RaidsWrapper";

import {
  User,
  ShieldCheck,
  Trophy,
  Activity,
  Coins,
  Sparkles,
  Hourglass,
  Info,
} from "lucide-react";

export default async function RaidPage() {
  const session = await getServerSession();
  const user = session?.user;

  if (!user) {
    redirect("/login");
  }

  const userRank = getUserRank(user.id);

  const lastRaid = await prisma.raid.findFirst({
    where: {
      userId: session?.user.id,
    },
    orderBy: {
      timestamp: "desc",
    },
  });

  let nextRaidTime: number | null = null;

  let isCooldown = false;

  if (lastRaid) {
    nextRaidTime = new Date(lastRaid.timestamp).getTime() + RAID_COOLDOWN;
    isCooldown = Date.now() <= nextRaidTime;
  }

  type SkillType = "exp" | "gold" | "chance";

  function getSkillBonus(level: number, skillName: SkillType): number {
    const skillBonus = SKILLS[skillName].levels[level];

    return skillBonus.bonus;
  }

  const totalLevels = Object.values(SKILLS).reduce(
    (sum, skill) => sum + (skill.levels.length - 1),
    0,
  );

  return (
    <main className="mx-auto w-full max-w-7xl flex-1 space-y-12 px-6 pt-32 pb-20">
      <section className="glass overflow-hidden rounded-[3rem] border-white/5 p-8 lg:p-12">
        <div className="space-y-12">
          <div className="flex flex-col items-center justify-center gap-6 text-center">
            <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-[2.5rem] bg-linear-to-br from-blue-600 to-purple-700 shadow-2xl shadow-blue-500/20">
              <User size={50} />
            </div>
            <div>
              <h1 className="text-5xl leading-none font-black tracking-tighter uppercase italic">
                {user.name}
              </h1>
              <div className="items center mt-3 flex items-center justify-center gap-2 text-sm font-bold tracking-widest text-slate-400 uppercase">
                <ShieldCheck size={18} className="text-blue-400" />
                <p>Ascendant Weaver</p>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div className="flex flex-col justify-between gap-4 border-t border-white/10 pt-12 md:flex-row md:items-end">
              <div>
                <p className="label">Performance metrics</p>
                <p className="text-3xl font-black tracking-tighter uppercase italic">
                  Your progression
                </p>
              </div>
              <div className="glass flex w-fit items-center justify-center rounded-full border-blue-500/10 px-3 py-2">
                <span className="text-[8px] font-black tracking-widest text-slate-500 uppercase">
                  Season alpha
                </span>
              </div>
            </div>
            <div className="grid-cols1 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              <div className="glass rounded-[2.5rem] border-white/5 p-6">
                <div className="mb-6 flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/20">
                    <Trophy className="text-blue-400" />
                  </div>
                  <span className="text-[8px] font-black tracking-widest text-slate-500 uppercase">
                    Global
                  </span>
                </div>
                <p className="mb-1 text-[10px] font-black tracking-widest text-slate-500 uppercase">
                  Current rank
                </p>
                <p className="text-4xl font-black tracking-tighter italic">
                  #{userRank}
                </p>
              </div>

              <div className="glass rounded-[2.5rem] border-white/5 p-6">
                <div className="mb-6 flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-500/20">
                    <Activity className="text-purple-400" />
                  </div>
                  <span className="text-[8px] font-black tracking-widest text-slate-500 uppercase">
                    total
                  </span>
                </div>
                <p className="mb-1 text-[10px] font-black tracking-widest text-slate-500 uppercase">
                  experience
                </p>
                <p className="text-4xl font-black tracking-tighter italic">
                  {user.exp}
                </p>
              </div>

              <div className="glass rounded-[2.5rem] border-white/5 p-6">
                <div className="mb-6 flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/20">
                    <Coins className="text-amber-400" />
                  </div>
                  <span className="text-[8px] font-black tracking-widest text-slate-500 uppercase">
                    Stash
                  </span>
                </div>
                <p className="mb-1 text-[10px] font-black tracking-widest text-slate-500 uppercase">
                  Gold
                </p>
                <p className="text-4xl font-black tracking-tighter italic">
                  {user.gold}
                </p>
              </div>

              <div className="glass rounded-[2.5rem] border-white/5 p-6">
                <div className="mb-6 flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-500/20">
                    <Sparkles className="text-cyan-400" />
                  </div>
                  <span className="text-[8px] font-black tracking-widest text-slate-500 uppercase">
                    Mastery
                  </span>
                </div>
                <p className="mb-1 text-[10px] font-black tracking-widest text-slate-500 uppercase">
                  Skills unlocked
                </p>
                <p className="text-4xl font-black tracking-tighter italic">
                  {user.skillChance + user.skillGold + user.skillExp} /{" "}
                  {totalLevels}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <div>
          <p className="label">Featured skills</p>
          <p className="text-3xl font-black tracking-tighter uppercase italic">
            Upgrade skills for bonuses
          </p>
        </div>

        {SKILLS && (
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 lg:grid-cols-3">
            {Object.entries(SKILLS).map(([key, skill]) => (
              <SkillUpgrade
                key={key}
                skillKey={key}
                skill={skill}
                userSkill={user?.[skill.dbField as keyof typeof user] as number}
                userGold={user.gold}
              />
            ))}
          </div>
        )}
      </section>

      <section className="space-y-6">
        <div>
          <p className="label">time</p>
          <p className="text-3xl font-black tracking-tighter uppercase italic">
            Cooldown counter
          </p>
        </div>

        <div className="glass flex h-full flex-col items-center justify-center rounded-[3rem] border-white/5 p-10 text-center">
          <div className="mb-10 flex max-w-xl items-start gap-4 rounded-3xl border border-blue-500/20 bg-blue-500/10 p-5 text-left backdrop-blur-md">
            <Info className="shrink-0 text-blue-400" size={24} />
            <div className="space-y-1">
              <h4 className="text-[10px] font-black tracking-widest text-blue-400 uppercase">
                Alpha Season Advisory
              </h4>
              <p className="text-[11px] leading-relaxed font-medium text-slate-300 italic">
                We are currently in the{" "}
                <span className="font-bold tracking-tight text-white">
                  alpha season
                </span>
                . During this phase, the cooldown is reduced to{" "}
                <span className="font-bold tracking-tight text-blue-400">
                  30 seconds
                </span>
                . Once the tournament goes live, it will increase to{" "}
                <span className="font-bold tracking-tight text-blue-400">
                  1 hour
                </span>
                .
              </p>
            </div>
          </div>
          <Hourglass
            className="mb-6 animate-pulse text-5xl text-blue-400"
            size={48}
          />
          <p className="mb-2 text-[10px] font-black tracking-widest text-slate-500 uppercase">
            next raid available in
          </p>

          <RaidCounter nextRaidTime={nextRaidTime} />
        </div>
      </section>

      <section className="space-y-6">
        <div>
          <p className="label">Available now</p>
          <p className="text-3xl font-black tracking-tighter uppercase italic">
            Raids
          </p>
        </div>
      </section>
      <RaidsWrapper user={user} isCooldown={isCooldown} />
    </main>
  );
}
