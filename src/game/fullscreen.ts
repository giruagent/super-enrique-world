export function supportsElementFullscreen(
  documentCapability: { fullscreenEnabled?: boolean },
  target: { requestFullscreen?: () => Promise<void> },
) {
  return (
    documentCapability.fullscreenEnabled === true &&
    typeof target.requestFullscreen === "function"
  );
}
