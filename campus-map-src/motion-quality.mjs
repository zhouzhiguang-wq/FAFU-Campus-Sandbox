// Backing-store budgets are in physical pixels. Keep camera and pointer coordinates in CSS pixels.
export function createMotionQuality() {
  const desktopPixels = [1440000, 921600, 576000];
  const mobilePixels = [960000, 640000, 400000];
  let level = 0, previous = 0, frames = 0, average = 0, changed = -Infinity;
  let wasMoving = false;
  const state = {pressure: 0, ratio: 1};
  return function sample(time, moving, desktop, width, height, maximum) {
    const dt = time - previous;
    // Ignore background gaps, the wake-up frame and the final idle redraw.
    if (!moving || !wasMoving || dt <= 0 || dt > 500) {
      frames = 0;
    } else {
      average += (Math.min(dt, 120) - average) * (frames ? 0.22 : 1);
      frames++;
      if (time - changed > 550) {
        let next = level;
        if (frames >= 5 && average > 32) next = Math.min(2, level + 1);
        if (frames >= 36 && average < 19) next = Math.max(0, level - 1);
        if (next !== level) {
          level = next;
          changed = time;
          frames = 0;
        }
      }
    }
    previous = time;
    wasMoving = moving;
    const pixels = moving ? (desktop ? desktopPixels : mobilePixels)[level]
                          : (desktop ? 3200000 : 1800000);
    const cap = moving ? (level === 2 ? 0.8 : 1) : maximum;
    state.ratio = Math.min(maximum, cap, Math.sqrt(pixels / Math.max(1, width * height)));
    state.pressure = moving ? level : 0;
    return state;
  };
}
