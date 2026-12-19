import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const publicDir = path.join(root, "public");
const requiredAssets = [
  "assets/adham-home-portrait.png",
  "assets/adham-idle.png",
  "assets/adham-walk.png",
  "assets/adham-run.png",
  "assets/adham-jump.png",
  "assets/adham-app-icon-192.svg",
  "assets/adham-app-icon-512.svg",
];

describe("PWA and offline production assets", () => {
  it("contains every required character and app-icon asset", () => {
    for (const asset of requiredAssets) {
      expect(fs.existsSync(path.join(publicDir, asset)), `Missing public/${asset}`).toBe(true);
    }
  });

  it("contains a valid installable web manifest with existing icons", () => {
    const manifestPath = path.join(publicDir, "manifest.webmanifest");
    expect(fs.existsSync(manifestPath)).toBe(true);
    const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8")) as {
      name?: string; display?: string; icons?: Array<{ src: string; sizes: string; type: string }>;
    };
    expect(manifest.name).toBe("ADHAM LAB 11");
    expect(["standalone", "fullscreen", "minimal-ui"]).toContain(manifest.display);
    expect(manifest.icons).toHaveLength(2);
    for (const icon of manifest.icons ?? []) {
      expect(fs.existsSync(path.join(publicDir, icon.src.replace(/^\//, "")))).toBe(true);
      expect(icon.type).toBe("image/svg+xml");
    }
  });

  it("build pipeline generates the service worker after Vite has emitted hashed assets", () => {
    const packageJson = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8")) as { scripts?: { build?: string } };
    expect(packageJson.scripts?.build).toContain("node tools/generate-sw.mjs");
    expect(fs.existsSync(path.join(root, "tools/generate-sw.mjs"))).toBe(true);
  });
});
