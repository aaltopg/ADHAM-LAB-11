import { openDB } from "idb";

export type GameProgress = { bestShards: number; completed: boolean };
export type ProgressLoadResult =
  | { status: "ok"; progress: GameProgress }
  | { status: "error" };

const EMPTY_PROGRESS: GameProgress = { bestShards: 0, completed: false };
const DB_NAME = "adham-lab-11";
const STORE = "progress";

async function database() {
  return openDB(DB_NAME, 1, {
    upgrade(db) {
      if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE);
    },
  });
}

export async function loadProgress(): Promise<ProgressLoadResult> {
  try {
    const db = await database();
    const stored = await db.get(STORE, "main") as GameProgress | undefined;
    return { status: "ok", progress: stored ?? EMPTY_PROGRESS };
  } catch {
    // A failed read is not an empty save. Never write defaults over unknown data.
    return { status: "error" };
  }
}

export async function saveProgress(progress: GameProgress): Promise<void> {
  const db = await database();
  const transaction = db.transaction(STORE, "readwrite");
  const existing = await transaction.store.get("main") as GameProgress | undefined;
  const merged: GameProgress = {
    bestShards: Math.max(existing?.bestShards ?? 0, progress.bestShards),
    completed: Boolean(existing?.completed || progress.completed),
  };
  await transaction.store.put(merged, "main");
  await transaction.done;
}
