import { openDB } from "idb";

export type GameProgress = { bestShards: number; completed: boolean };
const DB_NAME = "adham-lab-11";
const STORE = "progress";

async function database() {
  return openDB(DB_NAME, 1, {
    upgrade(db) { if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE); },
  });
}

export async function loadProgress(): Promise<GameProgress> {
  try {
    const db = await database();
    return (await db.get(STORE, "main")) ?? { bestShards: 0, completed: false };
  } catch {
    return { bestShards: 0, completed: false };
  }
}

export async function saveProgress(progress: GameProgress): Promise<void> {
  const db = await database();
  await db.put(STORE, progress, "main");
}
