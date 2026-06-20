import { createHmac } from "crypto";
import { cookies } from "next/headers";

const getSecret = (): string => {
  const secret = process.env.ADMIN_SECRET || process.env.JWT_SECRET;
  if (!secret) {
    if (process.env.NODE_ENV === "production") {
      throw new Error("ADMIN_SECRET or JWT_SECRET must be configured in production.");
    }
    return "default-jwt-secret-key-for-local-testing";
  }
  return secret;
};

export function getSessionDurationSec(): number {
  const duration = process.env.ADMIN_SESSION_DURATION;
  if (duration) {
    const parsed = parseInt(duration, 10);
    if (!isNaN(parsed) && parsed > 0) {
      return parsed;
    }
  }
  return 1800; // 30 minutes default
}

export function signSession(payload: object): string {
  const header = Buffer.from(JSON.stringify({ alg: "HS256", typ: "JWT" })).toString("base64url");
  const stringifiedPayload = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const signature = createHmac("sha256", getSecret())
    .update(`${header}.${stringifiedPayload}`)
    .digest("base64url");
  return `${header}.${stringifiedPayload}.${signature}`;
}

export function verifySession(token: string): any {
  try {
    const [header, payload, signature] = token.split(".");
    if (!header || !payload || !signature) return null;
    
    const expectedSignature = createHmac("sha256", getSecret())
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
 * If authentication fails or has expired, deletes the cookie.
 * If authentication succeeds, slides the session expiry window.
 */
export async function isAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get("admin_session")?.value;
  if (!token) return false;
  
  const payload = verifySession(token);
  
  if (payload === null || payload.role !== "admin") {
    // Expired or invalid token - delete the cookie immediately
    try {
      cookieStore.set("admin_session", "", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 0,
        path: "/",
      });
    } catch (e) {
      console.error("Failed to clear expired admin session cookie:", e);
    }
    return false;
  }
  
  // Valid token - refresh/slide the cookie expiration
  try {
    const durationSec = getSessionDurationSec();
    const newPayload = {
      role: "admin",
      exp: Date.now() + durationSec * 1000,
    };
    const newToken = signSession(newPayload);
    cookieStore.set("admin_session", newToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: durationSec,
      path: "/",
    });
  } catch (e) {
    console.error("Failed to slide admin session cookie:", e);
  }
  
  return true;
}
