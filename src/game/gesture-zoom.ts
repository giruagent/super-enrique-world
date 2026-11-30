const webkitGestureEvents = ["gesturestart", "gesturechange"] as const;

/** Prevent WebKit's native multi-touch zoom inside the supplied game surface. */
export function preventWebKitPinchZoom(target: EventTarget): void {
  const preventGestureZoom = (event: Event) => {
    if (event.cancelable) event.preventDefault();
  };

  for (const eventName of webkitGestureEvents) {
    target.addEventListener(eventName, preventGestureZoom, {
      capture: true,
      passive: false,
    });
  }
}
