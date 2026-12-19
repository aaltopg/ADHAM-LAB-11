import { useRef, useState, type PointerEvent } from "react";
import { canPassWindGate, WIND_ROUTE_TARGETS, type WindRoute } from "./gameplayRules";
type WindGliderMiniGameProps = { route: WindRoute; onComplete: () => void };

export default function WindGliderMiniGame({ route, onComplete }: WindGliderMiniGameProps) {
  const targets = WIND_ROUTE_TARGETS[route];
  const [height, setHeight] = useState(50);
  const [gateIndex, setGateIndex] = useState(0);
  const [hint, setHint] = useState("");
  const [bestHeight, setBestHeight] = useState<number | null>(null);
  const [lastMove, setLastMove] = useState<"up" | "down" | null>(null);
  const [message, setMessage] = useState("اسحب الطائرة لأعلى أو لأسفل، ثم اعبر الحلقة.");
  const [misses, setMisses] = useState(0);
  const dragging = useRef(false);

  const updateFromPointer = (event: PointerEvent<HTMLDivElement>) => {
    if (!dragging.current) return;
    setHint("");
    const bounds = event.currentTarget.getBoundingClientRect();
    const position = ((event.clientY - bounds.top) / bounds.height) * 100;
    const next = Math.max(12, Math.min(88, position));
    setHeight(next);
    setBestHeight(previous => previous === null || Math.abs(next - targets[gateIndex]) < Math.abs(previous - targets[gateIndex]) ? next : previous);
  };

  const move = (amount: number) => { setHint(""); setLastMove(amount < 0 ? "up" : "down"); setHeight((previous) => {
    const next = Math.max(12, Math.min(88, previous + amount));
    setBestHeight(old => old === null || Math.abs(next - targets[gateIndex]) < Math.abs(old - targets[gateIndex]) ? next : old);
    return next;
  }); };

  const restart = () => {
    setHint("");
    setBestHeight(null);
    dragging.current = false;
    setHeight(50);
    setGateIndex(0);
    setMisses(0);
    setMessage("بدأنا من أول حلقة. خُد وقتك في توجيه الطائرة.");
  };

  const passGate = () => {
    if (gateIndex >= targets.length) return;
    if (!canPassWindGate(height, targets[gateIndex])) {
      setMisses(previous => previous + 1);
      setBestHeight(null);
      setMessage(misses >= 2 ? `جرّب تعديل الارتفاع نحو ${targets[gateIndex]}٪. مفيش خصم على المحاولة.` : "غيّر ارتفاع الطائرة قليلًا؛ عندك وقت كفاية للمحاولة.");
      return;
    }

    const next = gateIndex + 1;
    setBestHeight(null);
    setMisses(0);
    setHint("");
    setGateIndex(next);
    if (next === targets.length) {
      setMessage("وصلت الطائرة بسلام إلى منصة المراقبة!");
      return;
    }
    setMessage("عدّت الحلقة! وجّهها للحلقة التالية.");
  };

  const target = targets[gateIndex];
  const routeLength = route === "gust" ? 60 : 76;
  const gateLeft = 8 + ((gateIndex + 1) / (targets.length + 1)) * routeLength;
  const planeLeft = 8 + (gateIndex / targets.length) * routeLength;

  return <section className={`story-card wind-game ${route === "gust" ? "gust-route" : "watch-route"}`} dir="rtl" aria-labelledby="wind-title">
    <span className="eyebrow">المرحلة الثانية · ممر الرياح</span>
    <h2 id="wind-title">وجّه الطائرة الشراعية</h2>
    <p>اسحب الطائرة لأعلى أو لأسفل حتى تصبح في مستوى الحلقة، ثم اضغط «اعبر الحلقة». تقدر تستخدم السهمين بدل السحب، وتجرّب تاني براحتك.</p>
    <p id="wind-keyboard-help">بالكيبورد، ركّز على مسار الطيران واستخدم سهم الأعلى أو الأسفل. زر إعادة التحدي يرجعك للحلقة الأولى.</p>
    <div
      className="wind-lane"
      tabIndex={0}
      role="slider"
      aria-orientation="vertical"
      aria-valuemin={12}
      aria-valuemax={88}
      aria-valuenow={Math.round(height)}
      aria-valuetext={`ارتفاع الطائرة ${Math.round(height)} بالمئة؛ مستوى الحلقة ${target ?? targets[targets.length - 1]} بالمئة`}
      aria-disabled={gateIndex >= targets.length}
      aria-keyshortcuts="ArrowUp ArrowDown PageUp PageDown Home End"
      aria-describedby="wind-keyboard-help"
      aria-label={`الحلقة ${Math.min(gateIndex + 1, targets.length)} من ${targets.length}، استخدم سهمي الأعلى والأسفل لتوجيه الطائرة`}
      onKeyDown={(event) => {
        if (gateIndex >= targets.length) return;
        if (event.key === "ArrowUp" || event.key === "ArrowDown") {
          event.preventDefault();
          move(event.key === "ArrowUp" ? -12 : 12);
        } else if (event.key === "Home" || event.key === "End") {
          event.preventDefault();
          move(event.key === "Home" ? -100 : 100);
        } else if (event.key === "PageUp" || event.key === "PageDown") {
          event.preventDefault();
          move(event.key === "PageUp" ? -24 : 24);
        } else if (event.key === "Enter") {
          event.preventDefault();
          passGate();
        }
      }}
      onPointerDown={(event) => { if (!event.isPrimary || event.button !== 0) return; dragging.current = true; event.currentTarget.setPointerCapture(event.pointerId); updateFromPointer(event); }}
      onPointerMove={updateFromPointer}
      onPointerUp={() => { dragging.current = false; }}
      onPointerCancel={() => { dragging.current = false; }}
      onLostPointerCapture={() => { dragging.current = false; }}
    >
      <div className="wind-gate" style={{ left: `${gateLeft}%`, top: `${target ?? targets[targets.length - 1]}%` }} aria-hidden="true"><span /></div>
      <div aria-hidden="true" style={{ position: "absolute", left: 0, right: 0, top: `${target ?? targets[targets.length - 1]}%`, borderTop: "1px dashed #b0e5ff88", pointerEvents: "none" }} />
      <div className="paper-glider" style={{ left: `${planeLeft}%`, top: `${height}%`, transform: height < (target ?? 50) ? "rotate(-8deg)" : "rotate(8deg)" }} aria-hidden="true">✈</div>
    </div>
    {gateIndex < targets.length && <p className="narrator-note">ارتفاع الطائرة {Math.round(height)}٪ · ارتفاع الحلقة {targets[gateIndex]}٪</p>}
    {gateIndex < targets.length && bestHeight !== null && <p role="status">أفضل اقتراب منك للحلقة الحالية {Math.round(Math.abs(bestHeight - targets[gateIndex]))}٪</p>}
    <div className="wind-controls" role="group" aria-label="التحكم بارتفاع الطائرة">
      <button className="story-action" aria-label="ارفع الطائرة" disabled={height <= 12 || gateIndex >= targets.length} onClick={() => move(-12)}>▲</button>
      <button className="story-action" aria-label="اخفض الطائرة" disabled={height >= 88 || gateIndex >= targets.length} onClick={() => move(12)}>▼</button>
      <button className="story-action wind-pass" onClick={() => gateIndex < targets.length && passGate()} disabled={gateIndex >= targets.length}>
        {gateIndex >= targets.length ? "وصلت للمنصة" : "اعبر الحلقة"}
      </button>
    </div>
    {lastMove && <p role="status">آخر حركة: {lastMove === "up" ? "رفع الطائرة" : "خفض الطائرة"}. غيّر اتجاهها إذا احتجت.</p>}
    <p className="pattern-feedback" aria-live="polite">{message}</p>
    {gateIndex < targets.length && <button className="secondary-action" onClick={() => {
      const difference = targets[gateIndex] - height;
      setHint(Math.abs(difference) < 1 ? "أنت في مستوى الحلقة. اضغط اعبر الحلقة." : difference < 0 ? "ارفع الطائرة قليلًا." : "اخفض الطائرة قليلًا.");
    }}>💡 تلميح</button>}
    {hint && <p role="status">{hint}</p>}
    <div className="wind-progress" role="status">الحلقات المجتازة: {Math.min(gateIndex, targets.length)} / {targets.length}{gateIndex < targets.length ? ` · التالية رقم ${gateIndex + 1}` : " · اكتملت!"}</div>
    <progress aria-label="تقدم الطائرة" value={gateIndex} max={targets.length} />
    <button className="secondary-action" onClick={restart}>ابدأ تحدي الرياح من جديد</button>
    {gateIndex >= targets.length && <button className="story-action" onClick={onComplete}>تابع إلى ورشة الضوء</button>}
  </section>;
}
