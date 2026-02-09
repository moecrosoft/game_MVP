"use client";

import GameShell from "@/app/_components/GameShell";
import { getStory } from "@/lib/stories";
import { loadRun } from "@/lib/clientRun";
import { useRouter, useParams } from "next/navigation";

export default function Choose() {
  const params = useParams();
  const { runId } = params as { runId: string };

  const run = loadRun()!;
  const story = getStory(run.storyId)!;
  const router = useRouter();

  return (
    <GameShell>
      <div className="mb-6">
        <h2 className="text-3xl font-extrabold">Choose a Suspect</h2>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {story.suspects.map((s) => (
          <button
            key={s.id}
            onClick={() => router.push(`/interrogate/${runId}/${s.id}`)}
            className="rounded-3xl bg-white/8 p-4 cursor-pointer"
          >
            <div className="text-lg font-bold">{s.name}</div>
            <div className="text-sm text-white/70">{s.role}</div>
          </button>
        ))}
      </div>

      <div className="mt-10">
        <button
          onClick={() => router.push(`/accuse/${runId}`)}
          className="rounded-2xl bg-red-600 px-8 py-4 text-lg font-extrabold cursor-pointer"
        >
          Ready to Accuse
        </button>
      </div>
    </GameShell>
  );
}
