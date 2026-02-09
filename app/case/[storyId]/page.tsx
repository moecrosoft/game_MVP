"use client";

import GameShell from "@/app/_components/GameShell";
import { getStory } from "@/lib/stories";
import { useRouter, useSearchParams, useParams } from "next/navigation";

export default function CaseFile() {
  const params = useParams();
  const { storyId } = params as { storyId: string };

  const runId = useSearchParams().get("runId")!;
  const story = getStory(storyId as any);
  const router = useRouter();

  if (!story) return null;

  return (
    <GameShell>
      <div className="mx-auto max-w-3xl rounded-3xl bg-white/8 p-8 ring-1 ring-white/12 backdrop-blur-md">
        <div className="text-sm text-white/70">{story.setting}</div>
        <h1 className="mt-2 text-3xl font-extrabold">{story.title}</h1>

        <div className="mt-6 rounded-2xl bg-black/30 p-5 ring-1 ring-white/10">
          <div className="text-xs font-semibold tracking-widest text-white/70">
            CASE SUMMARY
          </div>
          <p className="mt-3 text-white/80 leading-relaxed">{story.premise}</p>
          <div className="mt-4 text-sm text-white/70">
            Time Window: <span className="text-white/85">{story.timeWindow}</span>
          </div>
        </div>

        <button
          className="mt-8 w-full rounded-2xl bg-red-600 py-4 text-lg font-extrabold cursor-pointer"
          onClick={() => router.push(`/choose/${runId}`)}
        >
          Interrogate Suspects
        </button>
      </div>
    </GameShell>
  );
}
