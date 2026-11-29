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
): string {
  const collected = `You collected ${collectedCount} of ${stampCount} copper stamps.`;
  if (bankedCount === null) {
    return `Dye Steps complete. ${collected} Progress could not be saved because storage is unavailable.`;
  }
  return `Dye Steps complete. ${collected} ${bankedCount} of ${stampCount} copper stamps are banked.`;
}
