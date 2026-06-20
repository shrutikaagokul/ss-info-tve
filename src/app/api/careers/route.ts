import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase";
import { sendEmail, getApplicationEmailHtml } from "@/lib/email";
import { writeFile, mkdir } from "fs/promises";
import path from "path";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const fullName = formData.get("fullName") as string;
    const email = formData.get("email") as string;
    const phone = formData.get("phone") as string;
    const position = formData.get("position") as string;
    const file = formData.get("resume") as File | null;

    // Validate fields
    if (!fullName || !email || !phone || !position || !file) {
      return NextResponse.json(
        { error: "All fields and a resume PDF are required." },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    // Validate file is a PDF
    if (file.type !== "application/pdf" && !file.name.endsWith(".pdf")) {
      return NextResponse.json(
        { error: "Resume must be a PDF file." },
        { status: 400 }
      );
    }

    // Limit file size to 5MB
    const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { error: "Resume file size must not exceed 5MB." },
        { status: 400 }
      );
    }

    // Convert file to buffer for upload
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    let savedToDb = false;
    let resumeUrlOrPath = "";
    let dbError = "";

    const supabaseAdmin = getSupabaseAdmin();
    const hasCredentials = 
      process.env.NEXT_PUBLIC_SUPABASE_URL && 
      !process.env.NEXT_PUBLIC_SUPABASE_URL.includes("placeholder-project-id");

    const sanitizedFileName = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9.-]/g, "_")}`;

    if (hasCredentials) {
      try {
        // Upload file to Supabase storage 'resumes' bucket
        // (Service Role client bypasses policies and can write directly)
        const { data: storageData, error: storageError } = await supabaseAdmin.storage
          .from("resumes")
          .upload(sanitizedFileName, buffer, {
            contentType: "application/pdf",
            upsert: true,
          });

        if (storageError) {
          dbError = `Storage upload failed: ${storageError.message}`;
        } else {
          // Store the path inside the bucket
          resumeUrlOrPath = storageData.path;

          // Insert application record into database
          const { error: dbInsertError } = await supabaseAdmin
            .from("job_applications")
            .insert([
              {
                full_name: fullName,
                email,
                phone,
                position,
                resume_path: resumeUrlOrPath,
                status: "New",
              },
            ]);

          if (dbInsertError) {
            dbError = `Database insert failed: ${dbInsertError.message}`;
          } else {
            savedToDb = true;
          }
        }
      } catch (err: any) {
        dbError = err.message || String(err);
      }
    }

    // Fallback to local file saving (for local mock testing when credentials are not configured)
    const localResumesDir = path.join(process.cwd(), "public", "uploads", "resumes");
    await mkdir(localResumesDir, { recursive: true });
    
    // Save PDF file locally
    const localFilePath = path.join(localResumesDir, sanitizedFileName);
    await writeFile(localFilePath, buffer);
    
    // If not saved to Supabase, set local path as resume URL
    if (!savedToDb) {
      resumeUrlOrPath = `/uploads/resumes/${sanitizedFileName}`;
    }

    // Save job application details locally
    const localAppsDir = path.join(process.cwd(), "applications");
    await mkdir(localAppsDir, { recursive: true });

    const appId = `APP-${Date.now()}`;
    const applicationData = {
      id: appId,
      fullName,
      email,
      phone,
      position,
      resumeUrl: resumeUrlOrPath,
      localFilePath: `/uploads/resumes/${sanitizedFileName}`,
      submittedAt: new Date().toISOString(),
      status: "New",
      savedToDb,
      dbError: dbError || undefined,
    };

    const filename = `${appId}.json`;
    await writeFile(
      path.join(localAppsDir, filename),
      JSON.stringify(applicationData, null, 2)
    );

    // Send email notification to ssinfotve@gmail.com
    // Use either the local path (for local testing) or signed URL if saved to db
    const origin = req.headers.get("origin") || "http://localhost:3000";
    const resumeDownloadUrl = savedToDb 
      ? `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/sign/resumes/${resumeUrlOrPath}`
      : `${origin}${resumeUrlOrPath}`;

    const emailHtml = getApplicationEmailHtml({
      fullName,
      email,
      phone,
      position,
      resumeUrl: resumeDownloadUrl,
    });

    await sendEmail({
      to: "ssinfotve@gmail.com",
      subject: `New Job Application: ${fullName} — ${position}`,
      html: emailHtml,
    });

    return NextResponse.json({
      success: true,
      message: savedToDb
        ? "Application submitted and saved to database successfully."
        : "Application submitted and stored locally (local mock mode).",
      id: appId,
      savedToDb,
      resumeUrl: resumeDownloadUrl,
    });
  } catch (error) {
    console.error("Careers application submission error:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
