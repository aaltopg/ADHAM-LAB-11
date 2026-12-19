import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import MainLabHub, { getChapterAction, getHubDestinationAction, getPrimaryHubAction } from "./MainLabHub";
import type { HomeScreenProps } from "./HomeScreen";

function makeProps(overrides: Partial<HomeScreenProps> = {}): HomeScreenProps {
  return {
    hasCheckpoint: false,
    soundEnabled: true,
    fullscreen: false,
    onSound: vi.fn(),
    onFullscreen: vi.fn(),
    onStart: vi.fn(),
    onResume: vi.fn(),
    onPortals: vi.fn(),
    onGarage: vi.fn(),
    onStudio: vi.fn(),
    onBirthday: vi.fn(),
    onChapter: vi.fn(),
    ...overrides,
  };
}

describe("MainLabHub destination routing", () => {
  it("routes Secret Missions to portals", () => {
    const props = makeProps();
    getHubDestinationAction("secret-missions", props)?.();
    expect(props.onPortals).toHaveBeenCalledOnce();
  });

  it("routes Garage to the garage callback", () => {
    const props = makeProps();
    getHubDestinationAction("garage", props)?.();
    expect(props.onGarage).toHaveBeenCalledOnce();
  });

  it("routes Color Forge to the studio callback", () => {
    const props = makeProps();
    getHubDestinationAction("color-forge", props)?.();
    expect(props.onStudio).toHaveBeenCalledOnce();
  });

  it("routes valid chapter choices to the existing chapter callback", () => {
    const props = makeProps();
    getChapterAction(3, props)?.();
    expect(props.onChapter).toHaveBeenCalledWith(3);
    expect(getChapterAction(-1, props)).toBeNull();
    expect(getChapterAction(4, props)).toBeNull();
  });

  it("chooses start or resume based on the checkpoint", () => {
    const fresh = makeProps();
    getPrimaryHubAction(fresh)();
    expect(fresh.onStart).toHaveBeenCalledOnce();
    expect(fresh.onResume).not.toHaveBeenCalled();
    const saved = makeProps({ hasCheckpoint: true });
    getPrimaryHubAction(saved)();
    expect(saved.onResume).toHaveBeenCalledOnce();
    expect(saved.onStart).not.toHaveBeenCalled();
  });
  it("routes Birthday 11 to the birthday stage", () => {
    const props = makeProps();
    getHubDestinationAction("birthday-11", props)?.();
    expect(props.onBirthday).toHaveBeenCalledOnce();
  });
  it.each(["visual-vault", "logic-core"] as const)("does not invent a callback for %s", (destination) => {
    expect(getHubDestinationAction(destination, makeProps())).toBeNull();
  });
});

describe("MainLabHub presentation", () => {
  it("shows resume when a checkpoint exists and preserves sound/fullscreen state", () => {
    const markup = renderToStaticMarkup(<MainLabHub {...makeProps({ hasCheckpoint: true, soundEnabled: false, fullscreen: true })} />);
    expect(markup).toContain("كمّل المغامرة");
    expect(markup).toContain('aria-pressed="false"');
    expect(markup).toContain('aria-label="الخروج من ملء الشاشة"');
    expect(markup).toContain("ENGINEERED WITH LOVE BY DAD");
  });

  it("marks unsupported destinations unavailable and exposes accessible hero and robot", () => {
    const markup = renderToStaticMarkup(<MainLabHub {...makeProps()} />);
    expect(markup).not.toContain("<main");
    expect(markup).toContain('aria-label="Visual Vault — قريبًا / الخزنة البصرية — قريبًا"');
    expect(markup).toContain('aria-label="Logic Core — قريبًا / نواة المنطق — قريبًا"');
    expect(markup).toContain('alt="أدهم — المستكشف — متحمس"');
    expect(markup).toContain('aria-label="روبوت أدهم المساعد"');
    expect(markup).toContain("ابدأ المغامرة");
    expect(markup).toContain('aria-label="إيقاف الصوت"');
    expect(markup).toContain('aria-label="ملء الشاشة"');
  });
});
