"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { RAID_COOLDOWN } from "../constants";

interface RaidCounterProps {
  nextRaidTime: number | null;
}

export default function RaidCounter({ nextRaidTime }: RaidCounterProps) {
  const [timeLeft, setTimeLeft] = useState(0);

  const progress =
    nextRaidTime && timeLeft > 1000
      ? Math.max(0, Math.min(100, (timeLeft / RAID_COOLDOWN) * 100))
      : 0;

  const router = useRouter();

  useEffect(() => {
    if (!nextRaidTime) return;

    const initialDiff = nextRaidTime - Date.now();
    if (initialDiff <= 0) return;

    setTimeLeft(initialDiff);

    const interval = setInterval(() => {
      const diff = nextRaidTime - Date.now();

      if (diff <= 0) {
        clearInterval(interval);
        setTimeLeft(0);

        router.refresh();
        return;
      }

      setTimeLeft(diff);
    }, 1000);

    return () => clearInterval(interval);
  }, [nextRaidTime]);

  const hours = String(Math.floor(timeLeft / 1000 / 60 / 60)).padStart(2, "0");
  const minutes = String(Math.floor((timeLeft / 1000 / 60) % 60)).padStart(
    2,
    "0",
  );
  const seconds = String(Math.floor((timeLeft / 1000) % 60)).padStart(2, "0");
  return nextRaidTime ? (
    <div>
      <div className="text-glow gradient-text timer-shadow text-6xl font-black tracking-tighter tabular-nums">
        {hours}:{minutes}:{seconds}
      </div>
      <div className="glass mt-8 h-1 min-w-[320px] overflow-hidden rounded-full">
        <div
          className="h-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]"
          style={{ width: `${progress}%` }}
        ></div>
      </div>
    </div>
  ) : (
    <div className="text-glow gradient-text timer-shadow text-6xl font-black tracking-tighter uppercase">
      <p>Choose your first raid</p>
    </div>
  );
}
