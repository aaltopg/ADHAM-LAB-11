import { useEffect, useRef, useState } from "react";
import AdhamHeroCanvas from "./AdhamHeroCanvas";
import CompanionRobot from "./CompanionRobot";
import type { HomeScreenProps } from "./HomeScreen";
import "./main-lab-hub.css";

export type HubDestination = "secret-missions" | "visual-vault" | "logic-core" | "color-forge" | "garage" | "birthday-11";
type Language = "ar" | "en";
type HubCopy = {
  profileRole: string; profileName: string; level: string; title: string; subtitle: string; play: string; resume: string;
  sound: string; mute: string; fullscreen: string; exitFullscreen: string; visualVault: string; colorForge: string;
  logicCore: string; gallery: string; missions: string; birthday: string; comingSoon: string; open: string;
  home: string; lab: string; inventory: string; store: string; achievements: string; robot: string; settings: string;
  saved: string; openChapters: string; chapters: string; close: string; chapterPrefix: string;
};

const copy: Record<Language, HubCopy> = {
  ar: {
    profileRole: "المستكشف والمخترع", profileName: "أدهم · 11", level: "المستوى 11", title: "أهلاً يا أدهم",
    subtitle: "معملك جاهز. اختار بوابتك وابدأ تصنع مغامرتك.", play: "ابدأ المغامرة", resume: "كمّل المغامرة", sound: "♪ صوت", mute: "♪ صامت", fullscreen: "⛶ ملء", exitFullscreen: "↙ خروج",
    visualVault: "الخزنة البصرية", colorForge: "مصنع الألوان", logicCore: "نواة المنطق", gallery: "المعرض", missions: "المهمات السرية", birthday: "عيد ميلاد 11", comingSoon: "قريبًا", open: "فتح",
    home: "المعمل", lab: "المهمات", inventory: "الجراج", store: "عيد ميلاد", achievements: "الإنجازات", robot: "جاهز يا أدهم؟", settings: "الإعدادات", saved: "إنجازاتك المحفوظة", openChapters: "فصول المغامرة", chapters: "الفصول", close: "إغلاق", chapterPrefix: "الفصل",
  },
  en: {
    profileRole: "EXPLORER · INVENTOR", profileName: "ADHAM · 11", level: "LEVEL 11", title: "WELCOME, ADHAM",
    subtitle: "Your lab is ready. Choose a portal and create your next adventure.", play: "PLAY", resume: "RESUME", sound: "♪ SOUND", mute: "♪ MUTED", fullscreen: "⛶ FULLSCREEN", exitFullscreen: "↙ EXIT",
    visualVault: "VISUAL VAULT", colorForge: "COLOR FORGE", logicCore: "LOGIC CORE", gallery: "GALLERY", missions: "SECRET MISSIONS", birthday: "BIRTHDAY 11", comingSoon: "COMING SOON", open: "OPEN",
    home: "HOME", lab: "LAB", inventory: "INVENTORY", store: "BIRTHDAY", achievements: "ACHIEVEMENTS", robot: "READY, ADHAM?", settings: "SETTINGS", saved: "SAVED ACHIEVEMENTS", openChapters: "ADVENTURE CHAPTERS", chapters: "CHAPTERS", close: "CLOSE", chapterPrefix: "CHAPTER",
  },
};

export function getHubDestinationAction(destination: HubDestination, props: HomeScreenProps): (() => void) | null {
  switch (destination) {
    case "secret-missions": return props.onPortals;
    case "garage": return props.onGarage;
    case "color-forge": return props.onStudio;
    case "birthday-11": return props.onBirthday;
    case "visual-vault":
    case "logic-core": return null;
  }
}

