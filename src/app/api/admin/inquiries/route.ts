import { NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/auth";
import { getSupabaseAdmin } from "@/lib/supabase";

export async function GET() {
  // Check auth
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized access." }, { status: 401 });
  }

  const supabaseAdmin = getSupabaseAdmin();
  const hasCredentials = 
    process.env.NEXT_PUBLIC_SUPABASE_URL && 
    !process.env.NEXT_PUBLIC_SUPABASE_URL.includes("placeholder-project-id");

  if (!hasCredentials) {
    return NextResponse.json({ error: "Supabase connection is not configured." }, { status: 500 });
  }

  try {
    const { data, error } = await supabaseAdmin
      .from("inquiries")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Supabase inquiries fetch error:", error.message);
      return NextResponse.json({ error: `Database fetch failed: ${error.message}` }, { status: 500 });
    }

    if (!data) {
      return NextResponse.json({ success: true, inquiries: [] });
    }

    // Map to uniform structure
    const mappedData = data.map((item: any) => ({
      id: item.id,
      name: item.name,
      organization: item.organization,
      email: item.email,
      phone: item.phone,
      industry: item.industry,
      message: item.message,
      submittedAt: item.created_at,
      status: item.status,
      savedToDb: true,
    }));
    return NextResponse.json({ success: true, inquiries: mappedData });
  } catch (err) {
    console.error("Supabase inquiries query error:", err);
    return NextResponse.json({ error: "Internal server error during query." }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  // Check auth
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized access." }, { status: 401 });
  }

  try {
    const { id, status } = await req.json();

    if (!id || !status) {
      return NextResponse.json({ error: "Inquiry ID and new status are required." }, { status: 400 });
    }

    // Validate status value
    const allowedStatuses = ["New", "Contacted", "Closed"];
    if (!allowedStatuses.includes(status)) {
      return NextResponse.json({ error: "Invalid status value." }, { status: 400 });
    }

    const supabaseAdmin = getSupabaseAdmin();
    const hasCredentials = 
      process.env.NEXT_PUBLIC_SUPABASE_URL && 
      !process.env.NEXT_PUBLIC_SUPABASE_URL.includes("placeholder-project-id");

    if (!hasCredentials) {
      return NextResponse.json({ error: "Supabase connection is not configured." }, { status: 500 });
    }

    const { error } = await supabaseAdmin
      .from("inquiries")
      .update({ status })
      .eq("id", id);

    if (error) {
      console.error("Supabase update error:", error.message);
      return NextResponse.json({ error: `Database update failed: ${error.message}` }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      message: "Status updated successfully.",
      updatedInDb: true,
    });
  } catch (error) {
    console.error("Inquiry status update error:", error);
    return NextResponse.json({ error: "Internal server error." }, { status: 500 });
  }
}
