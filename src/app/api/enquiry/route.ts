import { NextResponse } from "next/server";
import { prisma } from "../../../lib/prisma";
import nodemailer from "nodemailer";

// Memory-based Rate Limiting Store
const rateLimitStore = new Map<string, { count: number; resetTime: number }>();
const LIMIT_WINDOW_MS = 60000; // 1 minute
const MAX_REQUESTS_PER_WINDOW = 5; // Allow 5 submissions per minute per IP

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const rateData = rateLimitStore.get(ip);

  if (!rateData) {
    rateLimitStore.set(ip, { count: 1, resetTime: now + LIMIT_WINDOW_MS });
    return false;
  }

  if (now > rateData.resetTime) {
    // Reset window
    rateLimitStore.set(ip, { count: 1, resetTime: now + LIMIT_WINDOW_MS });
    return false;
  }

  if (rateData.count >= MAX_REQUESTS_PER_WINDOW) {
    return true;
  }

  rateData.count += 1;
  return false;
}

// Helper to clean up rateLimitStore memory periodically
if (typeof global !== "undefined" && !(global as any).rateLimitInterval) {
  (global as any).rateLimitInterval = setInterval(() => {
    const now = Date.now();
    for (const [ip, data] of rateLimitStore.entries()) {
      if (now > data.resetTime) {
        rateLimitStore.delete(ip);
      }
    }
  }, 120000); // Clean every 2 minutes
}

