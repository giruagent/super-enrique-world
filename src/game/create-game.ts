import Phaser from "phaser";
import { PreviewScene } from "./scenes/preview-scene.ts";

export function createGame(
  parent: HTMLElement,
  updateStatus: (message: string) => void,
) {
  return new Phaser.Game({
    type: Phaser.CANVAS,
    transparent: true,
    scale: {
      parent,
      width: 320,
      height: 224,
      mode: Phaser.Scale.FIT,
      autoCenter: Phaser.Scale.CENTER_BOTH,
    },
    audio: { noAudio: true },
    scene: new PreviewScene(updateStatus),
  });
}