type AchievementSnapshot = { knownBrands: number; bestGarageScore: number; dreamCar: string | null };
const EMPTY_SNAPSHOT: AchievementSnapshot = { knownBrands: 0, bestGarageScore: 0, dreamCar: null };
function readAchievementSnapshot(): AchievementSnapshot {
  if (typeof window === "undefined") return EMPTY_SNAPSHOT;
  try {
    const rawBrands: unknown = JSON.parse(localStorage.getItem("adham-garage-known-brands") ?? "[]");
    const knownBrands = Array.isArray(rawBrands) ? new Set(rawBrands.filter(item => ["chevrolet", "mitsubishi", "alfa", "kia", "daewoo"].includes(String(item)))).size : 0;
    const savedScore = Number(localStorage.getItem("adham-garage-best-score") ?? 0);
    const bestGarageScore = Number.isInteger(savedScore) && savedScore >= 0 && savedScore <= 5 ? savedScore : 0;
    const savedDream = localStorage.getItem("adham-dream-car");
    return { knownBrands, bestGarageScore, dreamCar: savedDream === "lanos" ? "شيفروليه لانوس" : savedDream === "lancer" ? "ميتسوبيشي لانسر بومة" : null };
  } catch { return EMPTY_SNAPSHOT; }
}

const chapters = ["مغامرة البلورات", "ممر الرياح", "ورشة الضوء", "رسالة العائلة"] as const;
export function getChapterAction(index: number, props: HomeScreenProps): (() => void) | null {
  if (!Number.isInteger(index) || index < 0 || index >= chapters.length) return null;
  return () => props.onChapter(index);
}
export function getPrimaryHubAction(props: HomeScreenProps): () => void { return props.hasCheckpoint ? props.onResume : props.onStart; }
function readLanguage(): Language {
  if (typeof window === "undefined") return "ar";
  try { return window.localStorage.getItem("adham-lab-language") === "en" ? "en" : "ar"; } catch { return "ar"; }
}

function Icon({ name }: { name: "vault" | "palette" | "logic" | "gallery" | "missions" | "birthday" }) {
  if (name === "palette") return <span aria-hidden="true">✧</span>;
  if (name === "logic") return <span aria-hidden="true">⌘</span>;
  if (name === "gallery") return <span aria-hidden="true">▧</span>;
  if (name === "missions") return <span aria-hidden="true">✦</span>;
  if (name === "birthday") return <span aria-hidden="true">11</span>;
  return <span aria-hidden="true">◇</span>;
}

