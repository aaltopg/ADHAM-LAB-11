import { useRef, useState, type KeyboardEvent } from "react";
import { placeBridgePiece, removeBridgePiece, type BridgeApproach } from "./gameplayRules";
type BridgeBuilderMiniGameProps = { approach: BridgeApproach; onComplete: () => void };

const pieceIds = ["a", "b", "c", "d", "e"];

export default function BridgeBuilderMiniGame({ approach, onComplete }: BridgeBuilderMiniGameProps) {
  const slotRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const inventoryRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [slots, setSlots] = useState<Array<string | null>>(() => Array(5).fill(null));
  const [selectedPiece, setSelectedPiece] = useState<string | null>(null);
  const [message, setMessage] = useState("اختار قطعة، ثم اضغط موضعًا مضيئًا في الجسر.");
  const [built, setBuilt] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [placedOrder, setPlacedOrder] = useState<string[]>([]);
  const [lastAction, setLastAction] = useState("اختار قطعة للبدء.");
  const nextSlot = slots.findIndex(slot => slot === null);

  const restart = () => {
    setShowHint(false);
    setPlacedOrder([]);
    setSlots(Array(5).fill(null));
    setSelectedPiece(null);
    setBuilt(false);
    setMessage("رجعت القطع للمجموعة. ابدأ تركيب الجسر براحتك.");
    setLastAction("الجسر جاهز لمحاولة جديدة.");
  };

  const moveFocus = (event: KeyboardEvent<HTMLButtonElement>, index: number, refs: typeof slotRefs.current) => {
    const delta = event.key === "ArrowRight" || event.key === "ArrowDown" ? 1 : event.key === "ArrowLeft" || event.key === "ArrowUp" ? -1 : 0;
    if (!delta) return;
    event.preventDefault();
    for (let offset = 1; offset <= refs.length; offset++) {
      const next = (index + delta * offset + refs.length) % refs.length;
      const button = refs[next];
      if (button && !button.disabled) { button.focus(); break; }
    }
  };

  const cancelSelection = () => {
    if (!selectedPiece || built) return;
    setSelectedPiece(null);
    setMessage("ألغيت تحديد القطعة. يمكنك اختيار قطعة أخرى.");
    setLastAction("لم يتم تغيير مواضع الجسر.");
  };

  const placeInSlot = (index: number) => {
    if (built || !Number.isInteger(index) || index < 0 || index >= pieceIds.length) return;
    setShowHint(false);
    if (slots[index]) {
      const removed = slots[index]!;
      setSelectedPiece(removed);
      setSlots((previous) => removeBridgePiece(previous, index) ?? previous);
      setPlacedOrder(previous => {
        const orderIndex = previous.lastIndexOf(removed);
        return orderIndex < 0 ? previous : [...previous.slice(0, orderIndex), ...previous.slice(orderIndex + 1)];
      });
      setMessage("رجعت القطعة للمجموعة. اختار مكانًا ثانيًا.");
      setLastAction(`شلت القطعة من الموضع ${index + 1}.`);
      return;
    }
    if (!selectedPiece || !pieceIds.includes(selectedPiece)) {
      setMessage("اختار قطعة من المجموعة الأول.");
      return;
    }

    const next = placeBridgePiece(slots, selectedPiece, index);
    if (!next) {
      setMessage("اختار موضعًا فاضيًا للقطعة.");
      return;
    }
    setSlots(next);
    setPlacedOrder(previous => [...previous, selectedPiece]);
    setLastAction(`ثبتت القطعة ${pieceIds.indexOf(selectedPiece) + 1} في الموضع ${index + 1}.`);
    setSelectedPiece(null);
    if (next.every(Boolean)) {
      setBuilt(true);
      setMessage("اتصلت القطع! صار في طريق آمن للمرصد.");
    } else {
      setMessage("ثبتت القطعة. اختار القطعة التالية.");
    }
  };

  const undoLastPlacement = () => {
    const piece = [...placedOrder].reverse().find(item => slots.includes(item));
    if (!piece) return;
    const slotIndex = slots.indexOf(piece);
    setSlots(previous => removeBridgePiece(previous, slotIndex) ?? previous);
    setPlacedOrder(previous => {
      const orderIndex = previous.lastIndexOf(piece);
      return orderIndex < 0 ? previous : [...previous.slice(0, orderIndex), ...previous.slice(orderIndex + 1)];
    });
    setSelectedPiece(null);
    setMessage(`تراجعت عن تركيب القطعة ${pieceIds.indexOf(piece) + 1}.`);
    setLastAction(`أزلت آخر قطعة من الموضع ${slotIndex + 1}.`);
  };

  return <section className={`story-card bridge-game ${approach}`} dir="rtl" aria-labelledby="bridge-title" onKeyDown={event => { if (event.key === "Escape") cancelSelection(); }}>
    <span className="eyebrow">المرحلة الثالثة · ورشة الضوء</span>
    <h2 id="bridge-title">ركّب جسرًا يوصل للمرصد</h2>
    <p>اختار قطعة من المجموعة، ثم اضغط واحدًا من المواضع الخمسة. تقدر تضغط قطعة موضوعة عشان تشيلها وتغيّر مكانها.</p>
    <p id="bridge-help">بإمكانك التنقل بين القطع والمواضع بزر Tab، ثم الاختيار بمفتاح Enter. زر إعادة التركيب يفرغ الجسر.</p>
    <div className={`bridge-track ${built ? "is-built" : ""}`} role="group" aria-label="خمس مواضع لبناء الجسر" aria-describedby="bridge-help">
      {slots.map((piece, index) => <button
        ref={node => { slotRefs.current[index] = node; }}
        className={`bridge-slot ${piece ? "filled" : ""} ${selectedPiece && !piece ? "available" : ""}`}
        key={index}
        aria-label={piece ? `إزالة القطعة ${index + 1}` : `موضع الجسر ${index + 1}`}
        aria-keyshortcuts="ArrowLeft ArrowRight ArrowUp ArrowDown"
        onKeyDown={event => moveFocus(event, index, slotRefs.current)}
        onClick={() => placeInSlot(index)}
        disabled={built}
      >
        {piece ? <span className="bridge-piece">▰ {pieceIds.indexOf(piece) + 1}<small> · {placedOrder.indexOf(piece) + 1}</small></span> : selectedPiece ? <span aria-hidden="true" className="bridge-piece" style={{ opacity: .55 }}>▱ {pieceIds.indexOf(selectedPiece) + 1}</span> : <span aria-hidden="true">+</span>}
      </button>)}
    </div>
    <div className="bridge-inventory" role="group" aria-label="قطع الجسر المتاحة" aria-describedby="bridge-help">
      {pieceIds.map((piece, index) => <button
        ref={node => { inventoryRefs.current[index] = node; }}
        className={`bridge-inventory-piece ${selectedPiece === piece ? "selected" : ""}`}
        key={piece}
        onClick={() => {
          if (!built && !slots.includes(piece)) {
            setSelectedPiece(previous => previous === piece ? null : piece);
            setMessage(selectedPiece === piece ? "ألغيت تحديد القطعة." : `اخترت القطعة رقم ${index + 1}. اضغط موضعًا فارغًا.`);
          }
        }}
        disabled={built || slots.includes(piece)}
        aria-pressed={selectedPiece === piece}
        aria-keyshortcuts="Enter Space"
        onKeyDown={event => moveFocus(event, index, inventoryRefs.current)}
        aria-label={`قطعة بناء ${index + 1}${selectedPiece === piece ? " محددة" : ""}`}
      >▰ {index + 1}</button>)}
    </div>
    <p role="status" aria-live="polite" aria-atomic="true">القطع المثبتة {slots.filter(Boolean).length} / {pieceIds.length}{selectedPiece ? ` · القطعة المحددة ${pieceIds.indexOf(selectedPiece) + 1}` : ""}{built ? " · اكتمل الجسر!" : ""}</p>
    <p aria-live="polite">{lastAction}</p>
    <progress aria-label="تقدم بناء الجسر" value={slots.filter(Boolean).length} max={pieceIds.length} />
    {!built && <button className="secondary-action" onClick={() => setShowHint(!showHint)} aria-expanded={showHint}>💡 تلميح البناء</button>}
    {!built && placedOrder.some(piece => slots.includes(piece)) && <button className="secondary-action" onClick={undoLastPlacement}>تراجع عن آخر قطعة</button>}
    {showHint && nextSlot >= 0 && <p role="status">ابدأ بالموضع الفارغ رقم {nextSlot + 1}، واختر أي قطعة متاحة.</p>}
    <p className={`pattern-feedback ${built ? "success" : ""}`} aria-live="polite">{message}</p>
    <button className="secondary-action" onClick={restart}>أعد تركيب الجسر</button>
    {built && <button className="story-action" onClick={onComplete}>تابع إلى تحدي الذاكرة</button>}
  </section>;
}
