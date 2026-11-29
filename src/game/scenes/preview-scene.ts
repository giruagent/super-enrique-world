import Phaser from "phaser";
import {
  ATLAS_FILE,
  getIdleFrame,
  SPRITE_MAP_FILE,
} from "../assets/enrique.ts";

const textureKey = "enrique";
const mapKey = "enrique-map";
const frameKey = "idle-preview";

export class PreviewScene extends Phaser.Scene {
  private readonly updateStatus: (message: string) => void;

  constructor(updateStatus: (message: string) => void) {
    super("preview");
    this.updateStatus = updateStatus;
  }

  preload() {
    const characterUrl = `${import.meta.env.BASE_URL}character/`;
    this.load.image(textureKey, characterUrl + ATLAS_FILE);
    this.load.text(mapKey, characterUrl + SPRITE_MAP_FILE);
  }

  create() {
    if (this.textures.exists(textureKey)) {
      const texture = this.textures.get(textureKey);
      const source = texture.source[0];
      const mapText: string | undefined = this.cache.text.get(mapKey);
      const rect = source && getIdleFrame(mapText, source);

      if (rect && texture.add(frameKey, 0, rect.x, rect.y, rect.w, rect.h)) {
        this.add
          .image(
            this.scale.width / 2,
            this.scale.height / 2,
            textureKey,
            frameKey,
          )
          .setDisplaySize(192, 192);
        this.updateStatus("");
        return;
      }
    }

    this.updateStatus("Enrique preview is unavailable.");
  }
}
