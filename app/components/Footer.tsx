import Link from "next/link";
import Logo from "public/logo.svg";
import Image from "next/image";
import { NAV_ITEMS } from "../constants";
import type { Session } from "@/lib/get-session";

type FooterProps = {
  session: Session | null;
};

export default function Footer({ session }: FooterProps) {
  const visibleItems = NAV_ITEMS.filter((item) => item.public || session);

  return (
    <footer className="mt-24 px-6 pb-20">
      <div className="glass shadow-3xl mx-auto max-w-7xl rounded-[4rem] border-white/5 p-12 md:p-16">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-3 lg:items-start lg:gap-8">
          <div className="flex flex-col gap-6 lg:items-start">
            <div className="flex items-center justify-center">
              <Link href={"/"}>
                <Image src={Logo} width={56} height={56} alt="Page Logo" />
              </Link>
            </div>
            <p className="text-center text-[10px] leading-relaxed font-black tracking-[0.2em] text-slate-500 uppercase lg:text-left">
              @ 2026 logo reals studio <br /> all rights reserved
            </p>
          </div>

          <div className="flex flex-col items-center gap-6">
            <h5 className="font-cabinet text-center text-[10px] font-black tracking-[0.4em] text-blue-400 uppercase">
              Main navigator
            </h5>
            <ul className="flex flex-col items-center gap-6">
              {visibleItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="text-xs font-black tracking-[0.15em] text-slate-400 uppercase transition-all hover:text-blue-400"
                >
                  {item.label}
                </Link>
              ))}
            </ul>
          </div>

          <div className="flex flex-col items-center gap-6 lg:items-end">
            <span className="text-[10px] font-black tracking-[0.3em] text-emerald-500 uppercase">
              Join the hive
            </span>
            <div className="flex gap-3">
              <p className="max-w-50 text-[10px] font-black tracking-[0.3em] text-slate-500 uppercase">
                Before each run, you must choose your strategy: will you risk
                for a big reward, or play it safe and settle for smaller gains?
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
