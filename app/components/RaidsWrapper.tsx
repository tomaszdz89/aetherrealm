"use client";

import { RAIDS } from "../constants";

import { useState } from "react";
import { createPortal } from "react-dom";
import RaidCard from "./RaidCard";
import RaidScore from "./RaidScore";

interface RaidsWrapperProps {
  user: {
    id: string;
    email: string;
    name: string;
    exp: number;
    gold: number;
    skillChance: number;
    skillExp: number;
    skillGold: number;
  };
  isCooldown: boolean;
}

type RaidResult =
  | string
  | {
      name: string;
      success: boolean;
      expGained: number;
      goldGained: number;
    };

export default function RaidList({ user, isCooldown }: RaidsWrapperProps) {
  const [modalData, setModalData] = useState<RaidResult | null>(null);

  return (
    <>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {RAIDS.map((raid) => (
          <RaidCard
            key={raid.id}
            raid={raid}
            skillChance={user.skillChance}
            skillExp={user.skillExp}
            skillGold={user.skillGold}
            isCooldown={isCooldown}
            setModalData={setModalData}
          />
        ))}
      </div>

      {modalData &&
        typeof modalData !== "string" &&
        createPortal(
          <RaidScore
            success={modalData.success}
            onClose={() => setModalData(null)}
            modalData={modalData}
          />,
          document.body,
        )}
    </>
  );
}
