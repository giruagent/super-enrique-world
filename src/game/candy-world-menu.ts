import "./candy-world-menu.css";

const routes = [
  "Candy Market",
  "Cookie Ovens",
  "Syrup Canals",
  "Spun Sugar Tower",
  "The Moldmaster",
] as const;

export function mountCandyWorldMenu({
  routeMap,
  worldTitle,
  mapTitle,
}: {
  routeMap: HTMLElement;
  worldTitle: HTMLElement;
  mapTitle: HTMLElement;
}) {
  worldTitle.textContent = "Candy World";
  mapTitle.textContent = "World 3 · Routes 11–15";
  const list = document.createElement("ol");
  list.className = "candy-world-routes";
  list.setAttribute("aria-label", "Candy World routes");
  list.start = 11;
  routes.forEach((name, index) => {
    const route = document.createElement("li");
    const marker = document.createElement("span");
    marker.className = "candy-world-marker";
    marker.setAttribute("aria-hidden", "true");
    marker.textContent = String(11 + index);

    const label = document.createElement("strong");
    label.textContent = name;
    if (index === 0) route.setAttribute("aria-current", "true");

    const status = document.createElement("span");
    status.className = "candy-world-state";
    status.textContent =
      index === 0
        ? "Playable"
        : index === 4
          ? "Boss · Unavailable"
          : "Unavailable";
    route.append(marker, label, status);
    list.append(route);
  });
  routeMap.replaceChildren(list);
  routeMap.classList.add("candy-world-map");
  routeMap.hidden = false;
}
