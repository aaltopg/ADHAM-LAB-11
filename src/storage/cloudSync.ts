import { openDB } from "idb";
import { isDailyQuestState } from "./questRules";

const DB_NAME = "adham-lab-11";
const DB_VERSION = 1;
const STORE = "progress";
const IDB_KEYS = ["main", "checkpoint", "daily-quests-v1"] as const;
const LOCAL_STORAGE_KEYS = [
  "adham-dream-car",
  "adham-garage-known-brands",
  "adham-garage-best-score",
  "adham-robot-custom-v1",
  "adham-creator-studio-v1",
  "adham-daily-quests-v1",
  "adham-parent-settings-v1",
  "adham-lab-sound",
  "adham-music",
  "adham-music-volume",
] as const;
const MAX_BUNDLE_CHARS = 1_500_000;

type ProgressBundle = {
  v: 1;
  ts: number;
  indexedDb: Record<string, unknown>;
  localStorage: Record<string, string>;
};

function toBase64Url(bytes: Uint8Array): string {
  let binary = "";
  for (let offset = 0; offset < bytes.length; offset += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(offset, offset + 0x8000));
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function fromBase64Url(value: string): Uint8Array {
  if (!/^[A-Za-z0-9_-]+$/.test(value)) throw new TypeError("Invalid transfer data.");
  const base64 = value.replace(/-/g, "+").replace(/_/g, "/");
  const binary = atob(base64.padEnd(Math.ceil(base64.length / 4) * 4, "="));
  return Uint8Array.from(binary, character => character.charCodeAt(0));
}

async function deriveKey(passphrase: string, salt: Uint8Array): Promise<CryptoKey> {
  if (passphrase.trim().length < 8) throw new TypeError("Use a passphrase with at least 8 characters.");
  const material = await crypto.subtle.importKey("raw", new TextEncoder().encode(passphrase), "PBKDF2", false, ["deriveKey"]);
  return crypto.subtle.deriveKey(
    { name: "PBKDF2", salt, iterations: 310_000, hash: "SHA-256" },
    material,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"],
  );
}

async function openProgressDatabase() {
  return openDB(DB_NAME, DB_VERSION, {
    upgrade(db) {
      if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE);
    },
  });
}

function validBundle(value: unknown): value is ProgressBundle {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const bundle = value as Record<string, unknown>;
  if (bundle.v !== 1 || typeof bundle.ts !== "number" || !Number.isSafeInteger(bundle.ts)
    || !bundle.indexedDb || typeof bundle.indexedDb !== "object" || Array.isArray(bundle.indexedDb)
    || !bundle.localStorage || typeof bundle.localStorage !== "object" || Array.isArray(bundle.localStorage)) return false;

  const indexedDb = bundle.indexedDb as Record<string, unknown>;
  if (Object.keys(indexedDb).some(key => !(IDB_KEYS as readonly string[]).includes(key))) return false;
  if ("main" in indexedDb) {
    const progress = indexedDb.main as Record<string, unknown>;
    if (!progress || typeof progress !== "object" || !Number.isInteger(progress.bestShards)
      || (progress.bestShards as number) < 0 || (progress.bestShards as number) > 10
      || typeof progress.completed !== "boolean") return false;
  }
  if ("daily-quests-v1" in indexedDb && !isDailyQuestState(indexedDb["daily-quests-v1"])) return false;
  const local = bundle.localStorage as Record<string, unknown>;
  if (Object.keys(local).some(key => !(LOCAL_STORAGE_KEYS as readonly string[]).includes(key))) return false;
  return Object.values(local).every(value => typeof value === "string" && value.length <= 250_000);
}

/** Export local progress encrypted with a passphrase. The returned text is safe to copy, not a cloud backup. */
export async function exportProgressToEncryptedString(passphrase: string): Promise<string> {
  const db = await openProgressDatabase();
  const transaction = db.transaction(STORE, "readonly");
  const values = await Promise.all(IDB_KEYS.map(key => transaction.store.get(key)));
  const indexedDb: Record<string, unknown> = {};
  IDB_KEYS.forEach((key, index) => { if (values[index] !== undefined) indexedDb[key] = values[index]; });
  await transaction.done;

  const localStorageData: Record<string, string> = {};
  for (const key of LOCAL_STORAGE_KEYS) {
    try {
      const value = localStorage.getItem(key);
      if (value !== null) localStorageData[key] = value;
    } catch { /* Private browsing may disable localStorage. */ }
  }

  const bundle: ProgressBundle = { v: 1, ts: Date.now(), indexedDb, localStorage: localStorageData };
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const key = await deriveKey(passphrase, salt);
  const ciphertext = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv },
    key,
    new TextEncoder().encode(JSON.stringify(bundle)),
  );
  const encoded = ["v1", toBase64Url(salt), toBase64Url(iv), toBase64Url(new Uint8Array(ciphertext))].join(".");
  if (encoded.length > MAX_BUNDLE_CHARS) throw new RangeError("The progress bundle is too large to transfer safely.");
  return encoded;
}

/** Import a previously encrypted bundle. A wrong passphrase or invalid payload leaves local data unchanged. */
export async function importProgressFromEncryptedString(encoded: string, passphrase: string): Promise<boolean> {
  try {
    if (encoded.length > MAX_BUNDLE_CHARS) return false;
    const [version, saltText, ivText, cipherText, extra] = encoded.split(".");
    if (version !== "v1" || !saltText || !ivText || !cipherText || extra !== undefined) return false;
    const salt = fromBase64Url(saltText);
    const iv = fromBase64Url(ivText);
    const ciphertext = fromBase64Url(cipherText);
    if (salt.length !== 16 || iv.length !== 12 || ciphertext.length < 16) return false;

    const key = await deriveKey(passphrase, salt);
    const plaintext = await crypto.subtle.decrypt({ name: "AES-GCM", iv }, key, ciphertext);
    const parsed: unknown = JSON.parse(new TextDecoder().decode(plaintext));
    if (!validBundle(parsed)) return false;

    const db = await openProgressDatabase();
    const transaction = db.transaction(STORE, "readwrite");
    for (const [keyName, value] of Object.entries(parsed.indexedDb)) {
      await transaction.store.put(value, keyName);
    }
    await transaction.done;

    for (const [keyName, value] of Object.entries(parsed.localStorage)) {
      try { localStorage.setItem(keyName, value); } catch { /* IDB import remains valid if localStorage is unavailable. */ }
    }
    return true;
  } catch {
    return false;
  }
}
