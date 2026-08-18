import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { generateCongratulationsEmail } from "@/lib/emailTemplate";
import { validateEmail, validateName } from "@/lib/validation";

function sanitize(input: string): string {
  return input.replace(/[<>]/g, "").trim();
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email } = body as { name?: string; email?: string };

    if (!name || typeof name !== "string") {
      return NextResponse.json(
        { success: false, message: "Please provide a valid name." },
        { status: 400 }
      );
    }

    if (!email || typeof email !== "string") {
      return NextResponse.json(
        { success: false, message: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    const cleanName = sanitize(name);
    const cleanEmail = sanitize(email);

    const nameError = validateName(cleanName);
    if (nameError) {
      return NextResponse.json(
        { success: false, message: nameError },
        { status: 400 }
      );
    }

    const emailError = validateEmail(cleanEmail);
    if (emailError) {
      return NextResponse.json(
        { success: false, message: emailError },
        { status: 400 }
      );
    }

    const smtpUser = process.env.SMTP_USER;
    const smtpPassword = process.env.SMTP_PASSWORD
      ? process.env.SMTP_PASSWORD.replace(/\s+/g, "")
      : undefined;
    const smtpHost = process.env.SMTP_HOST || "smtp.gmail.com";
    const smtpPort = parseInt(process.env.SMTP_PORT || "587", 10);
    const smtpSecure = process.env.SMTP_SECURE === "true";

    if (!smtpUser || !smtpPassword) {
      console.warn("SMTP user or password not configured in environment variables.");
      return NextResponse.json({
        success: true,
        message: "Demo mode: Email skipped (SMTP not configured)",
        name: cleanName,
      });
    }

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpSecure,
      auth: {
        user: smtpUser,
        pass: smtpPassword,
      },
    });

    const htmlContent = generateCongratulationsEmail(cleanName);

    const fromName = process.env.FROM_NAME || "Celebrate";
    const fromEmail = process.env.FROM_EMAIL || smtpUser;

    await transporter.sendMail({
      from: `"${fromName}" <${fromEmail}>`,
      to: cleanEmail,
      subject: `🎉 Congratulations, ${cleanName}!`,
      html: htmlContent,
    });

    return NextResponse.json({
      success: true,
      message: "Congratulations email sent successfully",
      name: cleanName,
    });
  } catch (error) {
    console.error("API Error during email sending:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Failed to send email. Please check SMTP settings and try again.",
      },
      { status: 500 }
    );
  }
}

