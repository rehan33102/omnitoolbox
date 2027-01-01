/**
 * Popup queue — one popup at a time, never a pile-up.
 *
 * Every floating prompt (install banner, REHAN TECH promo, location card)
 * marks its card with `data-otb-popup` and, before showing, waits for its
 * slot here. A slot is free when no other popup card and no brand intro
 * is on screen. Callers also pass their own earliest delay, so prompts
 * arrive staggered through the visit instead of all at once on entry:
 *
 *   0s      brand intro (once per session)
 *   ~5s     WhatsApp float fades in (not a popup, never blocks)
 *   ~14s    install-app card
 *   ~28s    REHAN TECH promo (once per session)
 *   ~45s    location card (dismissal remembered 14 days)
 *
 * Announcement bar stays a slim top strip, one at a time.
 */

const POLL_MS = 1500;
const MAX_WAIT_MS = 90_000;

function popupBusy(): boolean {
  if (typeof document === "undefined") return false;
  return !!document.querySelector("[data-otb-popup], [data-otb-intro]");
}

/**
 * Resolve after `minDelayMs` AND once no other popup/intro is visible.
 * Gives up after MAX_WAIT_MS so a stuck card can never starve the queue.
 * Returns a cancel function via the optional signal object.
 */
export function waitForPopupSlot(
  minDelayMs: number,
  signal?: { cancelled: boolean }
): Promise<void> {
  return new Promise((resolve) => {
    const started = Date.now();
    const check = () => {
      if (signal?.cancelled) return resolve();
      const waited = Date.now() - started;
      if (waited >= minDelayMs && (!popupBusy() || waited > MAX_WAIT_MS)) {
        return resolve();
      }
      window.setTimeout(check, Math.min(POLL_MS, Math.max(200, minDelayMs - waited)));
    };
    check();
  });
}
