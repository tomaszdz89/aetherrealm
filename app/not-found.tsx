import { Wind } from "lucide-react";
import Link from "next/link";

export default function NotFoundPage() {
  return (
    <main className="flex items-center justify-center px-6 pt-32 pb-20">
      <div className="flex w-full max-w-3xl flex-col items-center gap-12 text-center md:gap-16">
        <div className="glass flex h-32 w-32 items-center justify-center rounded-full border-blue-400/30 md:h-40 md:w-40">
          <Wind size={50} className="text-blue-400" />
        </div>
        <div className="space-y-12">
          <h2 className="font-cabinet text-5xl leading-none font-black tracking-tighter uppercase italic md:text-8xl">
            Lost in the <span className="text-blue-400">void</span>
          </h2>
          <div className="mx-auto h-1 w-24 rounded-full bg-linear-to-r from-blue-500 to-purple-600 opacity-50"></div>
          <div className="mx-auto max-w-xl">
            <p className="text-base leading-relaxed font-medium tracking-tight text-slate-400 uppercase md:text-xl">
              the thread you were following has snapped. this coordinate does
              not exist in the aether. you have drifted into the deep resonance
              where even echoes fade.
            </p>
          </div>
          <div>
            <Link
              className="mt-2 rounded-xl bg-linear-to-br from-blue-600 to-blue-500 px-8 py-3 text-xs font-black tracking-widest text-slate-100 uppercase shadow-xl shadow-blue-600/30 transition-transform hover:scale-105"
              href={"/"}
            >
              return to home
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
