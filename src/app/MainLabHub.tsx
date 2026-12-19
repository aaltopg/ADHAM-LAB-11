import { useEffect, useRef, useState } from "react";
import AdhamHeroCanvas from "./AdhamHeroCanvas";
import CompanionRobot from "./CompanionRobot";
import type { HomeScreenProps } from "./HomeScreen";
import "./main-lab-hub.css";

export type HubDestination = "secret-missions" | "visual-vault" | "logic-core" | "color-forge" | "garage" | "birthday-11";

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
    const knownBrands = Array.isArray(rawBrands)
      ? new Set(rawBrands.filter(item => ["chevrolet", "mitsubishi", "alfa", "kia", "daewoo"].includes(String(item)))).size
      : 0;
    const savedScore = Number(localStorage.getItem("adham-garage-best-score") ?? 0);
    const bestGarageScore = Number.isInteger(savedScore) && savedScore >= 0 && savedScore <= 5 ? savedScore : 0;
    const savedDream = localStorage.getItem("adham-dream-car");
    return {
      knownBrands,
      bestGarageScore,
      dreamCar: savedDream === "lanos" ? "شيفروليه لانوس" : savedDream === "lancer" ? "ميتسوبيشي لانسر بومة" : null,
    };
  } catch { return EMPTY_SNAPSHOT; }
}

const chapters = ["مغامرة البلورات", "ممر الرياح", "ورشة الضوء", "رسالة العائلة"] as const;

export function getChapterAction(index: number, props: HomeScreenProps): (() => void) | null {
  if (!Number.isInteger(index) || index < 0 || index >= chapters.length) return null;
  return () => props.onChapter(index);
}

export function getPrimaryHubAction(props: HomeScreenProps): () => void {
  return props.hasCheckpoint ? props.onResume : props.onStart;
}

