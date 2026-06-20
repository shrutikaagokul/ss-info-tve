import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { signSession, getSessionDurationSec, isAuthenticated } from "@/lib/auth";

export async function GET() {
  try {
    const isAuth = await isAuthenticated();
    if (!isAuth) {
      return NextResponse.json(
        { authenticated: false, error: "Session expired or invalid." },
        { status: 401 }
      );
    }
    return NextResponse.json({ authenticated: true });
  } catch (error) {
    console.error("Admin session verification error:", error);
    return NextResponse.json(
      { error: "Internal server error." },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const { password } = await req.json();
    const adminPassword = process.env.ADMIN_PASSWORD || "admin123";

    if (password !== adminPassword) {
      return NextResponse.json(
        { error: "Incorrect password. Access denied." },
        { status: 401 }
      );
    }

    const durationSec = getSessionDurationSec();
    const payload = {
      role: "admin",
      exp: Date.now() + durationSec * 1000,
    };

    const token = signSession(payload);
    
    // Set secure cookie
    const cookieStore = await cookies();
    cookieStore.set("admin_session", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: durationSec,
      path: "/",
    });

    return NextResponse.json({ success: true, message: "Logged in successfully." });
  } catch (error) {
    console.error("Admin login error:", error);
    return NextResponse.json(
      { error: "Internal server error." },
      { status: 500 }
    );
  }
}

export async function DELETE() {
  try {
    const cookieStore = await cookies();
    cookieStore.set("admin_session", "", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 0, // Immediately delete
      path: "/",
    });

    return NextResponse.json({ success: true, message: "Logged out successfully." });
  } catch (error) {
    console.error("Admin logout error:", error);
    return NextResponse.json(
      { error: "Internal server error." },
      { status: 500 }
    );
  }
}
