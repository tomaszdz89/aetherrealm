import { SKILLS } from "../constants";
import { Zap, Coins, Target } from "lucide-react";
import type { LucideIcon } from "lucide-react";

const colorMap = {
  emerald: "bg-emerald-600/20 text-emerald-400",
  yellow: "bg-yellow-600/20 text-yellow-400",
  blue: "bg-blue-600/20 text-blue-400",
};
type SkillColor = (typeof SKILLS)[keyof typeof SKILLS]["color"];

type Skill = {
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
};

interface SkillProps {
  skill: Skill;
}

export default function SkillCard({ skill }: SkillProps) {
  const ICONS: Record<string, LucideIcon> = {
    Zap,
    Coins,
    Target,
  };
  const Icon = ICONS[skill.icon];
  return (
    <div className="glass flex flex-col rounded-[3rem] border-white/5 p-8">
      <div className="mb-8 flex items-center gap-5">
        <div
          className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl ${colorMap[skill.color as SkillColor]}`}
        >
          <Icon size={30} className={`text-${skill.color}-400`} />
        </div>
        <p className="fint-black font-cabinet text-4xl tracking-tight uppercase">
          {skill.label}
        </p>
      </div>
      <p className="mb-6 text-sm leading-relaxed text-slate-400">
        {skill.description}
      </p>
      <div className="mt-auto">
        <table className="w-full">
          <thead className="bg-white/5 text-xs font-black tracking-wider text-slate-400 uppercase">
            <tr>
              <th className="px-4 py-2">lvl</th>
              <th className="px-4 py-2">bonus</th>
              <th className="px-4 py-2">cost</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-white/5 text-sm font-semibold text-slate-200">
            {skill.levels.map((level) => (
              <tr
                key={level.level}
                className={
                  level.level === 0
                    ? "opacity-40"
                    : "opacity-100 hover:bg-white/2"
                }
              >
                <td className="px-4 py-1.5 text-center font-black text-slate-500">
                  {level.level}
                </td>
                <td className="px-4 py-1.5 text-center font-black text-purple-400">
                  {level.bonus}%
                </td>
                <td className="px-4 py-1.5 text-center font-black text-yellow-500">
                  {" "}
                  {level.level === 0 ? "base" : level.cost}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
