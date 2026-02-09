"use client";

import GameShell from "@/app/_components/GameShell";
import { useMemo, useState } from "react";
import { loadRun, saveRun } from "@/lib/clientRun";
import { getStory } from "@/lib/stories";
import { useRouter, useParams } from "next/navigation";
import { CharacterId } from "@/lib/stories";

export default function Interrogate() {
  const router = useRouter();
  const params = useParams();
  const { runId, characterId } = params as {
    runId: string;
    characterId: CharacterId;
  };

  const run = loadRun()!;
  const story = getStory(run.storyId)!;
  const suspect = story.suspects.find((s) => s.id === characterId);

  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);

  const chat = run.chats[characterId] || [];

  const transcript = useMemo(() => {
    return chat
      .slice(-12)
      .map((c) => `${c.role === "user" ? "Player" : suspect?.name}: ${c.text}`)
      .join("\n");
  }, [chat, suspect?.name]);

  async function send() {
    if (!input.trim() || sending) return;
    setSending(true);

    run.chats[characterId].push({
      role: "user",
      text: input.trim(),
      at: Date.now(),
    });
    saveRun(run);

    const res = await fetch("/api/chat", {
      method: "POST",
      body: JSON.stringify({
        storyId: run.storyId,
        characterId,
        transcript,
        message: input.trim(),
      }),
    });

    const { reply } = await res.json();

    run.chats[characterId].push({
      role: "agent",
      text: reply,
      at: Date.now(),
    });
    saveRun(run);

    setInput("");
    setSending(false);
  }

  return (
    <GameShell>
      <div className="grid gap-6 lg:grid-cols-[1fr_420px]">
        <div className="rounded-3xl bg-white/8 p-6">
          <h2 className="mt-2 text-2xl font-extrabold">{suspect?.name}</h2>
          <div className="text-white/70">{suspect?.role}</div>

          <button
            onClick={() => router.push(`/choose/${runId}`)}
            className="mt-6 rounded-2xl bg-white/10 px-5 py-3 cursor-pointer"
          >
            Back to Suspects
          </button>
        </div>

        <div className="rounded-3xl bg-white/8">
          <div className="h-130 overflow-y-auto px-5 py-4">
            {chat.map((m, idx) => (
              <div key={idx} className="mb-2">
                <b>{m.role === "user" ? "You" : suspect?.name}:</b> {m.text}
              </div>
            ))}
          </div>

          <div className="p-4">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="w-full rounded-2xl bg-black/30 px-4 py-3"
            />
            <button
              onClick={send}
              className="mt-2 rounded-2xl bg-red-600 px-5 py-3 cursor-pointer"
            >
              Send
            </button>
          </div>
        </div>
      </div>
    </GameShell>
  );
}
