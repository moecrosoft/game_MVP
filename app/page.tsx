"use client";
import { useRouter } from "next/navigation";
import GameShell from "./_components/GameShell";

export default function Page() {
  const router = useRouter();

  return (
    <GameShell showExit={false}>
      <div className="flex min-h-[70vh] flex-col items-center justify-center text-center">
        <h1 className="mb-8 text-5xl font-extrabold tracking-tight drop-shadow md:text-6xl">
          Midnight Murders
        </h1>

        <button
          onClick={() => router.push("/menu")}
          className="rounded-2xl bg-red-600 px-14 py-4 text-xl font-extrabold shadow-[0_25px_80px_rgba(255,0,0,0.25)] ring-1 ring-white/10 transition hover:brightness-110 active:brightness-95 cursor-pointer"
        >
          PLAY
        </button>

        <p className="mt-6 max-w-xl text-sm text-white/70">
          Interrogate suspects. Spot contradictions. Accuse the murderer.
        </p>
      </div>
    </GameShell>
  );
}
