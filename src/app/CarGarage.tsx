import { useEffect, useId, useRef, useState } from "react";
import { useNarrator } from "./useNarrator";
import CarMemoryGame from "./CarMemoryGame";
import "./car-garage.css";

const brands = [
  { id: "chevrolet", name: "شيفروليه", en: "Chevrolet" },
  { id: "mitsubishi", name: "ميتسوبيشي", en: "Mitsubishi" },
  { id: "alfa", name: "ألفا روميو", en: "Alfa Romeo" },
  { id: "kia", name: "كيا", en: "Kia" },
  { id: "daewoo", name: "دايو", en: "Daewoo" },
] as const;
type Brand = typeof brands[number]["id"];
type Dream = "lanos" | "lancer";
type BrandFilter = "all" | "found" | "new";
const brandHints: Record<Brand, string> = {
  chevrolet: "علامتها المشهورة شكل ربطة عنق ذهبية.",
  mitsubishi: "دَوّر على ثلاث ماسات حمراء.",
  alfa: "علامتها درع دائري أزرق وأحمر.",
  kia: "اسمها مكتوب بحروف لاتينية واضحة.",
  daewoo: "علامتها فيها ثلاث أشكال زرقاء متقابلة.",
};
const carColors = [
  { name: "فضي", light: "#f1f5f9", mid: "#aab6c4", dark: "#65778c" },
  { name: "أزرق", light: "#c5e5ff", mid: "#4287c9", dark: "#244a78" },
  { name: "أحمر", light: "#ffd3ca", mid: "#d64d51", dark: "#802c39" },
  { name: "أخضر", light: "#d1f7dd", mid: "#4c9c77", dark: "#285b4d" },
] as const;

function shuffledBrands(): Brand[] {
  const result = brands.map(b => b.id);
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function readCarColor() {
  try {
    const n = Number(localStorage.getItem("adham-garage-color") ?? 0);
    return Number.isInteger(n) && n >= 0 && n < carColors.length ? n : 0;
  } catch { return 0; }
}

function readBestScore() {
  try {
    const score = Number(localStorage.getItem("adham-garage-best-score") ?? 0);
    return Number.isInteger(score) && score >= 0 && score <= brands.length ? score : 0;
  } catch { return 0; }
}

function readKnownBrands(): Brand[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem("adham-garage-known-brands") ?? "[]");
    return Array.isArray(saved) ? brands.map(brand => brand.id).filter(id => saved.includes(id)) : [];
  } catch { return []; }
}

function BrandBadge({ brand }: { brand: Brand }) {
  return <svg viewBox="0 0 80 60" className="garage-badge" aria-hidden="true">
    {brand === "chevrolet" && <path d="M7 23h22v-8h22v8h22l-6 15H51v7H29v-7H7z" fill="#e8ba5a" stroke="#fff0b2" strokeWidth="3" />}
    {brand === "mitsubishi" && <g fill="#e74b4c" stroke="#ffaaa2" strokeWidth="1.5">
      <path d="M40 4l10 17-10 17-10-17zM40 38l-20 0L10 55h20zM40 38h20l10 17H50z" />
    </g>}
    {brand === "alfa" && <g>
      <path d="M16 7q24-9 48 0l-3 28q-5 13-21 22-16-9-21-22z" fill="#24486a" stroke="#e4c675" strokeWidth="3" />
      <path d="M22 16h18v5H22zm7-5h5v21h-5z" fill="#e15c60" />
      <path d="M49 12q-10 6 0 12t-1 12q-7 5-4 11" fill="none" stroke="#80c9a3" strokeWidth="4" />
    </g>}
    {brand === "kia" && <text x="40" y="41" textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight="900" fontStyle="italic" fontSize="30" fill="#e9f3ff">KIA</text>}
    {brand === "daewoo" && <g fill="#86bddc" stroke="#d6efff" strokeWidth="1.5">
      <path d="M40 10q-8 17-5 38h10q3-21-5-38zM31 13Q9 23 14 42l15 7q-5-19 2-36zM49 13q22 10 17 29l-15 7q5-19-2-36z" />
    </g>}
  </svg>;
}

