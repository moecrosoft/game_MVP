"use client";

import GameShell from "@/app/_components/GameShell";
import { useSearchParams, useRouter } from "next/navigation";

export default function End() {
  const result = useSearchParams().get("result");
  const router = useRouter();

  const win = result === "WIN";

  return (
    <GameShell>
      <div className="mx-auto max-w-3xl rounded-3xl bg-white/8 p-10 ring-1 ring-white/12 backdrop-blur-md text-center">
        <h1 className="text-4xl font-extrabold">
          {win ? "Case Closed." : "Wrong Accusation."}
        </h1>

        <p className="mt-4 text-white/75 leading-relaxed">
          {win
            ? "You found the murderer. Justice is served."
            : "You jailed an innocent. The real killer walks free… for now."}
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            onClick={() => router.push("/menu")}
            className="rounded-2xl bg-red-600 px-8 py-4 text-lg font-extrabold shadow-[0_25px_80px_rgba(255,0,0,0.20)] transition hover:brightness-110 cursor-pointer"
          >
            Play Another Case
          </button>

          <button
            onClick={() => router.push("/")}
            className="rounded-2xl bg-white/10 px-8 py-4 text-lg font-extrabold ring-1 ring-white/12 backdrop-blur-md transition hover:bg-white/15 cursor-pointer"
          >
            Main Menu
          </button>
        </div>
      </div>
    </GameShell>
  );
}
