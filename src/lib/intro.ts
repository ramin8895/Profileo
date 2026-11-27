let introDone = false;
const listeners = new Set<() => void>();

/** Marks the opening curtain as finished so entrance timelines may play. */
export function endIntro() {
  if (introDone) return;
  introDone = true;
  for (const listener of listeners) listener();
  listeners.clear();
}

export function isIntroDone() {
  return introDone;
}

/** Runs immediately when the intro is already over, otherwise on its end. */
export function whenIntroDone(callback: () => void) {
  if (introDone) {
    callback();
    return () => undefined;
  }
  listeners.add(callback);
  return () => {
    listeners.delete(callback);
  };
}
