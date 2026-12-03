import { version } from "../package.json";
import "./style.css";
import { startGame } from "./game/app.ts";

document.querySelector("#game-version")!.textContent = `v${version}`;
startGame();

if ("serviceWorker" in navigator && import.meta.env.PROD) {
  window.addEventListener("load", () => {
    void navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`, {
      scope: import.meta.env.BASE_URL,
    });
  });
}
