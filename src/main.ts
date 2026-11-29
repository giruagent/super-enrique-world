import { version } from "../package.json";
import "./style.css";

const versionLabel = document.getElementById("version");
const previewParent = document.getElementById("preview-canvas");
const previewStatus = document.getElementById("preview-status");

if (versionLabel) {
  versionLabel.textContent = `Version ${version}`;
  versionLabel.hidden = false;
}

if (previewParent && previewStatus) {
  const updateStatus = (message: string) => {
    previewStatus.textContent = message;
    previewStatus.hidden = message === "";
  };

  updateStatus("Loading Enrique…");
  void import("./game/create-game.ts")
    .then(({ createGame }) => createGame(previewParent, updateStatus))
    .catch(() => updateStatus("Enrique preview is unavailable."));
}
