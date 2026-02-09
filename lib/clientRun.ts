import { CharacterId, StoryId } from './stories';

export type LocalRun = {
    runId: string;
    storyId: StoryId;
    runToken: string;
    startedAt: number;
    visited: CharacterId[];
    chats: Record <CharacterId, {role: 'user' | 'agent'; text: string; at: number}[]>
};

const KEY = "murder_mystery_run_v1";

export function newEmptyChats() {
    return {
        waiter: [],
        manager: [],
        chef: [],
        security: [],
        butler: [],
        librarian: [],
        gardener: [],
        detective: [],
    }
}

export function loadRun(): LocalRun | null {
    if (typeof window === 'undefined') return null;
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : null;
}

export function saveRun(run: LocalRun){
    localStorage.setItem(KEY, JSON.stringify(run));
}

export function clearRun(){
    localStorage.removeItem(KEY);
}