import { useId } from "react";

export default function PortalArtwork({ scene }: { scene: 0 | 1 | 2 }) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const colors = ["#56f6b2", "#ff9a54", "#ca83ff"];
  const color = colors[scene];
  const ref = (name: string) => `url(#${id}-${name})`;
  return <svg className="portal-art" viewBox="0 0 220 270" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id={`${id}-sky`} x2="0" y2="1">
        <stop stopColor={["#123e48", "#3a1634", "#281646"][scene]} />
        <stop offset="1" stopColor={["#7eaa77", "#ba603b", "#684e95"][scene]} />
      </linearGradient>
      <linearGradient id={`${id}-metal`} x2="0.8" y2="1">
        <stop stopColor="#66839e" /><stop offset=".4" stopColor="#182940" /><stop offset=".7" stopColor="#344a69" /><stop offset="1" stopColor="#111b30" />
      </linearGradient>
      <clipPath id={`${id}-clip`}><ellipse cx="110" cy="120" rx="72" ry="94" /></clipPath>
      <filter id={`${id}-glow`} x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="4" /></filter>
    </defs>
    <ellipse cx="110" cy="242" rx="86" ry="15" fill="#070d1b" opacity=".8" />
    <path d="M24 225l14-13h144l15 13-7 17q-80 19-159 0z" fill={ref("metal")} stroke="#6785a5" />
    <ellipse cx="110" cy="224" rx="87" ry="17" fill="#1b3048" stroke={color} strokeWidth="2" />
    <ellipse cx="110" cy="223" rx="69" ry="10" fill={color} opacity=".3" />
    <path d="M39 238l27 5m88 0 27-5" stroke={color} strokeWidth="3" strokeLinecap="round" />
    <ellipse cx="110" cy="120" rx="81" ry="103" fill="#111e34" stroke="#657b98" strokeWidth="7" />
    <g clipPath={ref("clip")}>
      <path d="M30 20h160v203H30z" fill={ref("sky")} />
      {scene === 0 && <>
        <circle cx="139" cy="64" r="21" fill="#f3dd9c" opacity=".75" />
        <path d="M27 139l32-49 25 28 32-44 37 48 38-28v128H27z" fill="#386e64" />
        <path d="M24 158l39-39 35 27 30-31 56 36v70H24z" fill="#24534b" />
        <path d="M103 123l20 1 9 13-10 5 21 11-14 7 36 19-19 13 34 29H74l20-27 25-15-17-13 14-14-18-13z" fill="#7bcdd0" opacity=".8" />
        <path d="M57 146h36v-25h-6v-8H65v8h-8z" fill="#b6a47c" stroke="#665c4d" />
        <path d="M68 145v-15q7-10 14 0v15" fill="#3c514b" />
        <g transform="translate(130 153)">
          <path d="M-9 0v23q10 6 20 0V0z" fill="#2a976e" stroke="#174f41" strokeWidth="2" />
          <rect x="-13" y="-5" width="28" height="8" rx="3" fill="#68d698" stroke="#174f41" />
        </g>
        {[[54,177,.8],[84,186,.65],[155,187,.6]].map(([x,y,s],i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
          <path d="M-6 0l-2 18q8 5 16 0L6 0z" fill="#ffe0ac" />
          <path d="M-17 1q3-20 17-21Q14-19 18 1q-18 7-35 0z" fill="#e85c46" stroke="#78382f" />
          <circle cx="-5" cy="-9" r="3" fill="#ffe6bd" /><circle cx="8" cy="-5" r="2.5" fill="#ffe6bd" />
        </g>)}
        <path d="M32 23q49 4 69 34-31-18-61-7M177 26q-35 6-51 31 34-15 56-5" fill="#173e3d" />
        {[43, 55, 70, 151, 169, 180].map((x, i) => <path key={x} d={`M${x} 218q-12-32 0-58 5 25 12 35-2-25 10-44 1 33-8 67z`} fill={i % 2 ? "#285e48" : "#123f39"} />)}
      </>}
      {scene === 1 && <>
        {Array.from({ length: 20 }, (_, i) => <circle key={i} cx={43 + (i * 37) % 139} cy={29 + (i * 19) % 170} r={i % 3 === 0 ? 1.5 : .8} fill="#ffd58a" />)}
        <path d="M28 202l28-41 20 17 20-33 28 26 30-34 37 63v25H28z" fill="#592b42" />
        <path d="M55 132Q39 98 72 75q-8 23 9 31-5-38 30-61-7 26 13 42 10-14 12-27 36 34 23 72l-25 30H80z" fill="#f07a36" />
        <path d="M63 106l4-28 25 15q18-8 36 0l24-15 5 30q7 36-47 65-52-25-47-67z" fill="#f5a74d" stroke="#7b382d" strokeWidth="3" />
        <path d="M70 99l3-14 14 11m46 0 15-11 3 15M105 96l5 20 6-20M74 112l20 7-17 1m70-8-20 7 17 1M76 128l17 5-13 4m65-9-17 5 13 4" fill="#713828" />
        <path d="M80 121q9-8 18 0-8 10-18 0m42 0q9-8 18 0-8 10-18 0" fill="#fff0bb" stroke="#69382b" />
        <path d="M101 137q9-6 18 0l-9 8zM91 145q19 22 38 0-20 9-38 0" fill="#713828" />
        <path d="M32 198q77-17 157 0v26H32z" fill="#522d40" /><path d="M39 199q71-13 143 0" fill="none" stroke="#ffb267" />
      </>}
      {scene === 2 && <>
        <path d="M25 155l31-40 20 18 24-42 30 33 19-34 43 61v72H25z" fill="#332457" />
        <path d="M35 195l28-39 28 13 22-26 34 26 45-17v73H30z" fill="#492e69" />
        {[ [62,162,1], [104,140,1.25], [149,163,.9], [174,183,.7], [43,185,.6] ].map(([x,y,s],i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
          <path d="M0 20l-12-22 4-22 11-12 12 15 2 21z" fill="#9b72e8" stroke="#d3aaff" />
          <path d="M3-36l3 30-6 26-12-22 4-22z" fill="#65c9f4" opacity=".8" /><path d="M6-6l9-15 2 21L0 20z" fill="#6944bb" />
        </g>)}
        <path d="M30 204q80-27 160 0l-7 21H37z" fill="#282045" /><path d="M39 207q70-20 143 0" fill="none" stroke="#b787ff" />
        <g transform="translate(111 174)">
          <path d="M-17 13q-1-17 17-17t17 17v11h-34z" fill="#82b7d2" stroke="#294668" />
          <rect x="-16" y="-19" width="32" height="22" rx="10" fill="#182c4b" stroke="#81dcff" strokeWidth="2" />
          <circle cx="-6" cy="-8" r="3" fill="#76f4ff" /><circle cx="6" cy="-8" r="3" fill="#76f4ff" />
          <path d="M-13 11l-13-8m39 8L26 3" stroke="#a7d9ed" strokeWidth="4" strokeLinecap="round" />
        </g>
      </>}
    </g>
    <ellipse cx="110" cy="120" rx="75" ry="97" fill="none" stroke={color} strokeWidth="9" opacity=".7" filter={ref("glow")} />
    <ellipse cx="110" cy="120" rx="75" ry="97" fill="none" stroke={color} strokeWidth="3" />
    <ellipse cx="110" cy="120" rx="82" ry="104" fill="none" stroke={color} strokeWidth="1" strokeDasharray="5 8" opacity=".7" />
    {[0, 1, 2, 3, 4, 5].map(i => <circle key={i} cx={110 + 82 * Math.cos(i * Math.PI / 3)} cy={120 + 104 * Math.sin(i * Math.PI / 3)} r="2.5" fill={color} />)}
  </svg>;
}
