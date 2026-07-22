// Tracks whether the boot preloader has already played this app lifetime,
// so the hero only waits for it on first load (not when routing back home).
export const boot = { done: false }
