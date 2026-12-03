/**
 * Demo only. This value ships in the client bundle, so it is not a secret.
 * Real authentication has to be verified by a server.
 */
export const DEMO_PASSWORD = "taskflow123";

export function isValidPassword(password: string) {
  return password === DEMO_PASSWORD;
}