export default function MainLabHub(props: HomeScreenProps) {
  const [snapshot, setSnapshot] = useState(readAchievementSnapshot);
  const [chapterDialogOpen, setChapterDialogOpen] = useState(false);
  const chapterTrigger = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const refresh = () => setSnapshot(readAchievementSnapshot());
    const onStorage = (event: StorageEvent) => {
      if (event.key === null || ["adham-garage-known-brands", "adham-garage-best-score", "adham-dream-car"].includes(event.key)) refresh();
    };
    const onVisibility = () => { if (!document.hidden) refresh(); };
    window.addEventListener("storage", onStorage);
    window.addEventListener("focus", refresh);
    window.addEventListener("pageshow", refresh);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("focus", refresh);
      window.removeEventListener("pageshow", refresh);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  const runDestination = (destination: HubDestination) => getHubDestinationAction(destination, props)?.();
  const startOrResume = getPrimaryHubAction(props);

  return <section className="main-lab-hub" aria-label="المعمل الرئيسي لأدهم">
    <div className="hub-atmosphere" aria-hidden="true">
      <span className="hub-layer hub-layer--dome" />
      <span className="hub-layer hub-layer--grid" />
      <span className="hub-layer hub-layer--orbits" />
      <span className="hub-layer hub-layer--floor" />
    </div>

    <header className="hub-topbar">
<div className="hub-brand" dir="ltr"><span>ADHAM</span><strong>LAB 11</strong><small>THE YOUNG CREATOR</small></div>
<div className="hub-status-row">
<div className="hub-profile" aria-label="ملف أدهم، العمر 11 سنة">
        <span className="hub-profile__badge">A11</span>
        <span><small>المستكشف والمخترع</small><strong>أدهم · 11</strong></span>
      </div>

</div>
</header>

    <div className="hub-main">
      <div className="hub-intro" dir="rtl">
        <span className="hub-kicker">مركز القيادة · المستوى 11</span>
        <h1>أهلاً يا <em>أدهم</em></h1>
        <p>معملك جاهز. اختار بوابتك وابدأ تصنع مغامرتك.</p>
      </div>

      <section className="hub-hero-stage" aria-label="بطل المعمل">
<div className="hub-control-bar">
  <button type="button" className="hub-tool" data-sound-toggle onClick={props.onSound} aria-label={props.soundEnabled ? "إيقاف الصوت" : "تشغيل الصوت"} aria-pressed={props.soundEnabled}>{props.soundEnabled ? "♪ صوت" : "♪ صامت"}</button>
  <button type="button" className="hub-tool" onClick={props.onFullscreen} aria-label={props.fullscreen ? "الخروج من ملء الشاشة" : "ملء الشاشة"} aria-pressed={props.fullscreen}>{props.fullscreen ? "↙ خروج" : "⛶ ملء"}</button>
</div>
        <div className="hub-energy-platform" aria-hidden="true"><span /><span /><span /></div>
        <AdhamHeroCanvas mode="explorer" expression="excited" assetAvailable />
        <div className="hub-robot-anchor"><CompanionRobot message="جاهز يا أدهم؟" /></div>
        <div className="hub-hero-caption" dir="ltr"><strong>ADHAM</strong><small>EXPLORER · INVENTOR · CREATOR</small></div>
      </section>

      <button type="button" className="hub-primary-cta" onClick={startOrResume}>
        <span aria-hidden="true">▶</span>{props.hasCheckpoint ? "كمّل المغامرة" : "ابدأ المغامرة"}
      </button>

      <nav className="hub-destinations" aria-label="بوابات المعمل">
        <button type="button" className="hub-destination hub-destination--missions" onClick={() => runDestination("secret-missions")}>
          <span className="hub-destination__icon" aria-hidden="true">✦</span><span><strong>المهمات السرية</strong><small>SECRET MISSIONS</small></span><b aria-hidden="true">↗</b>
        </button>
        <button type="button" className="hub-destination hub-destination--vault" disabled aria-label="Visual Vault — قريبًا">
          <span className="hub-destination__icon" aria-hidden="true">◇</span><span><strong>الخزنة البصرية</strong><small>VISUAL VAULT · قريبًا</small></span><b aria-hidden="true">⌑</b>
        </button>
        <button type="button" className="hub-destination hub-destination--logic" disabled aria-label="Logic Core — قريبًا">
          <span className="hub-destination__icon" aria-hidden="true">⌘</span><span><strong>نواة المنطق</strong><small>LOGIC CORE · قريبًا</small></span><b aria-hidden="true">⌑</b>
        </button>
        <button type="button" className="hub-destination hub-destination--forge" onClick={() => runDestination("color-forge")}>
          <span className="hub-destination__icon" aria-hidden="true">✧</span><span><strong>مصنع الألوان</strong><small>COLOR FORGE</small></span><b aria-hidden="true">↗</b>
        </button>
      </nav>

      {(snapshot.knownBrands > 0 || snapshot.bestGarageScore > 0 || snapshot.dreamCar) && <aside className="hub-achievements" role="status" aria-live="polite" aria-atomic="true" aria-label="ملخص إنجازاتك المحفوظة على هذا الجهاز" dir="rtl">
        <strong>إنجازاتك المحفوظة</strong>
        {snapshot.knownBrands > 0 && <span>🚘 اكتشفت {snapshot.knownBrands} من 5 ماركات</span>}
        {snapshot.bestGarageScore > 0 && <span>🏅 أفضل تحدي: {snapshot.bestGarageScore} من 5</span>}
        {snapshot.dreamCar && <span>💙 عربية أحلامك: {snapshot.dreamCar}</span>}
      </aside>}

      <nav className="hub-dock" aria-label="شريط المعمل">
        <button type="button" className="hub-dock__item hub-dock__item--active" aria-current="page"><span aria-hidden="true">⌂</span><small>المعمل</small></button>
        <button type="button" className="hub-dock__item" onClick={() => runDestination("garage")}><span aria-hidden="true">⚙</span><small>الجراج</small></button>
        <button type="button" className="hub-dock__item" onClick={() => { chapterTrigger.current = document.activeElement as HTMLButtonElement; setChapterDialogOpen(true); }}><span aria-hidden="true">▤</span><small>الفصول</small></button>
        <button type="button" className="hub-dock__item" disabled aria-label="إنجازات — قريبًا"><span aria-hidden="true">★</span><small>الإنجازات</small></button>
<button type="button" className="hub-dock__item hub-dock__item--birthday" onClick={() => runDestination("birthday-11")} aria-label="فتح مرحلة عيد ميلاد 11"><span aria-hidden="true">11</span><small>عيد ميلاد</small></button>


      </nav>
    </div>

    <footer className="hub-signature">ENGINEERED WITH LOVE BY DAD. <span aria-hidden="true">♥</span></footer>

    {chapterDialogOpen && <div className="hub-dialog-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) { setChapterDialogOpen(false); chapterTrigger.current?.focus(); } }}>
      <section className="hub-chapter-dialog" role="dialog" aria-modal="true" aria-labelledby="hub-chapter-title" dir="rtl">
        <button type="button" className="hub-dialog-close" onClick={() => { setChapterDialogOpen(false); chapterTrigger.current?.focus(); }} aria-label="إغلاق">×</button>
        <span className="hub-kicker">اختر وجهتك</span><h2 id="hub-chapter-title">فصول المغامرة</h2>
        <div className="hub-chapter-list">{chapters.map((chapter, index) => <button type="button" key={chapter} onClick={() => { setChapterDialogOpen(false); getChapterAction(index, props)?.(); }}>{`0${index + 1}`}<strong>{chapter}</strong><span aria-hidden="true">↗</span></button>)}</div>
      </section>
    </div>}
  </section>;
}
