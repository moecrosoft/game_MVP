import { NextResponse } from 'next/server'
import { verifyRunToken } from '@/lib/token'

export async function POST(req: Request) {
    const { accusedId, runToken } = await req.json();

    const payload = verifyRunToken(runToken, process.env.RUN_TOKEN_SECRET!);
    if (!payload) return NextResponse.json({error: 'Invalid run'}, {status: 401});

    const win = accusedId === payload.murdererId;

    return NextResponse.json({
        result: win ? 'WIN' : 'LOSE',
        murdererId: payload.murderId
    })
}