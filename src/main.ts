import { version } from "../package.json";
import "./style.css";
import { startGame } from "./game/app.ts";

document.querySelector<HTMLElement>("#version")!.textContent =
  `Version ${version}`;
startGame(version);

if ("serviceWorker" in navigator && import.meta.env.PROD) {
  window.addEventListener("load", () => {
    void navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`, {
      scope: import.meta.env.BASE_URL,
    });
  });
}
