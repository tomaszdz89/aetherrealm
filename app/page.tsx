import Link from "next/link";
import { RAIDS, SKILLS } from "./constants";

import {
  Sparkles,
  ArrowRight,
  Brain,
  AlarmClock,
  Dna,
  Compass,
  UserPlus,
  Zap,
  Award,
} from "lucide-react";
import RaidCard from "./components/RaidCardBase";
import SkillCard from "./components/SkillCard";

export default function Home() {
  return (
    <>
      <section className="px-6 pt-48 pb-32">
        <div className="mx-auto max-w-7xl text-center">
          <div className="glass mb-8 inline-flex animate-pulse items-center justify-center gap-2 rounded-full border-blue-500/20 px-4 py-1.5">
            <div className="text-blue-400">
              <Sparkles size={16} />
            </div>
            <div className="text-[10px] tracking-[0.2em] text-white uppercase">
              Alpha season: the glass echo
            </div>
          </div>
          <h1 className="font-cabinet mb-8 text-center text-7xl leading-none font-black tracking-tighter uppercase md:text-9xl">
            Master the <br />
            <span className="from-primary bg-linear-to-br to-[#a78bfa] bg-clip-text text-transparent">
              Ethereal void
            </span>
          </h1>
          <p className="mx-auto mb-12 max-w-2xl text-lg leading-relaxed text-slate-400 md:text-xl">
            Venture into a world where reality fractures. A solo-rpg experience
            crafted for those who dare to bridge the gap between dimensions.
          </p>
          <div className="flex flex-col items-center justify-center gap-6 text-lg sm:flex-row">
            <Link
              href="/register"
              className="flex items-center justify-center rounded-2xl bg-linear-to-br from-blue-600 to-blue-500 px-10 py-5 font-black text-slate-100 shadow-xl shadow-blue-600/30 transition-transform hover:scale-105"
            >
              Begin Adventure <ArrowRight size={18} />
            </Link>
            <Link
              href="#"
              className="glass flex items-center justify-center gap-2 rounded-2xl px-10 py-5 text-lg font-black transition-colors hover:bg-white/10"
            >
              Watch trailer
            </Link>
          </div>
        </div>
      </section>

      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="glass relative rounded-[4rem] p-12">
            <div className="max-w-3xl">
              <p className="label">Beyond the world</p>
              <h3 className="font-cabinet mb-10 text-4xl leading-[1.1] font-black uppercase italic md:text-7xl">
                A World Bound by Forgotten Secrets
              </h3>
              <div className="space-y-8 text-lg leading-relaxed font-medium text-slate-300 md:text-xl">
                <p>
                  In the heart of the Aether Realm, time flows like liquid
                  light. You are a Weaver, a soul capable of manipulating the
                  fabric of existence to reclaim what was lost in the Great
                  Fracture.
                </p>
                <p>
                  Every hour, you set out on a raid. Time is limited, and every
                  decision matters. Plan carefully, analyze the situation, and
                  adapt. Risk is tempting. Safety keeps you alive. And the next
                  raid… begins in one hour.
                </p>
              </div>
              <div className="mt-12 flex flex-wrap gap-6">
                <div className="glass flex items-center gap-4 rounded-2xl p-5">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-500/20 text-blue-400">
                    <Brain size={30} />
                  </div>
                  <div>
                    <p className="text-[10px] font-black tracking-widest text-slate-500 uppercase">
                      Brain
                    </p>
                    <p className="text-lg font-black">Smart Decisions</p>
                  </div>
                </div>
                <div className="glass flex items-center gap-4 rounded-2xl p-5">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-purple-500/20 text-purple-400">
                    <AlarmClock size={30} />
                  </div>
                  <div>
                    <p className="text-[10px] font-black tracking-widest text-slate-500 uppercase">
                      Regularity
                    </p>
                    <p className="text-lg font-black">Raids every hour</p>
                  </div>
                </div>
              </div>
              <div className="absolute top-0 right-0 p-12 opacity-10">
                <Dna size={200} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-20 max-w-xl">
            <h3 className="font-cabinet mb-6 text-5xl leading-none font-black tracking-tighter uppercase italic md:text-7xl">
              Available raids
            </h3>
            <p className="text-lg text-slate-400 md:text-xl">
              High-risk, high-reward incursions into the deepest layers of the
              void. Strategy is mandatory.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {RAIDS &&
              RAIDS.map((raid) => <RaidCard raid={raid} key={raid.id} />)}
          </div>
        </div>
      </section>

      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-20 max-w-xl">
            <p className="label">Evolution</p>
            <h3 className="font-cabinet mb-6 text-5xl leading-none font-black tracking-tighter uppercase italic md:text-7xl">
              skill progression
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {SKILLS &&
              Object.entries(SKILLS).map(([key, skill]) => (
                <SkillCard key={key} skill={skill} />
              ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-20 text-center">
            <h3 className="font-cabinet mb-6 text-5xl leading-none font-black tracking-tighter uppercase italic md:text-7xl">
              How to play
            </h3>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            <div className="group relative">
              <div className="glass z-10 h-full rounded-[3rem] p-10">
                <span className="absolute top-6 right-8 text-7xl font-black text-white/5">
                  01
                </span>
                <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-500/20">
                  <UserPlus size={30} />
                </div>
                <h4 className="font-cabinet mb-3 text-2xl font-black tracking-tight uppercase">
                  Join
                </h4>
                <p className="text-sm leading-relaxed text-slate-400">
                  Create your account and synchronize your neural link.
                </p>
              </div>
            </div>

            <div className="group relative">
              <div className="glass z-10 h-full rounded-[3rem] p-10">
                <span className="absolute top-6 right-8 text-7xl font-black text-white/5">
                  02
                </span>
                <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-500/20">
                  <Compass size={30} />
                </div>
                <h4 className="font-cabinet mb-3 text-2xl font-black tracking-tight uppercase">
                  Combat
                </h4>
                <p className="text-sm leading-relaxed text-slate-400">
                  Engage in complex raid encounters.
                </p>
              </div>
            </div>

            <div className="group relative">
              <div className="glass z-10 h-full rounded-[3rem] p-10">
                <span className="absolute top-6 right-8 text-7xl font-black text-white/5">
                  03
                </span>
                <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-500/20">
                  <Zap size={30} />
                </div>
                <h4 className="font-cabinet mb-3 text-2xl font-black tracking-tight uppercase">
                  Skills
                </h4>
                <p className="text-sm leading-relaxed text-slate-400">
                  Evolve your hero with branching talent constellations.
                </p>
              </div>
            </div>

            <div className="group relative">
              <div className="glass z-10 h-full rounded-[3rem] p-10">
                <span className="absolute top-6 right-8 text-7xl font-black text-white/5">
                  04
                </span>
                <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-600/20">
                  <Award size={30} />
                </div>
                <h4 className="font-cabinet mb-3 text-2xl font-black tracking-tight uppercase">
                  Leaderboard
                </h4>
                <p className="text-sm leading-relaxed text-slate-400">
                  Climb the ranking, beat the best, be the best.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
