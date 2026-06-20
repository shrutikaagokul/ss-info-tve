import { Resend } from "resend";

const resendApiKey = process.env.RESEND_API_KEY || "";
const resend = resendApiKey ? new Resend(resendApiKey) : null;

interface EmailParams {
  to: string;
  subject: string;
  html: string;
}

function formatEmailDate(dateStr: string) {
  try {
    const date = new Date(dateStr);
    return date.toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      timeZoneName: "short"
    });
  } catch {
    return dateStr;
  }
}

export async function sendEmail({ to, subject, html }: EmailParams) {
  if (resend) {
    try {
      const fromEmail = process.env.RESEND_FROM_EMAIL || "SS Info TVe <noreply@ssinfotve.com>";
      const response = await resend.emails.send({
        from: fromEmail,
        to,
        subject,
        html,
      });
      console.log(`[Email Sent via Resend] ID: ${response.data?.id || "unknown"}, Subject: "${subject}" to ${to}`);
      return { success: true, id: response.data?.id };
    } catch (error) {
      console.error("Failed to send email via Resend:", error);
      // Fallback to mock log on failure
    }
  }

  // Mock Notification fallback
  console.log("\n==========================================");
  console.log("             MOCK EMAIL SEND              ");
  console.log("==========================================");
  console.log(`To:      ${to}`);
  console.log(`Subject: ${subject}`);
  console.log(`Body:\n${html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim()}`);
  console.log("==========================================\n");
  return { success: true, mock: true };
}

export function getInquiryEmailHtml(inquiry: {
  inquiryId: string;
  submittedAt: string;
  name: string;
  organization: string;
  email: string;
  phone: string;
  industry: string;
  message: string;
}) {
  return `
    <div style="font-family: Arial, sans-serif; background-color: #0b0c10; color: #ffffff; padding: 40px; border-radius: 8px; max-width: 600px; margin: 0 auto; border: 1px solid #c9a84c;">
      <h2 style="color: #c9a84c; border-bottom: 2px solid #c9a84c; padding-bottom: 10px; font-family: 'Playfair Display', Georgia, serif;">New Feature Inquiry</h2>
      <p style="font-size: 16px; color: #a4b3c6;">You have received a new business inquiry from the SS Info TVe website.</p>
      
      <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
        <tr style="border-bottom: 1px solid #1f2833;">
          <td style="padding: 12px 0; font-weight: bold; color: #c9a84c; width: 150px;">Inquiry ID:</td>
          <td style="padding: 12px 0; color: #ffffff; font-family: monospace;">${inquiry.inquiryId}</td>
        </tr>
        <tr style="border-bottom: 1px solid #1f2833;">
          <td style="padding: 12px 0; font-weight: bold; color: #c9a84c;">Submitted At:</td>
          <td style="padding: 12px 0; color: #ffffff;">${formatEmailDate(inquiry.submittedAt)}</td>
        </tr>
        <tr style="border-bottom: 1px solid #1f2833;">
          <td style="padding: 12px 0; font-weight: bold; color: #c9a84c;">Name:</td>
          <td style="padding: 12px 0; color: #ffffff;">${inquiry.name}</td>
        </tr>
        <tr style="border-bottom: 1px solid #1f2833;">
          <td style="padding: 12px 0; font-weight: bold; color: #c9a84c;">Organization:</td>
          <td style="padding: 12px 0; color: #ffffff;">${inquiry.organization}</td>
        </tr>
        <tr style="border-bottom: 1px solid #1f2833;">
          <td style="padding: 12px 0; font-weight: bold; color: #c9a84c;">Email:</td>
          <td style="padding: 12px 0; color: #ffffff;"><a href="mailto:${inquiry.email}" style="color: #c9a84c; text-decoration: none;">${inquiry.email}</a></td>
        </tr>
        <tr style="border-bottom: 1px solid #1f2833;">
          <td style="padding: 12px 0; font-weight: bold; color: #c9a84c;">Phone:</td>
          <td style="padding: 12px 0; color: #ffffff;">${inquiry.phone}</td>
        </tr>
        <tr style="border-bottom: 1px solid #1f2833;">
          <td style="padding: 12px 0; font-weight: bold; color: #c9a84c;">Industry:</td>
          <td style="padding: 12px 0; color: #ffffff;">${inquiry.industry}</td>
        </tr>
      </table>
      
      <div style="margin-top: 30px; padding: 20px; background-color: #1f2833; border-radius: 6px; border-left: 4px solid #c9a84c;">
        <h4 style="margin-top: 0; color: #c9a84c; font-size: 14px; text-transform: uppercase;">Message</h4>
        <p style="margin-bottom: 0; font-size: 14px; line-height: 1.6; color: #ffffff; white-space: pre-wrap;">${inquiry.message}</p>
      </div>
      
      <div style="margin-top: 40px; text-align: center; font-size: 12px; color: #667890; border-top: 1px solid #1f2833; padding-top: 20px;">
        Sent automatically by SS Info TVe Backend.
      </div>
    </div>
  `;
}