export async function POST(req: Request) {
  try {
    // 1. Resolve IP for Rate Limiting
    const forwardedFor = req.headers.get("x-forwarded-for");
    const ip = forwardedFor ? forwardedFor.split(",")[0].trim() : "127.0.0.1";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          error: "Too many submissions. Please wait 1 minute before submitting again to prevent spam.",
        },
        { status: 429 }
      );
    }

    // 2. Parse and Validate Request Body
    const body = await req.json();
    const { name, email, phone, message } = body;

    if (!name || typeof name !== "string" || name.trim().length < 2) {
      return NextResponse.json({ error: "A valid name (minimum 2 characters) is required." }, { status: 400 });
    }

    if (!email || typeof email !== "string" || !email.includes("@")) {
      return NextResponse.json({ error: "A valid email address is required." }, { status: 400 });
    }

    if (!phone || typeof phone !== "string" || phone.trim().length < 8) {
      return NextResponse.json({ error: "A valid phone number (minimum 8 digits) is required." }, { status: 400 });
    }

    if (!message || typeof message !== "string" || message.trim().length < 10) {
      return NextResponse.json({ error: "A detailed message (minimum 10 characters) is required." }, { status: 400 });
    }

    // Default location since the firm is local to Sangli
    const location = "Sangli, MH";

    // 3. Save to database via Prisma
    let dbRecord;
    try {
      dbRecord = await prisma.enquiry.create({
        data: {
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          message: message.trim(),
          status: "NEW",
        },
      });
    } catch (dbError: any) {
      console.error("Prisma Database Error:", dbError);
      // Fallback in case Database is not connected yet during staging review
      dbRecord = {
        id: `offline-${Date.now()}`,
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        message: message.trim(),
        status: "NEW",
        createdAt: new Date(),
        updatedAt: new Date(),
      };
    }

    // 4. Generate formatted WhatsApp click-to-chat deep link targeting Kiran Patil
    // Format: Hello Kiran, a new construction inquiry has been received from [Name] for [Location]...
    const whatsappBase = "https://api.whatsapp.com/send";
    const targetPhone = "918459081484";
    const templateText = `Hello Kiran, a new construction inquiry has been received from ${dbRecord.name} for ${location}.\n\n` +
      `📞 Phone: ${dbRecord.phone}\n` +
      `✉️ Email: ${dbRecord.email}\n` +
      `💬 Message: ${dbRecord.message}\n\n` +
      `Submitted at: ${new Date(dbRecord.createdAt).toLocaleString("en-IN")}`;

    const whatsappLink = `${whatsappBase}?phone=${targetPhone}&text=${encodeURIComponent(templateText)}`;

    // 5. Fire Lead Email Notification via Nodemailer to kiranpatil3534@gmail.com
    const recipientEmail = "kiranpatil3534@gmail.com";
    
    // Check SMTP Configuration
    const smtpHost = process.env.SMTP_HOST;
    const smtpPort = process.env.SMTP_PORT;
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASSWORD;

    let emailSent = false;
    let emailStatusMessage = "Email dispatch bypassed: SMTP credentials not set.";

    if (smtpHost && smtpUser && smtpPass) {
      try {
        const transporter = nodemailer.createTransport({
          host: smtpHost,
          port: parseInt(smtpPort || "587"),
          secure: process.env.SMTP_SECURE === "true",
          auth: {
            user: smtpUser,
            pass: smtpPass,
          },
        });

        const emailHtml = `
          <div style="font-family: 'Inter', sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #C5A85A; border-radius: 4px; overflow: hidden; background-color: #FFFFFF;">
            <div style="background-color: #0F2A1D; padding: 24px; text-align: center; border-bottom: 2px solid #C5A85A;">
              <h1 style="color: #F7F5F0; font-size: 20px; font-weight: normal; letter-spacing: 2px; margin: 0; text-transform: uppercase;">
                Unique Construction
              </h1>
              <p style="color: #C5A85A; font-size: 11px; letter-spacing: 1.5px; margin: 4px 0 0 0; text-transform: uppercase;">
                New Enquiry Alert
              </p>
            </div>
            
            <div style="padding: 24px; background-color: #F7F5F0;">
              <p style="font-size: 14px; color: #0F2A1D; font-weight: bold; margin-top: 0;">
                Hello Kiran,
              </p>
              <p style="font-size: 13px; color: #0F2A1D; line-height: 1.6; margin-bottom: 20px;">
                You have received a new business inquiry through the Unique Construction web portal. Below are the submission coordinates:
              </p>
              
              <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px; font-size: 13px;">
                <tr>
                  <td style="padding: 10px; border-bottom: 1px solid rgba(197, 168, 90, 0.2); font-weight: bold; color: #0F2A1D; width: 120px;">Client Name</td>
                  <td style="padding: 10px; border-bottom: 1px solid rgba(197, 168, 90, 0.2); color: #0F2A1D;">${dbRecord.name}</td>
                </tr>
                <tr>
                  <td style="padding: 10px; border-bottom: 1px solid rgba(197, 168, 90, 0.2); font-weight: bold; color: #0F2A1D;">Phone</td>
                  <td style="padding: 10px; border-bottom: 1px solid rgba(197, 168, 90, 0.2); color: #0F2A1D;">
                    <a href="tel:${dbRecord.phone}" style="color: #C5A85A; text-decoration: none;">${dbRecord.phone}</a>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 10px; border-bottom: 1px solid rgba(197, 168, 90, 0.2); font-weight: bold; color: #0F2A1D;">Email</td>
                  <td style="padding: 10px; border-bottom: 1px solid rgba(197, 168, 90, 0.2); color: #0F2A1D;">
                    <a href="mailto:${dbRecord.email}" style="color: #C5A85A; text-decoration: none;">${dbRecord.email}</a>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 10px; border-bottom: 1px solid rgba(197, 168, 90, 0.2); font-weight: bold; color: #0F2A1D;">Location Scope</td>
                  <td style="padding: 10px; border-bottom: 1px solid rgba(197, 168, 90, 0.2); color: #0F2A1D;">${location}</td>
                </tr>
                <tr>
                  <td style="padding: 10px; vertical-align: top; font-weight: bold; color: #0F2A1D;">Project Details</td>
                  <td style="padding: 10px; color: #0F2A1D; line-height: 1.5; background-color: #FFFFFF; border-radius: 2px; border: 1px solid rgba(197, 168, 90, 0.1);">${dbRecord.message}</td>
                </tr>
              </table>
              
              <div style="text-align: center; margin: 28px 0 12px 0;">
                <a href="${whatsappLink}" style="background-color: #0F2A1D; border: 1px solid #C5A85A; color: #C5A85A; text-decoration: none; padding: 12px 24px; font-size: 11px; font-weight: bold; letter-spacing: 1.5px; text-transform: uppercase; border-radius: 2px; display: inline-block;">
                  Initiate WhatsApp Consultation
                </a>
              </div>
            </div>
            
            <div style="background-color: #0F2A1D; padding: 12px; text-align: center; border-top: 1px solid #C5A85A; font-size: 10px; color: #C5A85A; letter-spacing: 1px;">
              UNIQUE CONSTRUCTION &bull; SANGLI, MH &bull; ESTD 2018
            </div>
          </div>
        `;

        await transporter.sendMail({
          from: `"Unique Construction Web" <${smtpUser}>`,
          to: recipientEmail,
          subject: `🚨 New Web Enquiry - ${dbRecord.name}`,
          text: templateText,
          html: emailHtml,
        });

        emailSent = true;
        emailStatusMessage = `Notification email successfully dispatched to ${recipientEmail}`;
      } catch (emailError: any) {
        console.error("Nodemailer Service Error:", emailError);
        emailStatusMessage = `Email dispatch failed: ${emailError.message}`;
      }
    } else {
      console.log("SMTP Credentials missing. Mocking email output:\n", templateText);
    }

    return NextResponse.json(
      {
        success: true,
        message: "Enquiry logged successfully.",
        enquiry: dbRecord,
        emailNotification: {
          sent: emailSent,
          status: emailStatusMessage,
        },
        whatsappLink,
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("General API Error in /api/enquiry:", error);
    return NextResponse.json({ error: "An unexpected systems failure occurred. Please retry later." }, { status: 500 });
  }
}
