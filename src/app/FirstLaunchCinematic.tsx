import { useState } from "react";

const FIRST_LAUNCH_KEY = "adham-lab-has-launched-v1";

function shouldShowFirstLaunch() {
  try { return localStorage.getItem(FIRST_LAUNCH_KEY) !== "true"; }
  catch { return false; }
}

export default function FirstLaunchCinematic() {
  const [visible, setVisible] = useState(shouldShowFirstLaunch);

  const begin = () => {
    try { localStorage.setItem(FIRST_LAUNCH_KEY, "true"); } catch { /* The scene can still be dismissed. */ }
    setVisible(false);
  };

  if (!visible) return null;

  return <div role="dialog" aria-modal="true" aria-labelledby="first-launch-title" dir="rtl" style={{
    position: "fixed", inset: 0, zIndex: 1000, overflowY: "auto",
    background: "radial-gradient(ellipse at center, #1b355d, #090B18 72%)",
    display: "grid", placeItems: "center", padding: "24px", textAlign: "center",
  }}>
    <div style={{ maxWidth: 580, width: "100%" }}>
      <span className="eyebrow" style={{ color: "#00D7E8", letterSpacing: 2 }}>ADHAM LAB 11 · مفاجأة عيد الميلاد الحادي عشر</span>
      <h1 id="first-launch-title" style={{ color: "#FFC66B", fontSize: "clamp(28px, 6vw, 42px)", margin: "18px 0" }}>أهلاً بك يا بطلنا أدهم في مختبرك الخاص!</h1>
      <img src="/assets/adham-home-portrait.png" alt="أدهم بطل المغامرة" width="180" height="180" style={{ width: 180, height: 180, objectFit: "contain", margin: "12px auto" }} />
      <p style={{ color: "#E3F4FF", fontSize: 18, lineHeight: 1.9 }}>صممنا لك عالمًا مليئًا بالأسرار والألغاز والسيارات. استكشف، ابنِ، وأطلق خيالك كما تحب!</p>
      <strong style={{ display: "block", color: "#BA29E2", fontSize: 20, margin: "24px 0" }}>صُنعت بكل حب وفخر — بابا وماما ❤️</strong>
      <button type="button" className="story-action" style={{ minWidth: 220, minHeight: 54, fontSize: 18 }} onClick={begin}>افتح بوابات المعمل واكتشف المفاجأة ▶</button>
    </div>
  </div>;
}