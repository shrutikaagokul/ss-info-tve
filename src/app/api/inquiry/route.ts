import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase";
import { sendEmail, getInquiryEmailHtml, getInquiryConfirmationEmailHtml } from "@/lib/email";
import { getClientIp, checkRateLimit } from "@/lib/rateLimit";

export async function POST(req: Request) {
  try {
    // 1. Rate Limiting Check
    const ip = getClientIp(req);
    const rateLimit = checkRateLimit(ip, "inquiry");
    if (!rateLimit.success) {
      return NextResponse.json(
        { error: "Too many submissions. Please try again after 10 minutes." },
        { status: 429 }
      );
    }

    const body = await req.json();
    const { name, organization, email, phone, industry, message } = body;

    // Validate required fields
    if (!name || !organization || !email || !phone || !industry || !message) {
      return NextResponse.json(
        { error: "All fields are required." },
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

    const supabaseAdmin = getSupabaseAdmin();
    // Only attempt database insert if credentials are NOT placeholders
    const hasCredentials = 
      process.env.NEXT_PUBLIC_SUPABASE_URL && 
      !process.env.NEXT_PUBLIC_SUPABASE_URL.includes("placeholder-project-id");

    if (!hasCredentials) {
      return NextResponse.json(
        { error: "Supabase connection is not configured." },
        { status: 500 }
      );
    }

    const { data: dbData, error: dbInsertError } = await supabaseAdmin
      .from("inquiries")
      .insert([
        {
          name,
          organization,
          phone,
          email,
          industry,
          message,
          status: "New",
        },
      ])
      .select("id, created_at")
      .single();
    
    if (dbInsertError) {
      console.error("Supabase inquiries insert error:", dbInsertError.message);
      return NextResponse.json(
        { error: `Database submission failed: ${dbInsertError.message}` },
        { status: 500 }
      );
    }

    // 2. Send Admin Notification Email
    const adminEmail = process.env.ADMIN_NOTIFICATION_EMAIL || "ssinfotve@gmail.com";
    const adminEmailHtml = getInquiryEmailHtml({
      inquiryId: dbData.id,
      submittedAt: dbData.created_at,
      name,
      organization,
      email,
      phone,
      industry,
      message,
    });
    
    try {
      await sendEmail({
        to: adminEmail,
        subject: `New Feature Inquiry from ${name} — ${organization}`,
        html: adminEmailHtml,
      });
    } catch (emailErr) {
      console.error("Failed to send admin inquiry notification email:", emailErr);
    }

    // 3. Send Applicant Confirmation Email
    const confirmationEmailHtml = getInquiryConfirmationEmailHtml({
      name,
      organization,
      industry,
    });

    try {
      await sendEmail({
        to: email,
        subject: `Inquiry Received: ${organization} — SS Info TVe`,
        html: confirmationEmailHtml,
      });
    } catch (emailErr) {
      console.error("Failed to send applicant confirmation email:", emailErr);
    }

    return NextResponse.json({
      success: true,
      message: "Inquiry received and saved to database successfully.",
      id: dbData.id,
      savedToDb: true,
    });
  } catch (error) {
    console.error("Inquiry submission error:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