function CarIllustration({ model, colorIndex = 0 }: { model: Dream; colorIndex?: number }) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const lancer = model === "lancer";
  const color = carColors[colorIndex] ?? carColors[0];
  return <svg className="garage-car" viewBox="0 0 340 180" role="img" aria-label={`رسم توضيحي لـ${lancer ? "لانسر بومة" : "لانوس"} · ${color.name}`}>
    <defs>
      <linearGradient id={`${id}-paint`} x2=".3" y2="1"><stop stopColor={color.light} /><stop offset=".4" stopColor={color.mid} /><stop offset="1" stopColor={color.dark} /></linearGradient>
      <linearGradient id={`${id}-glass`} x2=".8" y2="1"><stop stopColor="#a0c6db" /><stop offset=".5" stopColor="#40566b" /><stop offset="1" stopColor="#24384d" /></linearGradient>
    </defs>
    <ellipse cx="171" cy="153" rx="145" ry="13" fill="#080f20" opacity=".65" />
    <path d={lancer ? "M22 101l18-21 52-10 36-34q37-13 93 1l42 35 49 14 18 23-3 27-33 11-240-3-31-14z"
      : "M22 103l17-20 52-11 36-35q40-17 91-2 21 8 43 37l49 14 21 24-5 26-35 12-240-4-30-15z"} fill={`url(#${id}-paint)`} stroke="#495a6e" strokeWidth="2" />
    <path d="M98 72l33-32q30-10 70-3l24 36z" fill={`url(#${id}-glass)`} stroke="#34495e" strokeWidth="2" />
    <path d="M208 38q22 7 47 35l-23 0z" fill={`url(#${id}-glass)`} stroke="#34495e" strokeWidth="2" />
    <path d="M155 39l-6 33m54-35 21 36" stroke="#60788b" strokeWidth="3" />
    <path d="M37 87l51-11 137-1 38 1 44 14-72 8z" fill={color.light} opacity=".55" />
    <path d="M91 76l-9 49m70-50-2 53m76-52 9 49M34 111l191 6 85-10" fill="none" stroke="#687c90" strokeWidth="1.5" />
    <path d="M102 85h13m45-1h13" stroke="#536779" strokeWidth="3" strokeLinecap="round" />
    <path d="M228 91l20-5 11 7-7 8-24 1zM294 88l21 5 9 10-26-3z" fill="#e9f3eb" stroke="#63778b" strokeWidth="2" />
    <path d={lancer ? "M258 93l34-1 5 11-42 1z" : "M257 94l36-3 5 10-42 3z"} fill="#263a4d" stroke="#546879" />
    {lancer ? <path d="M275 94l3 5-6 0z" fill="#d9e5ed" /> : <path d="M272 96h4v-2h4v2h4l-1 3h-11z" fill="#e7b85b" />}
    <path d="M237 111l86-8-2 20-82 10z" fill="#62788d" stroke="#485b6f" />
    <path d="M259 117l46-5-2 10-44 6z" fill="#27394c" />
    {[59, 200].map((x, i) => <g key={x} transform={`translate(${x} ${i ? 133 : 130})`}>
      <ellipse rx="19" ry="24" fill="#202a37" stroke="#101a29" strokeWidth="2" />
      <ellipse rx="11" ry="16" fill="#a9b8c5" stroke="#5d7083" strokeWidth="2" />
      <path d="M0-13v26m-9-17 18 8m-18 0 18-8" stroke="#64788c" strokeWidth="2" />
    </g>)}
  </svg>;
}

function readDream(): Dream | null {
  try {
    const value = localStorage.getItem("adham-dream-car");
    return value === "lanos" || value === "lancer" ? value : null;
  } catch { return null; }
}

