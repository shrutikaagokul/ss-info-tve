import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase";
import { sendEmail, getInquiryEmailHtml } from "@/lib/email";
import { writeFile, mkdir } from "fs/promises";
import path from "path";

export async function POST(req: Request) {
  try {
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

    // Attempt to save to Supabase
    let savedToDb = false;
    let dbError = "";
    
    const supabaseAdmin = getSupabaseAdmin();
    // Only attempt database insert if credentials are NOT placeholders
    const hasCredentials = 
      process.env.NEXT_PUBLIC_SUPABASE_URL && 
      !process.env.NEXT_PUBLIC_SUPABASE_URL.includes("placeholder-project-id");

    if (hasCredentials) {
      try {
        const { error } = await supabaseAdmin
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
          ]);
        
        if (error) {
          dbError = error.message;
        } else {
          savedToDb = true;
        }
      } catch (err: any) {
        dbError = err.message || String(err);
      }
    }

    // Local file fallback (useful for local development or if db credentials are not configured yet)
    const inquiriesDir = path.join(process.cwd(), "inquiries");
    await mkdir(inquiriesDir, { recursive: true });

    const inquiryId = `INQ-${Date.now()}`;
    const inquiryData = {
      id: inquiryId,
      name,
      organization,
      email,
      phone,
      industry,
      message,
      submittedAt: new Date().toISOString(),
      status: "New",
      savedToDb,
      dbError: dbError || undefined,
    };

    const filename = `${inquiryId}.json`;
    await writeFile(
      path.join(inquiriesDir, filename),
      JSON.stringify(inquiryData, null, 2)
    );

    // Send email notification to ssinfotve@gmail.com
    const emailHtml = getInquiryEmailHtml({
      name,
      organization,
      email,
      phone,
      industry,
      message,
    });
    
    await sendEmail({
      to: "ssinfotve@gmail.com",
      subject: `New Feature Inquiry from ${name} — ${organization}`,
      html: emailHtml,
    });

    return NextResponse.json({
      success: true,
      message: savedToDb 
        ? "Inquiry received and saved to database successfully." 
        : "Inquiry received and stored locally (local mock mode).",
      id: inquiryId,
      savedToDb,
    });
  } catch (error) {
    console.error("Inquiry submission error:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
