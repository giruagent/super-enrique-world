type FullscreenRequestOptions = {
  navigationUI?: "auto" | "hide" | "show";
};

type FullscreenDocument = {
  fullscreenEnabled?: boolean;
  webkitFullscreenEnabled?: boolean;
  fullscreenElement?: Element | null;
  webkitFullscreenElement?: Element | null;
  exitFullscreen?: () => Promise<void> | void;
  webkitExitFullscreen?: () => Promise<void> | void;
};

type FullscreenTarget = {
  requestFullscreen?: (
    options?: FullscreenRequestOptions,
  ) => Promise<void> | void;
  webkitRequestFullscreen?: () => Promise<void> | void;
};

export function supportsElementFullscreen(
  documentCapability: FullscreenDocument,
  target: FullscreenTarget,
) {
  const standardAvailable =
    typeof target.requestFullscreen === "function" &&
    documentCapability.fullscreenEnabled !== false;
  const webkitAvailable =
    typeof target.webkitRequestFullscreen === "function" &&
    documentCapability.webkitFullscreenEnabled !== false;
  return standardAvailable || webkitAvailable;
}

export function getFullscreenElement(documentCapability: FullscreenDocument) {
  return (
    documentCapability.fullscreenElement ??
    documentCapability.webkitFullscreenElement ??
    null
  );
}

export function requestElementFullscreen(
  target: FullscreenTarget,
  documentCapability: FullscreenDocument = {},
) {
  const standardAvailable =
    typeof target.requestFullscreen === "function" &&
    documentCapability.fullscreenEnabled !== false;
  const webkitAvailable =
    typeof target.webkitRequestFullscreen === "function" &&
    documentCapability.webkitFullscreenEnabled !== false;

  if (standardAvailable && target.requestFullscreen) {
    return Promise.resolve(target.requestFullscreen({ navigationUI: "hide" }));
  }
  if (webkitAvailable && target.webkitRequestFullscreen) {
    return Promise.resolve(target.webkitRequestFullscreen());
  }
  return Promise.reject(new Error("Fullscreen is unavailable."));
}

export function exitElementFullscreen(documentCapability: FullscreenDocument) {
  const webkitActive = documentCapability.webkitFullscreenElement != null;
  const standardActive = documentCapability.fullscreenElement != null;
  const exit =
    webkitActive && !standardActive
      ? documentCapability.webkitExitFullscreen
      : (documentCapability.exitFullscreen ??
        documentCapability.webkitExitFullscreen);
  if (!exit)
    return Promise.reject(new Error("Fullscreen exit is unavailable."));
  return Promise.resolve(exit.call(documentCapability));
}
