import { NextResponse } from 'next/server'
import { signRunToken } from '@/lib/token'

const MURDERER_BY_STORY: Record<string,string> = {
    "velvet-harbor-case-001": 'chef',
    "midnight-manor-case-002": "butler",
    "silent-library-case-003": "security"
}

export async function POST(req: Request){
    const { storyId } = await req.json();
    const runId = crypto.randomUUID();

    const runToken = signRunToken(
        {runId, storyId, murdererId: MURDERER_BY_STORY[storyId],createdAt: Date.now()},
        process.env.RUN_TOKEN_SECRET!
    );

    return NextResponse.json({ runId, runToken })
}