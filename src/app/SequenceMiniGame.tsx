import { useState } from "react";

type SequenceMiniGameProps = { onComplete: () => void };

const sequences = [
  ["cyan", "purple", "cyan", "gold"],
  ["gold", "cyan", "purple", "gold"],
  ["purple", "gold", "cyan", "purple"],
];
const crystals = [
  { id: "cyan", label: "الأزرق", mark: "✦" },
  { id: "purple", label: "البنفسجي", mark: "◆" },
  { id: "gold", label: "الذهبي", mark: "★" },
];

export default function SequenceMiniGame({ onComplete }: SequenceMiniGameProps) {
  const [round, setRound] = useState(0);
  const answer = sequences[round % sequences.length];
  const [remembering, setRemembering] = useState(true);
  const [picks, setPicks] = useState<string[]>([]);
  const [solved, setSolved] = useState(false);
  const [message, setMessage] = useState("");
  const [hint, setHint] = useState("");
  const [previewIndex, setPreviewIndex] = useState<number | null>(null);
  const [bestStreak, setBestStreak] = useState(0);

  const startRecall = () => {
    if (!remembering) return;
    setRemembering(false);
    setPicks([]);
    setMessage("اختار البلورات بنفس الترتيب.");
  };

  const replaySequence = () => {
    setHint("");
    setPreviewIndex(null);
    setRemembering(true);
    setPicks([]);
    setSolved(false);
    setMessage("شاهد الترتيب مرة أخرى، ثم جرّب براحتك.");
  };

  const choose = (id: string) => {
    if (remembering || solved || picks.length >= answer.length || !crystals.some(crystal => crystal.id === id)) return;
    setHint("");
    const next = [...picks, id];
    setPicks(next);
    if (next.length !== answer.length) return;

    if (next.every((crystal, index) => crystal === answer[index])) {
      setSolved(true);
      setBestStreak(previous => Math.max(previous, next.length));
      setMessage("ذاكرتك قوية! رتبت البلورات صح.");
    } else {
      const correctPrefix = next.findIndex((crystal, index) => crystal !== answer[index]);
      setBestStreak(previous => Math.max(previous, correctPrefix < 0 ? next.length : correctPrefix));
      setMessage("قربت! ابدأ التذكر وحاول تاني براحتك.");
    }
  };

  return <section className="story-card pattern-game" dir="rtl" aria-labelledby="memory-title">
    <span className="eyebrow">المعمل · تحدي الذاكرة</span>
    <h2 id="memory-title">رتّب البلورات من ذاكرتك</h2>
    <p>شاهد البلورات الأربع بالترتيب من اليمين لليسار. لما تكون جاهز اضغط «حفظت الترتيب»، ثم اختارها بنفس الترتيب.</p>
    <p role="status">جولة الذاكرة {round + 1} · {remembering ? "وقت المشاهدة" : `الاختيارات ${picks.length} / ${answer.length}`}</p>
    <p>أفضل سلسلة صحيحة في الجولة {bestStreak} / {answer.length}</p>
    <div className="pattern-sequence" role="group" aria-label={remembering ? "تسلسل البلورات" : "اختياراتك"}>
      {(remembering ? answer : Array.from({ length: answer.length }, (_, index) => picks[index])).map((id, index) => {
        const crystal = crystals.find((item) => item.id === id);
        return <span className={`pattern-token ${crystal?.id ?? "unknown"}`} key={index} aria-label={`الموضع ${index + 1} · ${crystal?.label ?? "فارغ"}`}
          style={remembering && previewIndex === index ? { outline: "2px solid currentColor", outlineOffset: "3px" } : undefined}>
          {crystal?.mark ?? "؟"}
        </span>;
      })}
    </div>
    {remembering && <div>
      <button className="secondary-action" onClick={() => setPreviewIndex(previous => previous === null ? 0 : (previous + 1) % answer.length)}>الموضع التالي</button>
      {previewIndex !== null && <span role="status"> الموضع {previewIndex + 1} · {crystals.find(item => item.id === answer[previewIndex])?.label}</span>}
    </div>}
    {remembering ? <button className="story-action" onClick={startRecall}>حفظت الترتيب</button> : <div className="pattern-choices">
      {crystals.map((crystal) => <button
        className={`story-action pattern-choice ${crystal.id}`}
        key={crystal.id}
        onClick={() => choose(crystal.id)}
        disabled={solved || picks.length >= answer.length}
        aria-pressed={picks[picks.length - 1] === crystal.id}
      >
        <span aria-hidden="true">{crystal.mark}</span> {crystal.label}
      </button>)}
    </div>}
    <p className={`pattern-feedback ${solved ? "success" : ""}`} aria-live="polite">{message}</p>
    {!remembering && !solved && <button className="secondary-action" onClick={() => {
      const mismatch = picks.findIndex((pick, index) => pick !== answer[index]);
      const next = crystals.find(item => item.id === answer[picks.length]);
      setHint(mismatch >= 0 ? `راجع الاختيار رقم ${mismatch + 1} باستخدام التراجع.` : next ? `التلميح التالي · ${next.label}` : "راجع ترتيبك.");
    }}>💡 تلميح الذاكرة</button>}
    {hint && <p role="status">{hint}</p>}
    {!remembering && !solved && picks.length > 0 && <button className="secondary-action" onClick={() => {
      setPicks(previous => previous.slice(0, -1));
      setHint("");
      setMessage("رجعنا آخر اختيار. اختار البلورة التالية براحتك.");
    }}>↶ تراجع عن آخر اختيار</button>}
    {!remembering && !solved && <button className="story-action" onClick={replaySequence}>{picks.length === answer.length ? "جرّب من جديد" : "اعرض الترتيب تاني"}</button>}
    {solved && <button className="secondary-action" onClick={() => {
      setRound(previous => previous + 1); replaySequence();
    }}>تدرّب على ترتيب جديد</button>}
    {solved && <button className="story-action" onClick={onComplete}>إلى رسالة بابا وماما</button>}
  </section>;
}
