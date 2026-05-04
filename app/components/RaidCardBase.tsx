import Image from "next/image";
import { Zap, Coins, Target } from "lucide-react";

interface RaidCardProps {
  raid: {
    id: number;
    name: string;
    exp: number;
    gold: number;
    successChance: number;
    description: string;
    image: string;
  };
}

export default function RaidCard({ raid }: RaidCardProps) {
  return (
    <div className="glass flex h-full flex-col rounded-[3rem] p-8">
      <div className="mb-6 h-44 overflow-hidden">
        <Image src={raid.image} width={1000} height={1000} alt="" />
      </div>
      <h4 className="font-cabinet mb-3 text-3xl font-black uppercase">
        {raid.name}
      </h4>
      <p className="mb-8 text-sm leading-relaxed text-slate-400">
        {raid.description}
      </p>
      <div className="mt-auto space-y-3 border-t border-white/10 pt-6">
        <p className="mb-6 text-center text-xs font-black tracking-[0.5em] text-blue-400 uppercase">
          base rewards
        </p>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-slate-400">
            <Zap size={18} className="text-blue-500" />
            <div className="text-[10px] font-black tracking-widest uppercase">
              experience
            </div>
          </div>
          <div className="text-sm font-black text-blue-400">{raid.exp}</div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-slate-400">
            <Coins size={18} className="text-yellow-400" />
            <div className="text-[10px] font-black tracking-widest uppercase">
              gold reward
            </div>
          </div>
          <div className="text-sm font-black text-yellow-400">{raid.gold}</div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-slate-400">
            <Target size={18} className="text-emerald-400" />
            <div className="text-[10px] font-black tracking-widest uppercase">
              success chance
            </div>
          </div>
          <div className="text-sm font-black text-emerald-400">
            {raid.successChance}%
          </div>
        </div>
      </div>
    </div>
  );
}
