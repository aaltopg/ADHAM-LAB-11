import { useEffect, useRef, useState } from "react";
import Phaser from "phaser";
import { createGameConfig } from "../game/config";
import { updateBestShards } from "../game/rules";
import type { AdhamScene } from "../game/scenes/AdhamScene";
import { loadProgress, saveProgress } from "../storage/progress";

type Progress = { bestShards: number; completed: boolean };

export default function App() {
  const hostRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<AdhamScene | null>(null);
  const [shards, setShards] = useState(0);
  const [progress, setProgress] = useState<Progress>({ bestShards: 0, completed: false });
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;
    void loadProgress().then((stored) => { if (active) setProgress(stored); });
    if (!hostRef.current) return;
    const game = new Phaser.Game(createGameConfig(hostRef.current));
    game.events.once("adham-scene-ready", (scene: AdhamScene) => {
      sceneRef.current = scene;
      setReady(true);
      scene.events.on("score", (score: number) => {
        setShards(score);
        setProgress((previous) => {
          const next = { ...previous, bestShards: updateBestShards(previous.bestShards, score) };
          void saveProgress(next);
          return next;
        });
      });
      scene.events.on("complete", () => {
        setProgress((previous) => {
          const next = { ...previous, completed: true };
          void saveProgress(next);
          return next;
        });
      });
    });
    return () => {
      active = false;
      sceneRef.current = null;
      game.destroy(true);
      setReady(false);
    };
  }, []);

  const hold = (direction: "left" | "right" | "jump", pressed: boolean) => {
    sceneRef.current?.setTouchInput(direction, pressed);
  };

  return <main className="shell">
    <header className="topbar"><div><span className="eyebrow">A BIRTHDAY QUEST</span><h1>ADHAM <b>LAB 11</b></h1></div><div className="score"><span>ENERGY SHARDS</span><strong>{shards.toString().padStart(2, "0")} <i>◆</i></strong></div></header>
    <section className="game-frame" aria-label="Playable game area"><div className="game-host" ref={hostRef} /><div className="loading" hidden={ready}>INITIALIZING THE LAB…</div></section>
    <section className="hud"><div><span>PERSONAL BEST</span><strong>{progress.bestShards} / 10</strong></div><div><span>LEVEL STATUS</span><strong>{progress.completed ? "GATE OPENED" : "COLLECT 10 SHARDS"}</strong></div></section>
    <nav className="controls" aria-label="Touch game controls">
      <div className="direction-pad"><button aria-label="Move left" onPointerDown={() => hold("left", true)} onPointerUp={() => hold("left", false)} onPointerLeave={() => hold("left", false)} onPointerCancel={() => hold("left", false)}>◀</button><button aria-label="Move right" onPointerDown={() => hold("right", true)} onPointerUp={() => hold("right", false)} onPointerLeave={() => hold("right", false)} onPointerCancel={() => hold("right", false)}>▶</button></div>
      <button className="jump" aria-label="Jump" onPointerDown={() => hold("jump", true)} onPointerUp={() => hold("jump", false)} onPointerLeave={() => hold("jump", false)} onPointerCancel={() => hold("jump", false)}>JUMP</button>
    </nav>
    <footer><span>ENGINEERED WITH LOVE BY DAD. ❤️</span><small>BEST RUN: {progress.bestShards}/10</small></footer>
  </main>;
}
