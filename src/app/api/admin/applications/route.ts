import { NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/auth";
import { getSupabaseAdmin } from "@/lib/supabase";
import { readdir, readFile, writeFile } from "fs/promises";
import path from "path";

// Fetch local applications as fallback
async function getLocalApplications() {
  const appsDir = path.join(process.cwd(), "applications");
  try {
    const files = await readdir(appsDir);
    const apps = [];
    for (const file of files) {
      if (file.endsWith(".json")) {
        const content = await readFile(path.join(appsDir, file), "utf8");
        apps.push(JSON.parse(content));
      }
    }
    // Sort descending by submittedAt
    return apps.sort(
      (a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime()
    );
  } catch {
    return [];
  }
}

// Update local application status as fallback
async function updateLocalApplication(id: string, status: string) {
  const filePath = path.join(process.cwd(), "applications", `${id}.json`);
  try {
    const content = await readFile(filePath, "utf8");
    const data = JSON.parse(content);
    data.status = status;
    await writeFile(filePath, JSON.stringify(data, null, 2));
    return true;
  } catch {
    return false;
  }
}

export async function GET() {
  // Check auth
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized access." }, { status: 401 });
  }

  const supabaseAdmin = getSupabaseAdmin();
  const hasCredentials = 
    process.env.NEXT_PUBLIC_SUPABASE_URL && 
    !process.env.NEXT_PUBLIC_SUPABASE_URL.includes("placeholder-project-id");

  if (hasCredentials) {
    try {
      const { data, error } = await supabaseAdmin
        .from("job_applications")
        .select("*")
        .order("created_at", { ascending: false });

      if (!error && data) {
        // Map applications and generate signed URLs for private resume files
        const mappedData = [];
        
        for (const item of data) {
          let signedResumeUrl = "";
          
          if (item.resume_path) {
            try {
              const { data: signedData, error: signedError } = await supabaseAdmin.storage
                .from("resumes")
                .createSignedUrl(item.resume_path, 600); // 10 minutes link validity for readability
              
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
      }
      console.error("Supabase applications fetch error:", error?.message);
    } catch (err) {
      console.error("Supabase applications query error:", err);
    }
  }

  // Fallback to local files
  const localData = await getLocalApplications();
  return NextResponse.json({ success: true, applications: localData, mock: true });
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

    let updatedInDb = false;

    if (hasCredentials) {
      try {
        const { error } = await supabaseAdmin
          .from("job_applications")
          .update({ status })
          .eq("id", id);

        if (!error) {
          updatedInDb = true;
        } else {
          console.error("Supabase update error:", error.message);
        }
      } catch (err) {
        console.error("Supabase update query error:", err);
      }
    }

    // Always attempt local file updates as fallback/mirror
    const updatedLocally = await updateLocalApplication(id, status);

    if (updatedInDb || updatedLocally) {
      return NextResponse.json({
        success: true,
        message: "Status updated successfully.",
        updatedInDb,
        updatedLocally,
      });
    }

    return NextResponse.json({ error: "Failed to update status." }, { status: 500 });
  } catch (error) {
    console.error("Application status update error:", error);
    return NextResponse.json({ error: "Internal server error." }, { status: 500 });
  }
}
