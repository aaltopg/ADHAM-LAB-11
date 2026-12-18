import { useId } from "react";
import type { PortalIndex } from "./PortalScreen";

export default function ComicScene({ mission, frame, choice }: { mission: PortalIndex; frame: number; choice: number | null }) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const safeMission: PortalIndex = mission === 1 || mission === 2 ? mission : 0;
  const safeFrame = Number.isInteger(frame) ? Math.max(0, Math.min(4, frame)) : 0;
  const safeChoice = choice === 0 || choice === 1 ? choice : null;
  const colors = [["#173d50", "#79aa85", "#ffe198"], ["#382049", "#bd6446", "#ffbb66"], ["#262654", "#715299", "#91e8ff"]][safeMission];
  const close = safeFrame === 1 || safeFrame === 3;
  const hero = close ? { x: 15, y: 12, w: 150, h: 390 }
    : safeFrame === 2 ? { x: 34, y: 28, w: 72, h: 188 }
    : safeFrame === 4 ? { x: 137, y: 32, w: 65, h: 170 } : { x: 106, y: 18, w: 78, h: 204 };
  const sceneNames = ["وادي الفطر مع أدهم وماريو", "أدهم والنمر الناري", "أدهم والروبوت في ورشة الضوء"];
  const frameNames = ["بداية المغامرة", "اكتشاف جديد", "لحظة الاختيار", "نتيجة الاختيار", "الاستعداد للتحدي"];
  const frameDescriptions: Record<PortalIndex, string[]> = {
    0: ["أدهم يستكشف وادي الفطر بين التلال.", "يلتقي أدهم ماريو في الوادي.", "يظهر أمام أدهم طريقان للاختيار.", safeChoice === 0 ? "علامة نجاح تلخص اختيار أدهم." : "نجمة مضيئة تلخص فكرة أدهم.", "بوابة مضيئة تدعو أدهم إلى التحدي."],
    1: ["لهيب دافئ يحيط بأدهم حين يشعر بالغضب.", "تظهر علامات تساعد أدهم على التوقف وأخذ نفس.", "يختار أدهم طريقة لتهدئة نفسه.", "علامة مضيئة تبرز نتيجة اختيار أدهم.", "حلقة مضيئة تستعد لعبور الطائرة."],
    2: ["يرى أدهم روبوتًا صغيرًا قرب جسر ناقص.", "يشير الروبوت إلى الجسر الذي يحتاج إصلاحًا.", "يفكر أدهم والروبوت في طريقة للمساعدة.", "علامة مضيئة تلخص قرار أدهم.", "يستعد أدهم والروبوت لإكمال التحدي."],
  };
  const titleId = `${id}-title`;
  const descriptionId = `${id}-description`;
  return <svg className="comic-scene" viewBox="0 0 320 230" role="img" aria-labelledby={`${titleId} ${descriptionId}`}>
    <title id={titleId}>{sceneNames[safeMission]} · {frameNames[safeFrame]}</title>
    <desc id={descriptionId}>{frameDescriptions[safeMission][safeFrame]}</desc>
    <defs>
      <linearGradient id={`${id}-sky`} x2="0" y2="1"><stop stopColor={colors[0]} /><stop offset="1" stopColor={colors[1]} /></linearGradient>
      <pattern id={`${id}-dots`} width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.1" fill={colors[2]} opacity=".22" /></pattern>
      <clipPath id={`${id}-clip`}><rect width="320" height="230" /></clipPath>
    </defs>
    <g clipPath={`url(#${id}-clip)`}>
      <rect width="320" height="230" fill={`url(#${id}-sky)`} />
      <circle cx="252" cy="39" r="32" fill={colors[2]} opacity=".55" />
      <path d="M0 117l43-39 39 29 51-53 49 55 43-35 95 43v113H0z" fill={colors[0]} opacity=".85" />
      <path d="M0 155l51-34 47 28 50-27 57 27 53-38 62 37v82H0z" fill={colors[1]} />
      <path d="M0 176q90-25 164 0t156-8v62H0z" fill={colors[0]} />
      <rect width="320" height="230" fill={`url(#${id}-dots)`} />
      {safeFrame === 0 && <g opacity=".65" stroke={colors[2]} fill="none" strokeWidth="1.5">
        <path d="M0 35l53 16M0 54l34 8m286-32-40 17m40 5-24 10" />
      </g>}
      {safeFrame === 2 && <g fill={colors[2]} opacity=".8">
        <path d="M145 97l31-19 30 19-30 20z" /><path d="M223 102l31-19 30 19-30 20z" />
        <path d="M177 122l-18 16m95-11 17 12" stroke={colors[2]} strokeWidth="2" fill="none" />
      </g>}
      {safeFrame === 3 && safeChoice !== null && <g transform={safeChoice === 0 ? "translate(190 48)" : "translate(205 53)"} fill={colors[2]} stroke="#26304b" strokeWidth="2">
        {safeChoice === 0 ? <><circle r="15" /><path d="M-8 0l6 7 12-15" fill="none" strokeWidth="3" /></>
          : <><path d="M0-18l5 12 13 2-10 9 3 14L0 12l-12 7 3-14-9-9 13-2z" /></>}
      </g>}
      {safeFrame === 4 && <g fill="none" stroke={colors[2]}>
        <ellipse cx="160" cy="112" rx="57" ry="90" strokeWidth="5" opacity=".65" />
        <ellipse cx="160" cy="112" rx="65" ry="96" strokeDasharray="4 7" strokeWidth="2" />
      </g>}
      {safeFrame === 1 && <g fill="#fff1ce" stroke="#26304b" strokeWidth="2" opacity=".9">
        <path d="M194 20q-15 0-15 14t15 14h24l12 12-3-15q12-4 12-14t-15-11z" />
        <circle cx="194" cy="34" r="2" /><circle cx="207" cy="34" r="2" /><circle cx="220" cy="34" r="2" />
      </g>}
      {safeMission === 0 && <>
        {[28, 76, 268, 302].map((x, i) => <g key={x} transform={`translate(${x} ${145 + (i % 2) * 17}) scale(${.7 + (i % 2) * .25})`}>
          <path d="M-8 0l-2 25q10 5 20 0L8 0z" fill="#f5d99e" /><path d="M-21 2q3-24 21-25 18 1 22 25-22 9-43 0z" fill="#e96549" stroke="#713b38" strokeWidth="2" />
          <circle cx="-7" cy="-10" r="4" fill="#ffe9bd" /><circle cx="11" cy="-5" r="3" fill="#ffe9bd" />
        </g>)}
        <g transform={close ? "translate(248 113) scale(1.25)" : "translate(224 139) scale(.8)"}>
          <path d="M-27 37q0-26 27-27t28 27v30h-55z" fill="#2875ae" stroke="#193854" strokeWidth="3" />
          <path d="M-15 15v20m30-20v20" stroke="#f1c45e" strokeWidth="5" />
          <ellipse cy="-6" rx="26" ry="25" fill="#f1bc87" stroke="#643d31" strokeWidth="2" />
          <ellipse cy="0" rx="17" ry="6" fill="#442b27" /><ellipse cy="-5" rx="9" ry="7" fill="#edaa77" />
          <path d="M-28-19q3-28 29-28 24 1 28 28z" fill="#d94738" stroke="#713b38" strokeWidth="2" />
          <path d="M-30-19q29-8 61 0l-2 5q-32-5-59 0z" fill="#b52f2a" />
          <circle cy="-34" r="9" fill="#fff0d0" /><text x="0" y="-30" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#c23b30">M</text>
          <circle cx="-10" cy="-12" r="3" fill="#26324a" /><circle cx="10" cy="-12" r="3" fill="#26324a" />
        </g>
      </>}
      {safeMission === 1 && <>
        {safeFrame === 0 && <g fill="#ff9d50" opacity=".8">
          <path d="M91 208q-29-29-9-56 0 18 13 22-5-30 14-51-3 33 12 45l-4 40z" />
          <path d="M177 208q34-24 18-55-3 19-16 24 7-33-6-50l-12 74z" />
        </g>}
        <path d="M197 160q-34-34-13-68 1 23 16 30-5-38 26-63-5 32 16 46 11-16 15-32 32 38 18 77l-27 26z" fill="#ff9546" />
        <g transform={close ? "translate(255 110) scale(1.1)" : "translate(235 142) scale(.85)"}>
          <path d="M-34-12l4-25 20 12q10-5 20 0l21-12 4 25q5 27-35 48-39-21-34-48z" fill="#f6aa50" stroke="#71382d" strokeWidth="3" />
          <path d="M-27-13l15 6-15 2m54-8L12-7l15 2M-5-23l5 15 5-15M-8 12l8 8 8-8z" fill="#71382d" />
          <path d="M-24-3q8-6 16 0m16 0q8-6 16 0" fill="none" stroke="#fff0b8" strokeWidth="4" />
        </g>
        <path d="M15 199q45-18 85-9m155 12 53-13" fill="none" stroke="#f8b26d" strokeWidth="2" />
      </>}
      {safeMission === 2 && <>
        <path d="M0 162h74l40 27h86l40-27h80v68H0z" fill="#303658" />
        <path d="M12 165h58l35 25m109 0 31-25h64" stroke="#a9a4e7" strokeWidth="4" fill="none" />
        <g transform={close ? "translate(255 120) scale(1.3)" : "translate(233 163)"}>
          <path d="M-19 13q0-20 19-20t19 20v17h-38z" fill="#8ab9d5" stroke="#354971" strokeWidth="2" />
          <rect x="-21" y="-24" width="42" height="28" rx="11" fill="#1b3155" stroke="#8beaff" strokeWidth="3" />
          <circle cx="-8" cy="-10" r="4" fill="#8beaff" /><circle cx="8" cy="-10" r="4" fill="#8beaff" />
          <path d="M-17 13l-15-10m49 10L32 3" stroke="#a4d8ed" strokeWidth="5" strokeLinecap="round" />
        </g>
      </>}
      <image href="/assets/adham-home-portrait.png" x={hero.x} y={hero.y} width={hero.w} height={hero.h} preserveAspectRatio="xMidYMin meet" />
      <path d="M0 218l320-13v25H0z" fill="#11182c" opacity=".22" />
    </g>
  </svg>;
}
