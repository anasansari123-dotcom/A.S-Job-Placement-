import nodemailer from "nodemailer";
import { SITE } from "./constants";

function createTransporter() {
  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
    return null;
  }

  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port: Number(process.env.SMTP_PORT || 587),
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
}

export async function sendInquiryEmail(data: {
  name: string;
  email: string;
  phone: string;
  service?: string;
  country?: string;
  message: string;
}) {
  const transporter = createTransporter();
  if (!transporter) {
    console.log("[email:skipped] Inquiry:", data);
    return { skipped: true };
  }

  const to = process.env.CONTACT_EMAIL || SITE.email;

  await transporter.sendMail({
    from: process.env.SMTP_FROM || SITE.email,
    to,
    replyTo: data.email,
    subject: `New Inquiry — ${data.name}`,
    html: `
      <h2>New Website Inquiry</h2>
      <p><strong>Name:</strong> ${data.name}</p>
      <p><strong>Email:</strong> ${data.email}</p>
      <p><strong>Phone:</strong> ${data.phone}</p>
      <p><strong>Service:</strong> ${data.service || "N/A"}</p>
      <p><strong>Country:</strong> ${data.country || "N/A"}</p>
      <p><strong>Message:</strong></p>
      <p>${data.message}</p>
    `,
  });

  return { skipped: false };
}

export async function sendContactEmail(data: {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}) {
  const transporter = createTransporter();
  if (!transporter) {
    console.log("[email:skipped] Contact:", data);
    return { skipped: true };
  }

  const to = process.env.CONTACT_EMAIL || SITE.email;

  await transporter.sendMail({
    from: process.env.SMTP_FROM || SITE.email,
    to,
    replyTo: data.email,
    subject: `Contact: ${data.subject}`,
    html: `
      <h2>Contact Form Message</h2>
      <p><strong>Name:</strong> ${data.name}</p>
      <p><strong>Email:</strong> ${data.email}</p>
      <p><strong>Phone:</strong> ${data.phone}</p>
      <p><strong>Subject:</strong> ${data.subject}</p>
      <p><strong>Message:</strong></p>
      <p>${data.message}</p>
    `,
  });

  return { skipped: false };
}
