export function isPreviewModeEnabled(): boolean {
  if (import.meta.env.PROD || typeof window === "undefined") return false;
  return new URLSearchParams(window.location.search).get("preview") === "1";
}