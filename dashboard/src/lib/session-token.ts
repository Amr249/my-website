import { jwtVerify } from "jose";

// Edge-safe token verification used by middleware.
export async function verifySessionToken(token: string, secret: string) {
  try {
    const key = new TextEncoder().encode(secret);
    await jwtVerify(token, key);
    return true;
  } catch {
    return false;
  }
}
