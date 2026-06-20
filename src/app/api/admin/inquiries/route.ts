import { NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/auth";
import { getSupabaseAdmin } from "@/lib/supabase";
import { readdir, readFile, writeFile } from "fs/promises";
import path from "path";

// Fetch local inquiries as a fallback
async function getLocalInquiries() {
  const inquiriesDir = path.join(process.cwd(), "inquiries");
  try {
    const files = await readdir(inquiriesDir);
    const inquiries = [];
    for (const file of files) {
      if (file.endsWith(".json")) {
        const content = await readFile(path.join(inquiriesDir, file), "utf8");
        inquiries.push(JSON.parse(content));
      }
    }
    // Sort descending by submittedAt
    return inquiries.sort(
      (a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime()
    );
  } catch {
    return [];
  }
}

// Update local inquiry status as a fallback
async function updateLocalInquiry(id: string, status: string) {
  const filePath = path.join(process.cwd(), "inquiries", `${id}.json`);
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
        .from("inquiries")
        .select("*")
        .order("created_at", { ascending: false });

      if (!error) {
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
      }
      console.error("Supabase inquiries fetch error:", error.message);
    } catch (err) {
      console.error("Supabase inquiries query error:", err);
    }
  }

  // Fallback to local files
  const localData = await getLocalInquiries();
  return NextResponse.json({ success: true, inquiries: localData, mock: true });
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

    let updatedInDb = false;

    if (hasCredentials) {
      try {
        const { error } = await supabaseAdmin
          .from("inquiries")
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

    // Always attempt local file updates as a fallback/mirror
    const updatedLocally = await updateLocalInquiry(id, status);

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
    console.error("Inquiry status update error:", error);
    return NextResponse.json({ error: "Internal server error." }, { status: 500 });
  }
}
