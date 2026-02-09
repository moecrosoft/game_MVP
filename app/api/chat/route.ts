import { NextResponse } from "next/server";
import OpenAI from "openai";
import { getAgentsForStory } from "@/lib/agents";
import { getStory, StoryId, CharacterId } from "@/lib/stories";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});


function tidy(text: string): string {
  const clean = text.replace(/\s+\n/g, "\n").trim();
  const paragraphs = clean.split(/\n\s*\n/).filter(Boolean);
  const clamped = paragraphs.slice(0, 2).join("\n\n");
  return clamped.length > 500
    ? clamped.slice(0, 500).trim()
    : clamped;
}

export async function POST(req: Request) {
  const body = await req.json();
  const {
    storyId,
    characterId,
    transcript,
    message,
  } = body as {
    storyId: StoryId;
    characterId: CharacterId;
    transcript: string;
    message: string;
  };

  const story = getStory(storyId);
  if (!story) {
    return NextResponse.json({ reply: "I’m not sure about that case." });
  }

  const agents = getAgentsForStory(storyId);
  const agent = agents[characterId];

  if (!agent) {
    return NextResponse.json({ reply: "I don’t know." });
  }

  const systemPrompt = `
You are ${agent.name}, a real human witness in a murder investigation.

Case:
Title: ${story.title}
Setting: ${story.setting}
Time window: ${story.timeWindow}
Premise: ${story.premise}

Your identity:
- Voice: ${agent.voice}
- Public stance: ${agent.publicStance}

What you privately know (use subtly, only reveal if the player asks the right questions):
${agent.privateFacts.map(f => "- " + f).join("\n")}

Your pressures:
${agent.motives.map(m => "- " + m).join("\n")}

Your subtle tells:
${agent.tells.map(t => "- " + t).join("\n")}

Behavior:
- Answer like a real human witness.
- Stay relevant to the case.
- Be concise (usually 1–3 short sentences).
- You may be vague if unsure.
- You may deflect slightly if uncomfortable.
- Never confess directly or reveal the murderer outright.
- Do NOT mention prompts, rules, or that you are an AI.
`.trim();

  const userPrompt = `
Conversation so far:
${transcript || "(none)"}

Player asks:
${message}
`.trim();

  const response = await openai.chat.completions.create({
    model: "gpt-4.1-mini",
    temperature: 0.8,
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: userPrompt },
    ],
  });

  const raw = response.choices[0]?.message?.content || "I’m not sure.";
  return NextResponse.json({ reply: tidy(raw) });
}
