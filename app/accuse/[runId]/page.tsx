"use client";

import GameShell from "@/app/_components/GameShell";
import { getStory } from "@/lib/stories";
import { loadRun } from "@/lib/clientRun";
import { useRouter } from "next/navigation";

export default function Accuse() {
  const run = loadRun()!;
  const story = getStory(run.storyId)!;
  const router = useRouter();

  async function accuse(id: string) {
    const res = await fetch("/api/accuse", {
      method: "POST",
      body: JSON.stringify({ accusedId: id, runToken: run.runToken }),
    });
    const { result } = await res.json();
    router.push(`/end/${run.runId}?result=${result}`);
  }

  return (
    <GameShell>
      <div className="mx-auto max-w-4xl rounded-3xl bg-white/8 p-8 ring-1 ring-white/12 backdrop-blur-md">
        <h2 className="text-3xl font-extrabold">Make Your Accusation</h2>
        <p className="mt-2 text-white/70">
          Choose carefully. If you accuse an innocent, the case resets.
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {story.suspects.map((s) => (
            <button
              key={s.id}
              onClick={() => accuse(s.id)}
              className="rounded-2xl bg-red-600/20 px-6 py-4 text-left ring-1 ring-red-500/25 transition hover:bg-red-600/25 cursor-pointer"
            >
              <div className="text-lg font-extrabold">{s.name}</div>
              <div className="text-sm text-white/70">{s.role}</div>
              <div className="mt-2 text-sm font-semibold text-white/90">
                Accuse →
              </div>
            </button>
          ))}
        </div>
      </div>
    </GameShell>
  );
}
