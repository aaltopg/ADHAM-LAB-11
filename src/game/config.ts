import Phaser from "phaser";
import { AdhamScene } from "./scenes/AdhamScene";

export function createGameConfig(parent: HTMLElement): Phaser.Types.Core.GameConfig {
  return {
    type: Phaser.AUTO,
    parent,
    width: 960,
    height: 540,
    backgroundColor: "#0c1025",
    scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
    physics: { default: "arcade", arcade: { gravity: { x: 0, y: 900 }, debug: false } },
    render: { antialias: true, pixelArt: false, roundPixels: true },
    scene: [AdhamScene],
  };
}
