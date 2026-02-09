"use client";

import GameShell from "../_components/GameShell";
import { STORIES } from "@/lib/stories";
import { useRouter } from "next/navigation";
import { newEmptyChats, saveRun } from "@/lib/clientRun";

export default function Menu() {
  const router = useRouter();

  async function startStory(storyId: any) {
    const res = await fetch("/api/run/start", {
      method: "POST",
      body: JSON.stringify({ storyId }),
    });
    const { runId, runToken } = await res.json();

    saveRun({
      runId,
      storyId,
      runToken,
      startedAt: Date.now(),
      visited: [],
      chats: newEmptyChats(),
    });

    router.push(`/case/${storyId}?runId=${runId}`);
  }

  return (
    <GameShell>
      <div className="mb-6">
        <h2 className="text-3xl font-extrabold">Choose a Case</h2>
        <p className="mt-2 text-white/70">
          Each case has a different setting, suspects, and a hidden murderer.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {STORIES.map((s) => (
          <button
            key={s.id}
            onClick={() => startStory(s.id)}
            className="group rounded-3xl bg-white/8 p-6 text-left ring-1 ring-white/12 backdrop-blur-md transition hover:bg-white/12 cursor-pointer"
          >
            <div className="text-sm text-white/65">{s.setting}</div>
            <div className="mt-2 text-xl font-extrabold">{s.title}</div>
            <div className="mt-3 text-sm text-white/70 line-clamp-3">
              {s.premise}
            </div>

            <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white/90">
              Start Case <span className="transition group-hover:translate-x-1">→</span>
            </div>
          </button>
        ))}
      </div>
    </GameShell>
  );
}
