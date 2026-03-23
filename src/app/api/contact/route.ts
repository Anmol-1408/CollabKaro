import { NextRequest, NextResponse } from "next/server";
const nodemailer = require("nodemailer");

export async function POST(req: NextRequest) {
    try {
        const {
            fullName,
            companyName,
            companyAddress,
            email,
            phone,
            subject,
            message,
        } = await req.json();

        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.MAIL_USER,
                pass: process.env.MAIL_PASS,
            },
        });

        // 📩 Email to YOU (admin)
        await transporter.sendMail({
            from: process.env.MAIL_USER,
            to: process.env.MAIL_USER,
            subject: `New Contact Form Submission - ${subject || "No Subject"}`,
            text: `
Full Name: ${fullName}
Company Name: ${companyName}
Company Address: ${companyAddress}
Email: ${email}
Phone: ${phone}
Subject: ${subject}

Project Brief:
${message}
      `,
        });

        // 📩 Auto reply to USER
        await transporter.sendMail({
            from: process.env.MAIL_USER,
            to: email,
            subject: `Thanks for contacting us!`,
            html: `
        <p>Hi ${fullName},</p>
        <p>Thanks for reaching out! We’ve received your message and will get back to you shortly.</p>

        <p><strong>Your Details:</strong></p>
        <ul>
          <li><strong>Company:</strong> ${companyName || "-"}</li>
          <li><strong>Subject:</strong> ${subject || "-"}</li>
        </ul>

        <p><strong>Your Message:</strong></p>
        <blockquote>${message}</blockquote>

        <p>Best regards,<br/>Team</p>
      `,
        });

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error(error);
        return NextResponse.json({ success: false }, { status: 500 });
    }
}