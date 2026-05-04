import prisma from "@/lib/prisma";
import { getServerSession } from "@/lib/get-session";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Ghost } from "lucide-react";

export default async function HistoryPage({
  searchParams,
}: {
  searchParams: Promise<{ filter: string }>;
}) {
  const session = await getServerSession();

  const params = await searchParams;
  const filter = params.filter ?? "all";

  const where = {
    userId: session?.user.id,
    ...(filter === "victory" && { success: true }),
    ...(filter === "defeat" && { success: false }),
  };

  const raids = await prisma.raid.findMany({
    where,
    orderBy: {
      timestamp: "desc",
    },
  });

  if (!session?.user?.id) {
    redirect("/login");
  }

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 space-y-8 px-6 pt-28 pb-20">
      <section className="font-cabinet space-y-3 text-center">
        <p className="label">combat logs</p>
        <h1 className="text-4xl font-black tracking-tighter uppercase italic md:text-6xl">
          raid <span className="gradient-text inline-block pr-2">history</span>
        </h1>
      </section>

      {raids && raids.length > 0 ? (
        <>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              className={`rounded-2xl px-8 py-3.5 text-[10px] font-black tracking-[0.2em] uppercase transition-all hover:scale-[1.02] active:scale-95 ${
                filter === "all"
                  ? "bg-blue-500 text-white shadow-lg shadow-blue-500/20"
                  : "glass text-slate-400 hover:bg-white/10 hover:text-white"
              }`}
              href="/history?filter=all"
            >
              All results
            </Link>
            <Link
              className={`rounded-2xl px-8 py-3.5 text-[10px] font-black tracking-[0.2em] uppercase transition-all hover:scale-[1.02] active:scale-95 ${
                filter === "victory"
                  ? "bg-blue-500 text-white shadow-lg shadow-blue-500/20"
                  : "glass text-slate-400 hover:bg-white/10 hover:text-white"
              }`}
              href="/history?filter=victory"
            >
              Victories
            </Link>
            <Link
              className={`rounded-2xl px-8 py-3.5 text-[10px] font-black tracking-[0.2em] uppercase transition-all hover:scale-[1.02] active:scale-95 ${
                filter === "defeat"
                  ? "bg-blue-500 text-white shadow-lg shadow-blue-500/20"
                  : "glass text-slate-400 hover:bg-white/10 hover:text-white"
              }`}
              href="/history?filter=defeat"
            >
              Defeats
            </Link>
          </div>

          <div className="glass overflow-hidden rounded-3xl">
            <table className="w-full">
              <thead className="border-b border-white/10 bg-white/5 text-left tracking-[0.2em]">
                <tr className="text-[10px] font-black text-slate-400 uppercase">
                  <th className="px-8 py-6">Raid Name</th>
                  <th className="px-8 py-6">Temporal Mark</th>
                  <th className="px-8 py-6">Outcome</th>
                  <th className="px-8 py-6 text-right">Rewards gained</th>
                </tr>
              </thead>
              <tbody>
                {raids.map((raid) => (
                  <tr key={raid.id}>
                    <td className="px-8 py-6 font-black uppercase">
                      {raid.name}
                    </td>
                    <td className="px-8 py-6 text-sm font-black text-slate-400 uppercase">
                      {raid.timestamp.toLocaleString()}
                    </td>
                    <td className="px-8 py-6 text-sm font-black uppercase">
                      <span
                        className={`inline-flex rounded-full px-3 py-1.5 text-[10px] tracking-widest ${
                          raid.success
                            ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-400"
                            : "border-red-500/20 bg-red-500/10 text-red-400"
                        }`}
                      >
                        {raid.success ? "victory" : "defeat"}
                      </span>
                    </td>
                    <td
                      className={`px-8 py-6 text-right text-sm font-black uppercase ${
                        raid.success ? "text-blue-400" : "text-slate-500"
                      }`}
                    >
                      +{raid.goldGained}G / +{raid.expGained}XP
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      ) : (
        <div className="flex items-center justify-center px-6 pt-32 pb-20">
          <div className="flex w-full max-w-xl flex-col items-center justify-center space-y-8 text-center">
            <div className="glass flex h-32 w-32 items-center justify-center rounded-4xl border-white/10 text-slate-400/50 md:h-40 md:w-40">
              <Ghost size={72} />
            </div>
            <h1 className="font-cabinet text-3xl font-black tracking-tighter uppercase italic md:text-5xl">
              You haven't gone on an{" "}
              <span className="text-blue-400">expedition</span> yet
            </h1>
            <p className="leading-relaxed font-medium tracking-tight text-slate-400 uppercase md:text-lg">
              {" "}
              go for your first raid and start to grow up.
            </p>
            <Link
              className="mt-2 rounded-xl bg-linear-to-br from-blue-600 to-blue-500 px-8 py-3 text-xs font-black tracking-widest text-slate-100 uppercase shadow-xl shadow-blue-600/30 transition-transform hover:scale-105"
              href={"/raid"}
            >
              go for raid
            </Link>
          </div>
        </div>
      )}
    </main>
  );
}
