/**
 * Auth Service — POFChat
 *
 * POFChat does not own login or registration.
 * Authentication is handled externally by POFSIS main.
 * The user is redirected into POFChat after authentication
 * via an SSO-style URL that carries session context.
 *
 * This service is a placeholder for:
 * - reading the incoming session token
 * - validating the session with Amplify/AppSync
 * - exposing the current user identity to the app
 *
 * Replace stubs below when Amplify Auth integration begins.
 */

/**
 * Returns the current authenticated user session.
 * Placeholder — replace with Amplify.Auth.getCurrentUser() or equivalent.
 *
 * @returns {Promise<object|null>}
 */
export async function getCurrentUser() {
  return null;
}

/**
 * Returns true if a valid session exists.
 *
 * @returns {Promise<boolean>}
 */
export async function isAuthenticated() {
  const user = await getCurrentUser();
  return user !== null;
}

/**
 * Reads the app mode from the SSO redirect context.
 * Expected to come from the URL query params injected by POFSIS.
 *
 * @returns {'personal' | 'business'}
 */
export function getRedirectMode() {
  const params = new URLSearchParams(window.location.search);
  const mode = params.get('mode');
  return mode === 'business' ? 'business' : 'personal';
}