export default function MainLabHub(props: HomeScreenProps) {
  const [snapshot, setSnapshot] = useState(readAchievementSnapshot);
  const [language, setLanguage] = useState<Language>(readLanguage);
  const [chapterDialogOpen, setChapterDialogOpen] = useState(false);
  const chapterTrigger = useRef<HTMLButtonElement | null>(null);
  const t = copy[language];
  const direction = language === "ar" ? "rtl" : "ltr";

  useEffect(() => {
    const refresh = () => setSnapshot(readAchievementSnapshot());
    const onStorage = (event: StorageEvent) => {
      if (event.key === null || ["adham-garage-known-brands", "adham-garage-best-score", "adham-dream-car"].includes(event.key)) refresh();
      if (event.key === "adham-lab-language") setLanguage(readLanguage());
    };
    const onVisibility = () => { if (!document.hidden) refresh(); };
    window.addEventListener("storage", onStorage); window.addEventListener("focus", refresh); window.addEventListener("pageshow", refresh); document.addEventListener("visibilitychange", onVisibility);
    return () => { window.removeEventListener("storage", onStorage); window.removeEventListener("focus", refresh); window.removeEventListener("pageshow", refresh); document.removeEventListener("visibilitychange", onVisibility); };
  }, []);

  const changeLanguage = () => {
    const next = language === "ar" ? "en" : "ar";
    setLanguage(next);
    try { localStorage.setItem("adham-lab-language", next); } catch { /* Language switching remains available without storage. */ }
  };
  const runDestination = (destination: HubDestination) => getHubDestinationAction(destination, props)?.();
  const startOrResume = getPrimaryHubAction(props);
  const achievementsAvailable = snapshot.knownBrands > 0 || snapshot.bestGarageScore > 0 || snapshot.dreamCar;

  return <section className="main-lab-hub" aria-label={language === "ar" ? "المعمل الرئيسي لأدهم" : "Adham main lab"} dir={direction} data-language={language}>
    <div className="hub-atmosphere" aria-hidden="true"><span className="hub-layer hub-layer--dome" /><span className="hub-layer hub-layer--grid" /><span className="hub-layer hub-layer--orbits" /><span className="hub-layer hub-layer--floor" /></div>
    <header className="hub-topbar">
      <div className="hub-profile" aria-label={`${t.profileRole}, ${t.profileName}`}><span className="hub-profile__badge">A11</span><span><small>{t.profileRole}</small><strong>{t.profileName}</strong></span></div>
      <div className="hub-brand" dir="ltr"><span>ADHAM</span><strong>LAB 11</strong><small>THE YOUNG CREATOR</small></div>
      <div className="hub-resource-bar" aria-label={language === "ar" ? "موارد أدهم" : "Adham resources"}><span className="hub-resource hub-resource--energy"><b aria-hidden="true">⚡</b><i /><strong>100</strong><em>＋</em></span><span className="hub-resource hub-resource--coins"><b aria-hidden="true">●</b><i /><strong>11</strong><em>＋</em></span></div>
      <div className="hub-quick-actions">
        <button type="button" className="hub-icon-button" onClick={changeLanguage} aria-label={language === "ar" ? "Switch to English" : "التبديل إلى العربية"} title={language === "ar" ? "English" : "العربية"}>{language === "ar" ? "EN" : "ع"}</button>
        <button type="button" className="hub-icon-button" onClick={props.onFullscreen} aria-pressed={props.fullscreen} aria-label={props.fullscreen ? (language === "ar" ? "الخروج من ملء الشاشة" : t.exitFullscreen) : (language === "ar" ? "ملء الشاشة" : t.fullscreen)}>{props.fullscreen ? "↙" : "⚙"}</button>
        <button type="button" className="hub-icon-button" data-sound-toggle onClick={props.onSound} aria-pressed={props.soundEnabled} aria-label={props.soundEnabled ? (language === "ar" ? "إيقاف الصوت" : t.mute) : (language === "ar" ? "تشغيل الصوت" : t.sound)}>{props.soundEnabled ? "◖" : "◌"}</button>
      </div>
    </header>

    <div className="hub-main">
      <div className="hub-intro" lang={language}><span className="hub-kicker">{t.level} · ADHAM LAB 11</span><h1>{t.title}</h1><p>{t.subtitle}</p></div>
      <section className="hub-hero-stage" aria-label={language === "ar" ? "أدهم داخل المعمل" : "Adham inside the lab"}>
        <div className="hub-hero-tech hub-hero-tech--left" aria-hidden="true">◌<small>CREATOR<br />MODE</small></div><div className="hub-hero-tech hub-hero-tech--right" aria-hidden="true">⌁<small>A11<br />ONLINE</small></div>
        <div className="hub-energy-platform" aria-hidden="true"><span /><span /><span /></div><AdhamHeroCanvas mode="explorer" expression="excited" assetAvailable /><div className="hub-robot-anchor"><CompanionRobot message={t.robot} /></div><div className="hub-hero-caption" dir="ltr"><strong>ADHAM</strong><small>EXPLORER · INVENTOR · CREATOR</small></div>
      </section>
      <button type="button" className="hub-primary-cta" onClick={startOrResume} aria-label={props.hasCheckpoint ? t.resume : t.play}><span aria-hidden="true">▶</span>{props.hasCheckpoint ? t.resume : t.play}</button>

      <nav className="hub-feature-grid" aria-label={language === "ar" ? "بوابات المعمل الرئيسية" : "Main lab portals"}>
        <button type="button" className="hub-feature hub-feature--vault" disabled aria-label={`${language === "ar" ? "Visual Vault — قريبًا / " : ""}${t.visualVault} — ${t.comingSoon}`}><Icon name="vault" /><span><strong>{t.visualVault}</strong><small>VISUAL VAULT · {t.comingSoon}</small></span><b>⌑</b></button>
        <button type="button" className="hub-feature hub-feature--forge" onClick={() => runDestination("color-forge")}><Icon name="palette" /><span><strong>{t.colorForge}</strong><small>COLOR FORGE</small></span><b>↗</b></button>
        <button type="button" className="hub-feature hub-feature--logic" disabled aria-label={`${language === "ar" ? "Logic Core — قريبًا / " : ""}${t.logicCore} — ${t.comingSoon}`}><Icon name="logic" /><span><strong>{t.logicCore}</strong><small>LOGIC CORE · {t.comingSoon}</small></span><b>⌑</b></button>
        <button type="button" className="hub-feature hub-feature--gallery" onClick={() => runDestination("garage")}><Icon name="gallery" /><span><strong>{t.gallery}</strong><small>GALLERY · {t.open}</small></span><b>↗</b></button>
      </nav>
      {achievementsAvailable && <aside className="hub-achievements" role="status" aria-live="polite" aria-atomic="true" aria-label={t.saved}><strong>{t.saved}</strong>{snapshot.knownBrands > 0 && <span>🚘 {snapshot.knownBrands}/5</span>}{snapshot.bestGarageScore > 0 && <span>🏅 {snapshot.bestGarageScore}/5</span>}{snapshot.dreamCar && <span>💙 {snapshot.dreamCar}</span>}</aside>}
    </div>

    <nav className="hub-dock" aria-label={language === "ar" ? "شريط التنقل" : "Main navigation"}>
      <button type="button" className="hub-dock__item hub-dock__item--active" aria-current="page"><span aria-hidden="true">⌂</span><small>{t.home}</small></button>
      <button type="button" className="hub-dock__item" onClick={() => runDestination("secret-missions")}><Icon name="missions" /><small>{t.lab}</small></button>
      <button type="button" className="hub-dock__item" onClick={() => runDestination("garage")}><span aria-hidden="true">▣</span><small>{t.inventory}</small></button>
      <button type="button" className="hub-dock__item" onClick={() => runDestination("birthday-11")}><Icon name="birthday" /><small>{t.store}</small></button>
      <button type="button" className="hub-dock__item" disabled aria-label={`${t.achievements} — ${t.comingSoon}`}><span aria-hidden="true">★</span><small>{t.achievements}</small></button>
    </nav>
    <footer className="hub-signature">ENGINEERED WITH LOVE BY DAD. <span aria-hidden="true">♥</span></footer>

    {chapterDialogOpen && <div className="hub-dialog-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) { setChapterDialogOpen(false); chapterTrigger.current?.focus(); } }}><section className="hub-chapter-dialog" role="dialog" aria-modal="true" aria-labelledby="hub-chapter-title" dir="rtl"><button type="button" className="hub-dialog-close" onClick={() => { setChapterDialogOpen(false); chapterTrigger.current?.focus(); }} aria-label={t.close}>×</button><span className="hub-kicker">{t.openChapters}</span><h2 id="hub-chapter-title">{t.chapters}</h2><div className="hub-chapter-list">{chapters.map((chapter, index) => <button type="button" key={chapter} onClick={() => { setChapterDialogOpen(false); getChapterAction(index, props)?.(); }}>{`${t.chapterPrefix} 0${index + 1}`}<strong>{language === "ar" ? chapter : ["CRYSTAL ADVENTURE", "WIND PASSAGE", "LIGHT WORKSHOP", "FAMILY MESSAGE"][index]}</strong><span aria-hidden="true">↗</span></button>)}</div></section></div>}
  </section>;
}
