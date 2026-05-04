"use client";
import { signOut } from "@/lib/auth-client";
import { NAV_ITEMS } from "../constants";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Menu, X, User, LogOut } from "lucide-react";
import type { Session } from "@/lib/get-session";

type HeaderProps = {
  session: Session | null;
};

export default function Header({ session }: HeaderProps) {
  const [openMenu, setOpenMenu] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(false);
  const router = useRouter();

  const visibleItems = NAV_ITEMS.filter((item) => item.public || session);

  return (
    <header className="fixed top-0 right-0 left-0 z-50 px-6 py-4">
      <div className="glass mx-auto flex max-w-7xl items-center justify-between rounded-full px-8 py-4 shadow-2xl">
        <div>
          <Link href={"/"} className="flex items-center gap-2">
            <img src="/logo.svg" alt="Page Logo" width={32} height={32} />
            <span className="text-xl font-black tracking-tighter uppercase">
              Aether<span className="text-blue-400">Realm</span>
            </span>
          </Link>
        </div>
        <div className="hidden items-center gap-8 text-sm font-bold tracking-tight lg:flex">
          <nav>
            <ul className="flex items-center gap-8 text-sm font-bold tracking-tight">
              {visibleItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="text-sm font-black uppercase transition-all hover:text-blue-400"
                >
                  {item.label}
                </Link>
              ))}
            </ul>
          </nav>
        </div>

        <div className="glass flex h-10 w-10 items-center justify-center rounded-full text-white lg:hidden">
          <button onClick={() => setOpenMenu(!openMenu)}>
            <Menu />
          </button>
        </div>

        <div>
          {session?.user ? (
            <div className="relative">
              <button
                onClick={() => setOpenDropdown(!openDropdown)}
                className="glass flex cursor-pointer items-center gap-3 rounded-full p-1.5 md:pr-4"
              >
                <div className="flex items-center justify-center rounded-full border border-white/20 bg-linear-to-tr from-blue-400 to-purple-500 p-0.5">
                  <User />
                </div>
                <p className="font-xs tracking-widestr hidden text-xs leading-none font-black uppercase md:block">
                  {session.user.name}
                </p>
              </button>

              {openDropdown && (
                <div className="absolute right-0 mt-4 w-72 rounded-xl bg-slate-950/95 p-6 shadow-xl">
                  <div className="mb-6 flex items-center gap-4 border-b border-white/10 pb-6">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-blue-600 to-purple-700 shadow-xl">
                      <User size={30} />
                    </div>
                    <div>
                      <h4 className="text-lg font-black tracking-tighter uppercase italic">
                        {session.user.name}
                      </h4>
                      <p className="text-[10px] font-black tracking-widest text-blue-400 uppercase">
                        Ascendant Weaver
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={async () => {
                      await signOut();
                      setOpenDropdown(false);
                      router.refresh();
                    }}
                    className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl border border-red-500/20 bg-red-500/10 py-4 text-xs font-black text-red-400 uppercase transition-all hover:bg-red-500/20"
                  >
                    <LogOut className="h-4 w-4" />
                    sign out if realm
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link
              className="rounded-2xl bg-linear-to-br from-blue-600 to-blue-500 px-6 py-2 font-black text-slate-100"
              href={"/login"}
            >
              PLAY
            </Link>
          )}
        </div>
      </div>

      {openMenu && (
        <div className="glass fixed top-0 right-0 left-0 z-50 flex h-screen flex-col items-center justify-center gap-8 text-3xl font-black tracking-tighter uppercase italic transition-all duration-300">
          <div className="glass absolute top-8 right-8 flex h-10 w-10 items-center justify-center rounded-full">
            <button onClick={() => setOpenMenu(!openMenu)}>
              <X />
            </button>
          </div>

          <ul className="flex flex-col items-center justify-center gap-8">
            {visibleItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setOpenMenu(false)}
              >
                {item.label}
              </Link>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
