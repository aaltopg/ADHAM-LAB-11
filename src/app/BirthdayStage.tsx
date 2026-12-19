import { useState } from "react";

const TOTAL_SPARKS = 11;
const sparkPositions = [
  [12, 18], [28, 27], [47, 16], [68, 22], [87, 17],
  [18, 43], [39, 38], [61, 43], [82, 39], [30, 67], [70, 68],
] as const;

function loadCollected(): Set<number> {
  if (typeof window === "undefined") return new Set();
  try {
    const stored: unknown = JSON.parse(localStorage.getItem("adham-birthday-11-sparks") ?? "[]");
    return new Set(Array.isArray(stored) ? stored.filter((value): value is number => Number.isInteger(value) && value >= 0 && value < TOTAL_SPARKS) : []);
  } catch { return new Set(); }
}

export default function BirthdayStage({ onBack }: { onBack: () => void }) {
  const [collected, setCollected] = useState<Set<number>>(loadCollected);
  const complete = collected.size === TOTAL_SPARKS;

  const collect = (index: number) => {
    if (collected.has(index)) return;
    const next = new Set(collected).add(index);
    setCollected(next);
    try { localStorage.setItem("adham-birthday-11-sparks", JSON.stringify([...next].sort((a, b) => a - b))); } catch { /* Progress is still playable when storage is unavailable. */ }
  };

  const reset = () => {
    setCollected(new Set());
    try { localStorage.removeItem("adham-birthday-11-sparks"); } catch { /* Reset remains available without storage. */ }
  };

  return <section className="birthday-stage" dir="rtl" aria-labelledby="birthday-stage-title">
    <header className="birthday-stage__header">
      <button type="button" className="birthday-stage__back" onClick={onBack}>← العودة للمعمل</button>
      <div>
        <span className="eyebrow">ADHAM LAB 11 · SPECIAL STAGE</span>
        <h1 id="birthday-stage-title">مهمة عيد الميلاد: اجمع شرارات 11</h1>
        <p>الصورة الاحتفالية هي بوابة المرحلة. اضغط على الشرارات المضيئة واحدةً واحدةً لتفتح مفاجأة أدهم.</p>
      </div>
      <div className="birthday-stage__score" role="status" aria-live="polite"><strong>{collected.size} / {TOTAL_SPARKS}</strong><span>شرارة مجمّعة</span></div>
    </header>

    <div className={`birthday-stage__scene${complete ? " is-complete" : ""}`} aria-label="مشهد معمل أدهم في عيد ميلاده الحادي عشر">
      <div className="birthday-stage__scanlines" aria-hidden="true" />
      {sparkPositions.map(([left, top], index) => <button
        type="button"
        key={index}
        className={`birthday-spark${collected.has(index) ? " is-collected" : ""}`}
        style={{ left: `${left}%`, top: `${top}%` }}
        onClick={() => collect(index)}
        aria-label={collected.has(index) ? `الشرارة ${index + 1} مجمّعة` : `اجمع الشرارة ${index + 1}`}
        aria-pressed={collected.has(index)}
      ><span aria-hidden="true">✦</span></button>)}
      {complete && <div className="birthday-stage__celebration" role="status"><span aria-hidden="true">✦ 11 ✦</span><h2>فتحت مفاجأة عيد الميلاد!</h2><p>كل سنة وإنت طيب يا أدهم. مغامرتك الجاية بدأت من هنا.</p></div>}
    </div>

    <footer className="birthday-stage__footer">
      <p>{complete ? "أحسنت! تقدر تعيد المرحلة أو ترجع لمعملك." : "ابحث عن الشرارات البنفسجية والسماوية في كل أركان المعمل."}</p>
      <button type="button" className="secondary-action" onClick={reset} disabled={collected.size === 0}>إعادة المرحلة</button>
    </footer>
  </section>;
}