export function getApplicationEmailHtml(application: {
  applicationId: string;
  submittedAt: string;
  fullName: string;
  email: string;
  phone: string;
  position: string;
  resumeUrl: string;
}) {
  return `
    <div style="font-family: Arial, sans-serif; background-color: #0b0c10; color: #ffffff; padding: 40px; border-radius: 8px; max-width: 600px; margin: 0 auto; border: 1px solid #c9a84c;">
      <h2 style="color: #c9a84c; border-bottom: 2px solid #c9a84c; padding-bottom: 10px; font-family: 'Playfair Display', Georgia, serif;">New Job Application</h2>
      <p style="font-size: 16px; color: #a4b3c6;">A candidate has submitted an application for an open position.</p>
      
      <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
        <tr style="border-bottom: 1px solid #1f2833;">
          <td style="padding: 12px 0; font-weight: bold; color: #c9a84c; width: 150px;">Application ID:</td>
          <td style="padding: 12px 0; color: #ffffff; font-family: monospace;">${application.applicationId}</td>
        </tr>
        <tr style="border-bottom: 1px solid #1f2833;">
          <td style="padding: 12px 0; font-weight: bold; color: #c9a84c;">Submitted At:</td>
          <td style="padding: 12px 0; color: #ffffff;">${formatEmailDate(application.submittedAt)}</td>
        </tr>
        <tr style="border-bottom: 1px solid #1f2833;">
          <td style="padding: 12px 0; font-weight: bold; color: #c9a84c;">Candidate Name:</td>
          <td style="padding: 12px 0; color: #ffffff;">${application.fullName}</td>
        </tr>
        <tr style="border-bottom: 1px solid #1f2833;">
          <td style="padding: 12px 0; font-weight: bold; color: #c9a84c;">Target Position:</td>
          <td style="padding: 12px 0; color: #ffffff; font-weight: bold;">${application.position}</td>
        </tr>
        <tr style="border-bottom: 1px solid #1f2833;">
          <td style="padding: 12px 0; font-weight: bold; color: #c9a84c;">Email:</td>
          <td style="padding: 12px 0; color: #ffffff;"><a href="mailto:${application.email}" style="color: #c9a84c; text-decoration: none;">${application.email}</a></td>
        </tr>
        <tr style="border-bottom: 1px solid #1f2833;">
          <td style="padding: 12px 0; font-weight: bold; color: #c9a84c;">Phone:</td>
          <td style="padding: 12px 0; color: #ffffff;">${application.phone}</td>
        </tr>
      </table>
      
      <div style="margin-top: 30px; text-align: center;">
        <a href="${application.resumeUrl}" style="display: inline-block; padding: 14px 28px; background-color: #c9a84c; color: #0b0c10; font-weight: bold; text-decoration: none; border-radius: 6px; font-size: 14px; text-transform: uppercase; letter-spacing: 1px;">
          View Resume PDF
        </a>
      </div>
      
      <div style="margin-top: 40px; text-align: center; font-size: 12px; color: #667890; border-top: 1px solid #1f2833; padding-top: 20px;">
        Sent automatically by SS Info TVe Careers Backend.
      </div>
    </div>
  `;
}

export function getInquiryConfirmationEmailHtml(inquiry: {
  name: string;
  organization: string;
  industry: string;
}) {
  return `
    <div style="font-family: Arial, sans-serif; background-color: #0b0c10; color: #ffffff; padding: 40px; border-radius: 8px; max-width: 600px; margin: 0 auto; border: 1px solid #c9a84c;">
      <h2 style="color: #c9a84c; border-bottom: 2px solid #c9a84c; padding-bottom: 10px; font-family: 'Playfair Display', Georgia, serif;">Thank You for Reaching Out</h2>
      <p style="font-size: 16px; color: #a4b3c6; line-height: 1.6;">Hello ${inquiry.name},</p>
      <p style="font-size: 14px; color: #ffffff; line-height: 1.6;">We have received your feature inquiry for <strong>${inquiry.organization}</strong> (Category: ${inquiry.industry}).</p>
      <p style="font-size: 14px; color: #ffffff; line-height: 1.6;">Our media coordination team is reviewing your request and will contact you within 24 hours to schedule your television consultation.</p>
      <p style="font-size: 14px; color: #ffffff; line-height: 1.6;">Best regards,<br>The SS Info TVe Team</p>
      <div style="margin-top: 40px; text-align: center; font-size: 12px; color: #667890; border-top: 1px solid #1f2833; padding-top: 20px;">
        This is an automated confirmation of your submission. Please do not reply directly to this email.
      </div>
    </div>
  `;
}

export function getApplicationConfirmationEmailHtml(application: {
  fullName: string;
  position: string;
}) {
  return `
    <div style="font-family: Arial, sans-serif; background-color: #0b0c10; color: #ffffff; padding: 40px; border-radius: 8px; max-width: 600px; margin: 0 auto; border: 1px solid #c9a84c;">
      <h2 style="color: #c9a84c; border-bottom: 2px solid #c9a84c; padding-bottom: 10px; font-family: 'Playfair Display', Georgia, serif;">Application Received</h2>
      <p style="font-size: 16px; color: #a4b3c6; line-height: 1.6;">Hello ${application.fullName},</p>
      <p style="font-size: 14px; color: #ffffff; line-height: 1.6;">Thank you for applying to SS Info TVe for the position of <strong>${application.position}</strong>.</p>
      <p style="font-size: 14px; color: #ffffff; line-height: 1.6;">Our recruitment team will review your profile and resume. If your qualifications match our requirements, we will get in touch with you shortly to schedule an interview.</p>
      <p style="font-size: 14px; color: #ffffff; line-height: 1.6;">Best regards,<br>The SS Info TVe Recruitment Team</p>
      <div style="margin-top: 40px; text-align: center; font-size: 12px; color: #667890; border-top: 1px solid #1f2833; padding-top: 20px;">
        This is an automated confirmation of your submission. Please do not reply directly to this email.
      </div>
    </div>
  `;
}
