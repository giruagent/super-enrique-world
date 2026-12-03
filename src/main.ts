import { version } from "../package.json";
import "./style.css";
import { startGame } from "./game/app.ts";

document.querySelector("#game-version")!.textContent = `v${version}`;
const draftRequested =
  import.meta.env.DEV &&
  new URLSearchParams(window.location.search).get("draft") === "candy-market";
if (draftRequested) {
  void import("./game/levels/candy-market-draft.ts").then(
    ({ CANDY_MARKET_DRAFT }) => startGame(CANDY_MARKET_DRAFT),
  );
} else {
  startGame();
}

if ("serviceWorker" in navigator && import.meta.env.PROD) {
  window.addEventListener("load", () => {
    void navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`, {
      scope: import.meta.env.BASE_URL,
    });
  });
}
