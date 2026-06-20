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
      .from("job_applications")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Supabase applications fetch error:", error.message);
      return NextResponse.json({ error: `Database fetch failed: ${error.message}` }, { status: 500 });
    }

    if (!data) {
      return NextResponse.json({ success: true, applications: [] });
    }

    // Map applications and generate signed URLs for private resume files
    const mappedData = [];
    
    for (const item of data) {
      let signedResumeUrl = "";
      
      if (item.resume_path) {
        try {
          const { data: signedData, error: signedError } = await supabaseAdmin.storage
            .from("resumes")
            .createSignedUrl(item.resume_path, 600); // 10 minutes link validity
          
          if (!signedError && signedData) {
            signedResumeUrl = signedData.signedUrl;
          }
        } catch (storageErr) {
          console.error("Storage signed URL generation error:", storageErr);
        }
      }

      mappedData.push({
        id: item.id,
        fullName: item.full_name,
        email: item.email,
        phone: item.phone,
        position: item.position,
        resumeUrl: signedResumeUrl || `/uploads/resumes/${item.resume_path}`, // fallback
        submittedAt: item.created_at,
        status: item.status,
        savedToDb: true,
      });
    }

    return NextResponse.json({ success: true, applications: mappedData });
  } catch (err) {
    console.error("Supabase applications query error:", err);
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
      return NextResponse.json({ error: "Application ID and new status are required." }, { status: 400 });
    }

    // Validate status value
    const allowedStatuses = ["New", "Interview Scheduled", "Rejected", "Selected"];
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
      .from("job_applications")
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
    console.error("Application status update error:", error);
    return NextResponse.json({ error: "Internal server error." }, { status: 500 });
  }
}
