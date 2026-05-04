"use client";

import { skillAction } from "../actions/skillAction";

interface Skill {
  icon: string;
  color: string;
  dbField: string;
  label: string;
  description: string;
  levels: readonly {
    level: number;
    bonus: number;
    cost: number;
  }[];
}

interface SkillUpgradeProps {
  userSkill: number;
  skill: Skill;
  userGold: number;
  skillKey: string;
}

export default function SkillUpgrade({
  userSkill,
  skill,
  userGold,
  skillKey,
}: SkillUpgradeProps) {
  const isMaxLvl = userSkill === skill.levels.length - 1;
  const upgradeCost = !isMaxLvl ? skill.levels[userSkill + 1].cost : null;
  const hasUpgradeGold = upgradeCost !== null && userGold >= upgradeCost;

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    const result = await skillAction(formData);
  };

  console.log(skill.label);
  return (
    <div className="glass flex h-full flex-col justify-between rounded-4xl border-white/5 p-6">
      <div className="space-y-4">
        <h4 className="text-xl font-black tracking-tight uppercase">
          {skill.label}
        </h4>
        <p className="mt-1 text-xs leading-relaxed text-slate-400">
          {skill.description}
        </p>

        <div className="flex shrink-0 gap-1.5">
          {Array.from({ length: skill.levels.length - 1 }, (_, i) => {
            const active = userSkill > i;

            return (
              <div
                key={i}
                className={`${active ? "skill-dot active" : "skill-dot"}`}
              ></div>
            );
          })}
        </div>

        {isMaxLvl ? (
          <button
            disabled
            className="trackind-widest mt-8 w-full rounded-xl bg-slate-700 py-3 text-xs font-black text-slate-400 uppercase"
          >
            max skill
          </button>
        ) : !hasUpgradeGold ? (
          <button
            disabled
            className="trackind-widest mt-8 w-full rounded-xl bg-slate-700 py-3 text-xs font-black text-slate-400 uppercase"
          >
            {upgradeCost}
          </button>
        ) : (
          <form onSubmit={handleSubmit}>
            <input type="hidden" name="skillName" value={skillKey} />
            <button className="mt-8 w-full cursor-pointer rounded-xl bg-blue-600 py-3 text-xs font-black tracking-widest text-white uppercase shadow-lg shadow-blue-600/20 transition-all hover:bg-blue-300">
              {upgradeCost}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
