import { createHmac } from "crypto";
import { cookies } from "next/headers";

const JWT_SECRET = process.env.JWT_SECRET || "default-jwt-secret-key-for-local-testing";

export function signSession(payload: object): string {
  const header = Buffer.from(JSON.stringify({ alg: "HS256", typ: "JWT" })).toString("base64url");
  const stringifiedPayload = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const signature = createHmac("sha256", JWT_SECRET)
    .update(`${header}.${stringifiedPayload}`)
    .digest("base64url");
  return `${header}.${stringifiedPayload}.${signature}`;
}

export function verifySession(token: string): any {
  try {
    const [header, payload, signature] = token.split(".");
    if (!header || !payload || !signature) return null;
    
    const expectedSignature = createHmac("sha256", JWT_SECRET)
      .update(`${header}.${payload}`)
      .digest("base64url");
    
    if (signature !== expectedSignature) {
      return null;
    }
    
    const decodedPayload = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    if (decodedPayload.exp < Date.now()) {
      return null; // Expired
    }
    
    return decodedPayload;
  } catch {
    return null;
  }
}

/**
 * Checks if the current request is authenticated as admin.
 * Returns true if authenticated, false otherwise.
 */
export async function isAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get("admin_session")?.value;
  if (!token) return false;
  
  const payload = verifySession(token);
  return payload !== null && payload.role === "admin";
}