export default function CarGarage({ onBack, previewOnly = false }: { onBack: () => void; previewOnly?: boolean }) {
  const narrator = useNarrator(undefined, previewOnly);
  const [dream, setDream] = useState<Dream | null>(readDream);
  const [mode, setMode] = useState<"garage" | "quiz" | "result" | "memory">("garage");
  const [round, setRound] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [answered, setAnswered] = useState(false);
  const [order, setOrder] = useState<Brand[]>(() => ["mitsubishi", "kia", "chevrolet", "daewoo", "alfa"]);
  const [optionOrder, setOptionOrder] = useState<Brand[]>(() => shuffledBrands());
  const [colorIndex, setColorIndex] = useState(readCarColor);
  const [showHint, setShowHint] = useState(false);
  const [bestScore, setBestScore] = useState(readBestScore);
  const [knownBrands, setKnownBrands] = useState<Brand[]>(readKnownBrands);
  const [albumBrand, setAlbumBrand] = useState<Brand | null>(null);
  const [brandFilter, setBrandFilter] = useState<BrandFilter>("all");
  const quizTitleRef = useRef<HTMLHeadingElement>(null);
  const target = order[round];
  const options = optionOrder.map(id => brands.find(brand => brand.id === id)!);
  useEffect(() => {
    if (mode === "quiz") quizTitleRef.current?.focus();
  }, [mode, round]);
  useEffect(() => {
    const refreshKnownBrands = () => {
      setKnownBrands(readKnownBrands());
      setDream(readDream()); setColorIndex(readCarColor()); setBestScore(readBestScore());
    };
    window.addEventListener("storage", refreshKnownBrands);
    return () => window.removeEventListener("storage", refreshKnownBrands);
  }, []);
  const visibleBrands = brands.filter(brand => brandFilter === "all"
    || (brandFilter === "found" ? knownBrands.includes(brand.id) : !knownBrands.includes(brand.id)));
  const chooseDream = (car: Dream) => {
    setDream(car);
    if (!previewOnly) try { localStorage.setItem("adham-dream-car", car); } catch { /* Optional local save. */ }
    narrator.speak(car === "lanos" ? "اخترت شيفروليه لانوس، العربية اللي بتفكرك بجدو محمد." : "اخترت ميتسوبيشي لانسر بومة، العربية اللي بتفكرك بجدو سيد.", true);
  };
  const startQuiz = () => { narrator.stop(); setAlbumBrand(null); setOrder(shuffledBrands()); setOptionOrder(shuffledBrands()); setRound(0); setMistakes(0); setFeedback(""); setShowHint(false); setAnswered(false); setMode("quiz"); };
  const answer = (brand: Brand) => {
    if (answered) return;
    if (brand === target) {
      setAnswered(true);
      setFeedback(`صح! دي علامة ${brands.find(item => item.id === target)?.name}.`);
      setKnownBrands(previous => {
        if (previous.includes(target)) return previous;
        const nextKnown = [...previous, target];
        if (!previewOnly) try { localStorage.setItem("adham-garage-known-brands", JSON.stringify(nextKnown)); } catch { /* Optional local save. */ }
        return nextKnown;
      });
    }
    else { setMistakes(n => n + 1); setFeedback("مش هي دي. جرّب تاني، وافتكر شكل العلامة."); }
  };
  const next = () => {
    if (round === order.length - 1) {
      const score = Math.max(0, order.length - mistakes);
      setBestScore(previous => {
        const nextBest = Math.max(previous, score);
        if (!previewOnly) try { localStorage.setItem("adham-garage-best-score", String(nextBest)); } catch { /* Optional local save. */ }
        return nextBest;
      });
      setMode("result");
    } else { setRound(round + 1); setOptionOrder(shuffledBrands()); setShowHint(false); setAnswered(false); setFeedback(""); }
  };
  return <section className="car-garage" dir="rtl" aria-label="جراج أدهم">
    <header className="garage-header">
      <div><span className="eyebrow" dir="ltr">ADHAM LAB 11 · CAR GARAGE</span><h1>جراج أدهم</h1></div>
      <button className="home-tool" onClick={mode === "garage" ? onBack : () => setMode("garage")}>← {mode === "garage" ? "القائمة" : "الجراج"}</button>
    </header>
    {previewOnly && <p className="preview-only-note" role="status">وضع معاينة: اختياراتك هنا مؤقتة ومش هتغيّر الحفظ الحقيقي.</p>}
    {mode === "garage" && <>
      <p>يا أدهم، وأنت ماشي في الشارع بتعرف علامات العربيات من أول نظرة. ولما تكبر، نفسك في عربية تفكّرك بجدو محمد أو جدو سيد. اختار عربية أحلامك.</p>
      {narrator.available && <button className="secondary-action" onClick={() => narrator.speak("يا أدهم، وأنت ماشي في الشارع بتعرف علامات العربيات من أول نظرة. ولما تكبر، نفسك في عربية تفكّرك بجدو محمد أو جدو سيد. اختار عربية أحلامك.", true)}>♪ اسمع حكاية الجراج</button>}
      <div className="dream-cars">
        {(["lanos", "lancer"] as const).map(car => <button key={car} className={`dream-car ${dream === car ? "chosen" : ""}`} aria-pressed={dream === car} onClick={() => chooseDream(car)}>
          <CarIllustration model={car} colorIndex={colorIndex} />
          <strong>{car === "lanos" ? "شيفروليه لانوس" : "ميتسوبيشي لانسر بومة"}</strong>
          <span>{car === "lanos" ? "عربية جدو محمد ❤️" : "عربية جدو سيد ❤️"}</span>
          <small>{dream === car ? "✓ اختيارك المحفوظ" : "اختار العربية"}</small>
        </button>)}
      </div>
      <fieldset className="garage-colors"><legend>لون عربيات أحلامك</legend>
        {carColors.map((color, i) => <button key={color.name} aria-pressed={colorIndex === i} onClick={() => {
          setColorIndex(i); if (!previewOnly) try { localStorage.setItem("adham-garage-color", String(i)); } catch { /* Optional local preference. */ }
        }}><span style={{ background: color.mid }} aria-hidden="true" />{color.name}</button>)}
      </fieldset>
      <details className="garage-comparison"><summary>قارن عربية جدو محمد وعربية جدو سيد</summary>
        <p><strong>شيفروليه لانوس</strong> · عربية جدو محمد ❤️</p>
        <p><strong>ميتسوبيشي لانسر بومة</strong> · عربية جدو سيد ❤️</p>
      </details>
      <div className="garage-collection">
        <h2>ألبوم الماركات · {knownBrands.length} / {brands.length}</h2>
        <div className="garage-brand-filters" role="group" aria-label="فلترة ألبوم الماركات">
          <button aria-pressed={brandFilter === "all"} onClick={() => setBrandFilter("all")}>الكل ({brands.length})</button>
          <button aria-pressed={brandFilter === "found"} onClick={() => setBrandFilter("found")}>اكتشفناها ({knownBrands.length})</button>
          <button aria-pressed={brandFilter === "new"} onClick={() => setBrandFilter("new")}>لسه هنتعلمها ({brands.length - knownBrands.length})</button>
        </div>
        <div className="brand-list">{visibleBrands.map(brand => <button key={brand.id} aria-pressed={albumBrand === brand.id} aria-label={`${brand.name}${knownBrands.includes(brand.id) ? "، بطاقة مكتشفة" : "، لم تُكتشف بعد"}`} onClick={() => setAlbumBrand(brand.id)}><BrandBadge brand={brand.id} /><span>{brand.name}</span><small>{knownBrands.includes(brand.id) ? "✓ اكتشفناها" : "؟"}</small></button>)}</div>
        {visibleBrands.length === 0 && <p role="status">لسه ما اكتشفناش ماركات هنا. جرّب تحدي العلامات!</p>}
        {albumBrand && <div className="garage-brand-detail">
          <div aria-live="polite"><p><strong>{brands.find(b => b.id === albumBrand)?.name}</strong> · <span dir="ltr">{brands.find(b => b.id === albumBrand)?.en}</span></p>
          <p>{brandHints[albumBrand]}</p></div>
          <button className="secondary-action" onClick={() => narrator.speak(`${brands.find(b => b.id === albumBrand)?.name}. ${brandHints[albumBrand]}`, true)}>♪ اسمع المعلومة</button>
        </div>}
      </div>
      <button className="story-action" onClick={() => { narrator.stop(); startQuiz(); }}>ابدأ تحدي علامات العربيات ▶</button>
      <button className="secondary-action" onClick={() => { narrator.stop(); setMode("memory"); }}>🃏 ذاكرة عربيات جدو</button>
    </>}
    {mode === "memory" && <CarMemoryGame renderCar={model => <CarIllustration model={model} />} />}
    {mode === "quiz" && <div className="garage-quiz">
      <span className="eyebrow">السؤال {round + 1} / {order.length}</span>
      <progress className="garage-quiz-progress" max={order.length} value={round + (answered ? 1 : 0)} aria-label="تقدم تحدي علامات العربيات" />
      <h2 ref={quizTitleRef} tabIndex={-1}>دي علامة عربية إيه؟</h2>
      <div className="quiz-badge"><BrandBadge brand={target} /></div>
      <button className="secondary-action" aria-expanded={showHint} onClick={() => setShowHint(value => !value)}>{showHint ? "إخفاء التلميح" : "تلميح"}</button>
      {showHint && <p className="garage-hint" role="note">{brandHints[target]}</p>}
      <div className="garage-options">{options.map(brand => <button className="story-action" key={brand.id} disabled={answered} onClick={() => answer(brand.id)}>{brand.name}</button>)}</div>
      <p role="status" aria-live="polite" aria-atomic="true">{feedback}</p>
      {answered && <button className="story-action" onClick={next}>كمّل ▶</button>}
    </div>}
    {mode === "result" && <div className="garage-quiz">
      <h2>🏅 خبير العربيات يا أدهم!</h2>
      <p>عرفت العلامات الخمسة. حبك للعربيات ولذكريات جدو حاجة مميزة.</p>
      <p>أفضل نتيجة محفوظة: {bestScore} من {brands.length}.</p>
      <p>محاولات إضافية {mistakes}</p>
      <button className="story-action" onClick={startQuiz}>العب تاني</button>
      <button className="secondary-action" onClick={() => setMode("garage")}>ارجع للجراج</button>
    </div>}
  </section>;
}
