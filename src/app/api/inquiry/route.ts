import { NextResponse } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import path from "path";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, organization, email, phone, message } = body;

    // Validate required fields
    if (!name || !organization || !email || !phone || !message) {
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

    // Store inquiry to local JSON file for reference
    const inquiriesDir = path.join(process.cwd(), "inquiries");
    await mkdir(inquiriesDir, { recursive: true });

    const inquiry = {
      id: `INQ-${Date.now()}`,
      name,
      organization,
      email,
      phone,
      message,
      submittedAt: new Date().toISOString(),
    };

    const filename = `${inquiry.id}.json`;
    await writeFile(
      path.join(inquiriesDir, filename),
      JSON.stringify(inquiry, null, 2)
    );

    // TODO: Integrate Resend email API here
    // import { Resend } from 'resend';
    // const resend = new Resend(process.env.RESEND_API_KEY);
    // await resend.emails.send({
    //   from: 'SS Info TVe <noreply@ssinfotve.com>',
    //   to: 'info@ssinfotve.com',
    //   subject: `New Feature Inquiry from ${name} — ${organization}`,
    //   text: `Name: ${name}\nOrganization: ${organization}\nEmail: ${email}\nPhone: ${phone}\nMessage: ${message}`,
    // });

    return NextResponse.json({
      success: true,
      message: "Inquiry received successfully.",
      id: inquiry.id,
    });
  } catch (error) {
    console.error("Inquiry submission error:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
