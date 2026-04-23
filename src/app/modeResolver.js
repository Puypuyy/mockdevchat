/**
 * Resolves which product mode the current session is operating in.
 *
 * Current strategy: read the `mode` query param injected by POFSIS during SSO redirect.
 * Falls back to 'personal' if no mode is present.
 *
 * Expected values: 'personal' | 'business'
 */

/** @typedef {'personal' | 'business'} AppMode */

/**
 * Reads the intended app mode from the current URL search params.
 * Called once on app load before routing begins.
 *
 * @returns {AppMode}
 */
export function resolveMode() {
  const params = new URLSearchParams(window.location.search);
  const mode = params.get('mode');
  if (mode === 'business') return 'business';
  return 'personal';
}

/**
 * Returns true if the current path belongs to the business surface.
 *
 * @param {string} pathname
 * @returns {boolean}
 */
export function isBusinessPath(pathname) {
  return pathname.startsWith('/business');
}

/**
 * Returns true if the current path belongs to the personal surface.
 *
 * @param {string} pathname
 * @returns {boolean}
 */
export function isPersonalPath(pathname) {
  return pathname.startsWith('/personal');
}
