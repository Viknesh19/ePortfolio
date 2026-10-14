// The boot preloader plays once per browser session: the first full load shows it for BOOT_MS,
// later loads and in-app route changes skip it (sessionStorage remembers). The hero reads
// `boot.done` to decide how long to hold its entrance.
export const BOOT_MS = 1200

const seen = (() => {
  try {
    return sessionStorage.getItem('vk-boot') === '1'
  } catch {
    return false
  }
})()

export const boot = { done: seen }

export function markBooted() {
  boot.done = true
  try {
    sessionStorage.setItem('vk-boot', '1')
  } catch {
    /* private mode - ignore */
  }
}
