import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase";
import { sendEmail, getApplicationEmailHtml, getApplicationConfirmationEmailHtml } from "@/lib/email";
import { getClientIp, checkRateLimit } from "@/lib/rateLimit";

export async function POST(req: Request) {
  try {
    // 1. Rate Limiting Check
    const ip = getClientIp(req);
    const rateLimit = checkRateLimit(ip, "careers");
    if (!rateLimit.success) {
      return NextResponse.json(
        { error: "Too many submissions. Please try again after 10 minutes." },
        { status: 429 }
      );
    }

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

    const supabaseAdmin = getSupabaseAdmin();
    const hasCredentials = 
      process.env.NEXT_PUBLIC_SUPABASE_URL && 
      !process.env.NEXT_PUBLIC_SUPABASE_URL.includes("placeholder-project-id");

    if (!hasCredentials) {
      return NextResponse.json(
        { error: "Supabase connection is not configured." },
        { status: 500 }
      );
    }

    const sanitizedFileName = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9.-]/g, "_")}`;

    // Upload file to Supabase storage 'resumes' bucket
    // (Service Role client bypasses policies and can write directly)
    const { data: storageData, error: storageError } = await supabaseAdmin.storage
      .from("resumes")
      .upload(sanitizedFileName, buffer, {
        contentType: "application/pdf",
        upsert: true,
      });

    if (storageError) {
      console.error("Supabase resumes upload error:", storageError.message);
      return NextResponse.json(
        { error: `Resume upload failed: ${storageError.message}` },
        { status: 500 }
      );
    }

    // Insert application record into database
    const { data: dbData, error: dbInsertError } = await supabaseAdmin
      .from("job_applications")
      .insert([
        {
          full_name: fullName,
          email,
          phone,
          position,
          resume_path: storageData.path,
          status: "New",
        },
      ])
      .select("id, created_at")
      .single();

    if (dbInsertError) {
      console.error("Supabase job_applications insert error:", dbInsertError.message);
      // Attempt clean up of uploaded file
      try {
        await supabaseAdmin.storage.from("resumes").remove([storageData.path]);
      } catch (cleanupErr) {
        console.error("Failed to clean up uploaded resume after DB insert failure:", cleanupErr);
      }
      return NextResponse.json(
        { error: `Database submission failed: ${dbInsertError.message}` },
        { status: 500 }
      );
    }

    // Generate signed URL for resume with 7 days validity for recruitment email
    let resumeDownloadUrl = "";
    try {
      const { data: signedData, error: signedError } = await supabaseAdmin.storage
        .from("resumes")
        .createSignedUrl(storageData.path, 60 * 60 * 24 * 7);
      
      if (!signedError && signedData) {
        resumeDownloadUrl = signedData.signedUrl;
      }
    } catch (urlErr) {
      console.error("Failed to generate signed URL for email:", urlErr);
    }

    // 2. Send Admin Notification Email
    const adminEmail = process.env.ADMIN_NOTIFICATION_EMAIL || "ssinfotve@gmail.com";
    const adminEmailHtml = getApplicationEmailHtml({
      applicationId: dbData.id,
      submittedAt: dbData.created_at,
      fullName,
      email,
      phone,
      position,
      resumeUrl: resumeDownloadUrl,
    });

    try {
      await sendEmail({
        to: adminEmail,
        subject: `New Job Application: ${fullName} — ${position}`,
        html: adminEmailHtml,
      });
    } catch (emailErr) {
      console.error("Failed to send admin application email notification:", emailErr);
    }

    // 3. Send Candidate Confirmation Email
    const confirmationEmailHtml = getApplicationConfirmationEmailHtml({
      fullName,
      position,
    });

    try {
      await sendEmail({
        to: email,
        subject: `Application Received: ${position} — SS Info TVe`,
        html: confirmationEmailHtml,
      });
    } catch (emailErr) {
      console.error("Failed to send candidate confirmation email:", emailErr);
    }

    return NextResponse.json({
      success: true,
      message: "Application submitted and saved to database successfully.",
      id: dbData.id,
      savedToDb: true,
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
