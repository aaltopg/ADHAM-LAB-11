export type RecordingLine = { id: string; text: string };
export type RecordingFiles = Record<string, string>;
export const recordingIdsByStory = [
  ["S1-1", "S1-2", "S1-3", "S1-4a", "S1-4b", "S1-5", "S1-extra"],
  ["S2-1", "S2-2", "S2-3", "S2-4a", "S2-4b", "S2-5", "S2-extra"],
  ["S3-1", "S3-2", "S3-3", "S3-4a", "S3-4b", "S3-5", "S3-extra"],
] as const;

export type RecordingManifestReport = { valid: RecordingFiles; missing: string[]; invalid: string[] };

export function inspectRecordingManifest(value: unknown, expectedIds: readonly string[]): RecordingManifestReport {
  const valid = readRecordingFiles(value);
  const entries = value && typeof value === "object" && !Array.isArray(value) ? value as Record<string, unknown> : {};
  return {
    valid,
    missing: expectedIds.filter(id => !valid[id]),
    invalid: Object.entries(entries).filter(([id, file]) => {
      if (!expectedIds.includes(id)) return true;
      return typeof file !== "string" ||
        !/^S[1-3]-(?:[1-5]|4[ab]|extra)\.(?:wav|mp3|ogg|m4a)$/i.test(file) ||
        file.slice(0, file.lastIndexOf(".")).toLowerCase() !== id.toLowerCase();
    }).map(([id]) => id),
  };
}

export function readRecordingFiles(value: unknown): RecordingFiles {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  return Object.fromEntries(Object.entries(value).filter(([id, file]) =>
    /^S[1-3]-(?:[1-5]|4[ab]|extra)$/.test(id) &&
    typeof file === "string" && /^S[1-3]-(?:[1-5]|4[ab]|extra)\.(?:wav|mp3|ogg|m4a)$/i.test(file) &&
    file.slice(0, file.lastIndexOf(".")).toLowerCase() === id.toLowerCase()
  )) as RecordingFiles;
}

function normalizeNarrationText(text: string) {
  return text.normalize("NFC")
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
    .replace(/[إأآٱ]/g, "ا")
    .replace(/[ى]/g, "ي")
    .replace(/[؟?!،؛:.,…«»“”"'()[\]{}]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function recordingFor(text: string, lines: readonly RecordingLine[], files: RecordingFiles): string | null {
  const line = lines.find(item => item.text === text)
    ?? lines.find(item => normalizeNarrationText(item.text) === normalizeNarrationText(text));
  return line && files[line.id] ? "/voiceover/" + files[line.id] : null;
}
