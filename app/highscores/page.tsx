import prisma from "@/lib/prisma";
import { getServerSession } from "@/lib/get-session";
import { Swords, Trophy } from "lucide-react";
import Link from "next/link";

interface Props {
  searchParams: Promise<{
    page: string;
  }>;
}

const PAGE_SIZE = 25;

export default async function HighscoresPage({ searchParams }: Props) {
  const params = await searchParams;
  const currentPage = Number(params.page) || 1;
  const skip = (currentPage - 1) * PAGE_SIZE;

  const session = await getServerSession();

  const users = await prisma.user.findMany({
    where: {
      OR: [
        {
          exp: {
            gt: 0,
          },
        },
        {
          id: session?.user.id,
        },
      ],
    },
    orderBy: {
      exp: "desc",
    },
    skip,
    take: PAGE_SIZE,
  });

  const totalUsers = await prisma.user.count();
  const totalPages = Math.ceil(totalUsers / PAGE_SIZE);

  let currentUserRank: number | null = null;
  let currentUserExp: number | null = null;

  if (session) {
    const currentUser = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: { exp: true },
    });

    if (currentUser) {
      currentUserExp = currentUser.exp;

      const betterUsersCount = await prisma.user.count({
        where: {
          exp: {
            gt: currentUser.exp,
          },
        },
      });

      currentUserRank = betterUsersCount + 1;
    }
  }

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 space-y-8 px-6 pt-28 pb-20">
      <section className="font-cabinet space-y-3 text-center">
        <p className="label">global standings</p>
        <h1 className="text-4xl font-black tracking-tighter uppercase italic md:text-6xl">
          Hall of{" "}
          <span className="gradient-text inline-block pr-2">Echoes</span>
        </h1>
      </section>

      {session ? (
        <section className="glass shadow-3xl rounded-sm border-white/5 p-6 md:p-8">
          <div className="align-center flex justify-between">
            <div className="flex items-center gap-5">
              <div className="glass flex h-16 w-16 items-center justify-center rounded-2xl border-blue-500/30 shadow-xl">
                <Trophy size={35} />
              </div>
              <div>
                <p className="mb-0.5 text-[9px] font-black tracking-widest text-slate-500 uppercase">
                  your position
                </p>
                <h3 className="font-cabinet text-2xl font-black italic">
                  Rank #{currentUserRank}
                </h3>
              </div>
            </div>
            <div className="flex flex-col justify-center text-center md:text-right">
              <p className="mb-0.5 text-[9px] font-black tracking-widest text-slate-500 uppercase">
                total experience
              </p>
              <p className="text-2xl font-black text-blue-400">
                {currentUserExp}
              </p>
            </div>
          </div>
        </section>
      ) : (
        <section className="glass shadow-3xl rounded-sm border-white/5 p-6 md:p-8">
          <div className="flex flex-col items-center gap-4 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-500/20 text-blue-400">
              <Swords size={24} />
            </div>
            <div className="space-y-1">
              <h3 className="font-cabinet text-xl font-black tracking-tight uppercase italic md:text-2xl">
                join the game, compete with others, and claim your place on the
                leaderboard!
              </h3>
              <p className="text-[10px] font-black tracking-widest text-slate-500 uppercase">
                the realm awaits your arrival in the highscores
              </p>
            </div>
            <Link
              className="mt-2 rounded-xl bg-linear-to-br from-blue-600 to-blue-500 px-8 py-3 text-xs font-black tracking-widest text-slate-100 uppercase shadow-xl shadow-blue-600/30 transition-transform hover:scale-105"
              href={"/register"}
            >
              begin adventure
            </Link>
          </div>
        </section>
      )}
      <div className="flex justify-end">
        <div className="glass rounded-xl border-white/5 px-4 py-2 opacity-80 shadow-sm">
          <p className="text-[9px] font-black tracking-[0.15em] text-slate-500 uppercase">
            Notice: Players with 0 experience are not included in the highscores
            ranking
          </p>
        </div>
      </div>
      <section className="glass border-white/5 shadow-2xl">
        <table className="w-full">
          <thead className="bg-white/5">
            <tr>
              <th className="px-8 py-3 text-left text-[9px] font-black tracking-[0.3em] text-slate-500 uppercase">
                position
              </th>
              <th className="px-8 py-3 text-left text-[9px] font-black tracking-[0.3em] text-slate-500 uppercase">
                nickname
              </th>
              <th className="px-8 py-3 text-right text-[9px] font-black tracking-[0.3em] text-slate-500 uppercase">
                experience
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {users.map((user, index) => {
              const position = skip + index + 1;
              return (
                <tr
                  key={index}
                  className={
                    position === currentUserRank
                      ? "bg-blue-500/10 text-blue-400"
                      : ""
                  }
                >
                  <td className="font-boold px-8 py-2 text-xs text-slate-500">
                    {String(position).padStart(2, "0")}
                  </td>
                  <td className="px-8 py-2 text-sm font-black italic">
                    {user.name}
                  </td>
                  <td className="px-8 py-2 text-right text-sm font-black text-blue-400">
                    {user.exp}
                  </td>
                </tr>
              );
            })}
            {currentPage === 1 &&
              currentUserRank !== null &&
              currentUserRank > PAGE_SIZE && (
                <tr className="bg-blue-500/10 text-blue-400">
                  <td className="font-boold px-8 py-2 text-xs text-slate-500">
                    {String(currentUserRank).padStart(2, "0")}
                  </td>
                  <td className="px-8 py-2 text-sm font-black italic">
                    nicknamefix
                  </td>
                  <td className="px-8 py-2 text-right text-sm font-black text-blue-400">
                    {currentUserExp}
                  </td>
                </tr>
              )}
          </tbody>
        </table>
      </section>

      <div className="grid grid-cols-3">
        <div className="flex justify-center">
          {currentPage > 1 ? (
            <Link
              href={`/highscores?page=${currentPage - 1}`}
              className="flex w-full items-center justify-center rounded-xl bg-linear-to-r from-blue-600 to-blue-500 px-8 py-3 text-[10px] font-black tracking-widest text-white uppercase shadow-xl shadow-blue-500/20 transition-all hover:scale-105 sm:w-auto"
            >
              ← Previous page
            </Link>
          ) : (
            <span className="glass flex w-full items-center justify-center gap-2 rounded-xl px-8 py-3 text-[10px] font-black tracking-widest text-slate-600 uppercase opacity-40 sm:w-auto">
              Previous page
            </span>
          )}
        </div>

        <div className="flex flex-col items-center">
          <p className="mb-0.5 text-[9px] font-black tracking-widest text-slate-500 uppercase">
            current page
          </p>
          <p className="text-sm font-black italic">
            Page {currentPage}{" "}
            <span className="text-slate-600">/ {totalPages}</span>
          </p>
        </div>

        <div className="flex justify-center">
          {currentPage < totalPages ? (
            <Link
              href={`/highscores?page=${currentPage + 1}`}
              className="flex w-full items-center justify-center rounded-xl bg-linear-to-r from-blue-600 to-blue-500 px-8 py-3 text-[10px] font-black tracking-widest text-white uppercase shadow-xl shadow-blue-500/20 transition-all hover:scale-105 sm:w-auto"
            >
              Next page →
            </Link>
          ) : (
            <span className="glass flex w-full items-center justify-center gap-2 rounded-xl px-8 py-3 text-[10px] font-black tracking-widest text-slate-600 uppercase opacity-40 sm:w-auto">
              Next page
            </span>
          )}
        </div>
      </div>
    </main>
  );
}
