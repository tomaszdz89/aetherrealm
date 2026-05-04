import { Crown, Coins, Sparkles, ShieldOff } from "lucide-react";

interface RaidResult {
  name: string;
  success: boolean;
  expGained: number;
  goldGained: number;
}

interface RaidScoreProps {
  success: boolean;
  onClose: () => void;
  modalData: RaidResult;
}

export default function RaidScore({
  success,
  onClose,
  modalData,
}: RaidScoreProps) {
  return (
    <div className="bg-gradient fixed inset-0 z-50 flex min-h-screen items-center justify-center p-6 text-slate-100">
      <div className="glass relative w-full max-w-xl rounded-[3rem] p-10 text-center shadow-2xl md:p-14">
        <div className="mb-8 flex justify-center">
          {success ? (
            <div className="flex h-24 w-24 items-center justify-center rounded-full border border-blue-500/30 bg-linear-to-br from-blue-500/20 to-purple-600/20 md:h-32 md:w-32">
              <Crown
                size={60}
                className="text-blue-400 drop-shadow-[0_0_15px_rgba(96,165,250,0.8)]"
              />
            </div>
          ) : (
            <div className="flex h-24 w-24 items-center justify-center rounded-full border border-red-500/30 bg-linear-to-br from-red-500/20 to-orange-600/20 md:h-32 md:w-32">
              <ShieldOff
                size={60}
                className="text-red-400 drop-shadow-[0_0_15px_rgba(239,68,68,0.8)]"
              />
            </div>
          )}
        </div>

        <div className="mb-10 space-y-4">
          <h3
            className={`${success ? "text-blue-400" : "text-red-400"} text-xs font-black tracking-widest uppercase`}
          >
            {success ? "Mission accomplished" : "mission failed"}
          </h3>
          <h1 className="text-4xl leading-tight font-black tracking-tighter uppercase italic md:text-5xl">
            {modalData.name}{" "}
            <span className={`${success ? "text-blue-400" : "text-red-400"}`}>
              raid
            </span>
          </h1>
          <p className="mx-auto max-w-sm text-lg leading-relaxed font-medium text-slate-400">
            {success
              ? "You successfully won and gained the following resonance from thexpedition"
              : "You were unlucky. You didnt make any progress. Try your luck next time!"}
          </p>
        </div>

        <div className="mb-12 grid grid-cols-2 gap-4">
          <div className="flex flex-col items-center gap-3 rounded-3xl border border-white/10 p-5">
            <div
              className={`${success ? "border-yellow-500/20 bg-yellow-500/10" : "border-slate-500/20 bg-slate-500/10"} flex h-12 w-12 items-center justify-center rounded-xl border`}
            >
              <Coins
                className={`${success ? "text-yellow-500" : "text-slate-500"}`}
              />
            </div>
            <div className="text-center">
              <p className="text-[10px] font-black tracking-widest text-slate-500 uppercase">
                Gold
              </p>
              <p
                className={`${success ? "text-slate-100" : "text-slate-500"} text-2xl font-black italic`}
              >
                {success ? `+ ${modalData.goldGained}` : "0"}
              </p>
            </div>
          </div>
          <div className="flex flex-col items-center gap-3 rounded-3xl border border-white/10 p-5">
            <div
              className={`${success ? "border-blue-500/20 bg-blue-500/10" : "border-slate-500/20 bg-slate-500/10"} flex h-12 w-12 items-center justify-center rounded-xl border`}
            >
              <Sparkles
                className={`${success ? "text-blue-400" : "text-slate-500"}`}
              />
            </div>
            <div className="text-center">
              <p className="text-[10px] font-black tracking-widest text-slate-500 uppercase">
                Experience
              </p>
              <p
                className={`${success ? "text-slate-100" : "text-slate-500"} text-2xl font-black italic`}
              >
                {success ? `+ ${modalData.expGained}` : "0"}
              </p>
            </div>
          </div>
        </div>

        <div>
          <button
            onClick={onClose}
            className={`${success ? "from-blue-600 to-blue-500 shadow-blue-500/20" : "from-red-600 to-orange-600 shadow-red-500/20"} mx-auto flex w-full cursor-pointer justify-center rounded-2xl bg-linear-to-r px-8 py-4 text-xs font-black tracking-widest text-white uppercase shadow-xl transition-all hover:scale-[1.02] sm:w-2/3`}
          >
            continue
          </button>
        </div>
      </div>
    </div>
  );
}
