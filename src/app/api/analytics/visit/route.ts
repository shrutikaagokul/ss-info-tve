import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase";
import { getClientIp } from "@/lib/rateLimit";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { page_path, visitor_id, referrer } = body;

    // Validate request
    if (!page_path || !visitor_id) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const ipAddress = getClientIp(req);
    const userAgent = req.headers.get("user-agent") || "";

    const supabaseAdmin = getSupabaseAdmin();
    
    // Check if Supabase connection is configured
    const hasCredentials =
      process.env.NEXT_PUBLIC_SUPABASE_URL &&
      !process.env.NEXT_PUBLIC_SUPABASE_URL.includes("placeholder-project-id");

    if (!hasCredentials) {
      console.warn("Supabase credentials not configured. Skipping analytics logging.");
      return NextResponse.json({
        success: true,
        savedToDb: false,
        message: "Supabase connection is not configured."
      });
    }

    // Insert visit event using admin client (bypasses RLS)
    const { error: dbInsertError } = await supabaseAdmin
      .from("website_visits")
      .insert([
        {
          visitor_id,
          page_path,
          referrer: referrer || null,
          user_agent: userAgent || null,
          ip_address: ipAddress || null,
        },
      ]);

    if (dbInsertError) {
      console.error("Supabase website_visits insert error:", dbInsertError.message);
      return NextResponse.json({ error: `Database insertion failed: ${dbInsertError.message}` }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      savedToDb: true,
      message: "Visit logged successfully."
    });
  } catch (error: any) {
    console.error("Analytics visit log API error:", error);
    return NextResponse.json(
      { error: "Internal Server Error during analytics log." },
      { status: 500 }
    );
  }
}
