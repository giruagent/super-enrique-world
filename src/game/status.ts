export function relayHudLabel(activeCount: number, totalCount: number): string {
  return `Relay ${activeCount}/${totalCount}`;
}

export function stampHudLabel(
  collectedCount: number,
  stampCount: number,
): string {
  return `Stamps ${collectedCount}/${stampCount}`;
}

export function setTextIfChanged(
  target: Pick<HTMLElement, "textContent">,
  text: string,
): boolean {
  if (target.textContent === text) return false;
  target.textContent = text;
  return true;
}

export function checkpointAnnouncement(
  checkpointNumber: number,
  checkpointCount: number,
): string {
  return `Relay ${checkpointNumber} of ${checkpointCount} activated. Falls return you here.`;
}

export function stageClearAnnouncement(
  collectedCount: number,
  stampCount: number,
  bankedCount: number | null,
  levelTitle = "Dye Steps",
): string {
  const collected = `You collected ${collectedCount} of ${stampCount} copper stamps.`;
  if (bankedCount === null) {
    return `${levelTitle} complete. ${collected} Progress could not be saved because storage is unavailable.`;
  }
  return `${levelTitle} complete. ${collected} ${bankedCount} of ${stampCount} copper stamps are banked.`;
}

export function routeClearSummary(
  levelTitle: string,
  nextTitle: string | null,
  bankedCount: number,
  stampCount: number,
  saved: boolean,
  morePlanned = false,
): string {
  if (!saved)
    return `${levelTitle} restored. Progress storage is unavailable; route unlock could not be confirmed.`;
  const continuation = nextTitle
    ? `${nextTitle} is now unlocked.`
    : morePlanned
      ? "More routes are in development."
      : "Campaign complete.";
  return `${levelTitle} restored. ${bankedCount} of ${stampCount} copper stamps banked. ${continuation}`;
}
