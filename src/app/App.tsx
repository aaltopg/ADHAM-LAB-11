import { useEffect, useRef, useState } from "react";
import Phaser from "phaser";
import { createGameConfig } from "../game/config";
import { updateBestShards } from "../game/rules";
import type { AdhamScene } from "../game/scenes/AdhamScene";
import { loadProgress, saveProgress, type GameProgress } from "../storage/progress";

const EMPTY_PROGRESS: GameProgress = { bestShards: 0, completed: false };

export default function App() {
  const hostRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<AdhamScene | null>(null);
  const pendingSaveRef = useRef<GameProgress | null>(null);
  const [shards, setShards] = useState(0);
  const [progress, setProgress] = useState<GameProgress>(EMPTY_PROGRESS);
  const [ready, setReady] = useState(false);
  const [saveAvailable, setSaveAvailable] = useState(true);
  const [retryAvailable, setRetryAvailable] = useState(false);

  const persistProgress = (next: GameProgress) => {
    pendingSaveRef.current = next;
    void saveProgress(next).then(() => {
      if (pendingSaveRef.current === next) pendingSaveRef.current = null;
      const hasPendingSave = pendingSaveRef.current !== null;
      setSaveAvailable(!hasPendingSave);
      setRetryAvailable(hasPendingSave);
    }).catch(() => {
      setSaveAvailable(false);
      setRetryAvailable(true);
    });
  };

  const retrySave = () => {
    const pending = pendingSaveRef.current;
    if (!pending) return;
    void saveProgress(pending).then(() => {
      if (pendingSaveRef.current === pending) pendingSaveRef.current = null;
      const hasPendingSave = pendingSaveRef.current !== null;
      setSaveAvailable(!hasPendingSave);
      setRetryAvailable(hasPendingSave);
    }).catch(() => {
      setSaveAvailable(false);
      setRetryAvailable(true);
    });
  };

  useEffect(() => {
    let active = true;
    let game: Phaser.Game | undefined;

    const initialize = async () => {
      // Read the existing save before gameplay can emit any save events.
      // If the read fails, gameplay remains available but writes stay disabled.
      const loaded = await loadProgress();
      if (!active) return;

      const canSave = loaded.status === "ok";
      const initialProgress = canSave ? loaded.progress : EMPTY_PROGRESS;
      setProgress(initialProgress);
      setSaveAvailable(canSave);

      if (!hostRef.current) return;
      game = new Phaser.Game(createGameConfig(hostRef.current));

      game.events.once("adham-scene-ready", (scene: AdhamScene) => {
        if (!active) return;
        sceneRef.current = scene;
        setReady(true);

        scene.events.on("score", (score: number) => {
          if (!active) return;
          setShards(score);
          setProgress((previous) => {
            const next = {
              ...previous,
              bestShards: updateBestShards(previous.bestShards, score),
            };
            if (canSave) persistProgress(next);
            return next;
          });
        });

        scene.events.on("complete", () => {
          if (!active) return;
          setProgress((previous) => {
            const next = { ...previous, completed: true };
            if (canSave) persistProgress(next);
            return next;
          });
        });
      });
    };

    void initialize();

    return () => {
      active = false;
      sceneRef.current = null;
      game?.destroy(true);
    };
  }, []);

  const hold = (direction: "left" | "right" | "jump", pressed: boolean) => {
    sceneRef.current?.setTouchInput(direction, pressed);
  };

  return <main className="shell">
    <header className="topbar"><div><span className="eyebrow">A BIRTHDAY QUEST</span><h1>ADHAM <b>LAB 11</b></h1></div><div className="score"><span>ENERGY SHARDS</span><strong>{shards.toString().padStart(2, "0")} <i>◆</i></strong></div></header>
    <section className="game-frame" aria-label="Playable game area"><div className="game-host" ref={hostRef} /><div className="loading" hidden={ready}>INITIALIZING THE LAB…</div></section>
    <section className="hud"><div><span>PERSONAL BEST</span><strong>{progress.bestShards} / 10</strong></div><div><span>LEVEL STATUS</span><strong>{progress.completed ? "GATE OPENED" : "COLLECT 10 SHARDS"}</strong></div><div><span>SAVE STATUS</span><strong>{saveAvailable ? "LOCAL SAVE READY" : "SAVE PENDING"}</strong>{retryAvailable && <button className="retry-save" onClick={retrySave}>RETRY SAVE</button>}</div></section>
    <nav className="controls" aria-label="Touch game controls">
      <div className="direction-pad"><button aria-label="Move left" onPointerDown={() => hold("left", true)} onPointerUp={() => hold("left", false)} onPointerLeave={() => hold("left", false)} onPointerCancel={() => hold("left", false)}>◀</button><button aria-label="Move right" onPointerDown={() => hold("right", true)} onPointerUp={() => hold("right", false)} onPointerLeave={() => hold("right", false)} onPointerCancel={() => hold("right", false)}>▶</button></div>
      <button className="jump" aria-label="Jump" onPointerDown={() => hold("jump", true)} onPointerUp={() => hold("jump", false)} onPointerLeave={() => hold("jump", false)} onPointerCancel={() => hold("jump", false)}>JUMP</button>
    </nav>
    <footer><span>ENGINEERED WITH LOVE BY DAD. ❤️</span><small>BEST RUN: {progress.bestShards}/10</small></footer>
  </main>;
}
