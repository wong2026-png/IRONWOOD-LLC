import { NextResponse } from "next/server";
import { sendEmail } from "@repo/email";
import { activeRegion } from "@/lib/region";

interface ContactBody {
  name: string;
  email: string;
  phone?: string;
  message: string;
}

export async function POST(request: Request) {
  const region = activeRegion();
  let body: ContactBody;
  try {
    body = (await request.json()) as ContactBody;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const { name, email, phone, message } = body;
  if (!name || !email || !message) {
    return NextResponse.json({ error: "Missing name, email or message" }, { status: 400 });
  }

  const to = region.contact.email;
  const html = `<h2>New contact enquiry (${region.code})</h2>
<p><b>Name:</b> ${name}<br><b>Email:</b> ${email}${phone ? `<br><b>Phone:</b> ${phone}` : ""}</p>
<p><b>Message:</b></p><p>${message.replace(/</g, "&lt;").replace(/\n/g, "<br>")}</p>`;
  const text = `New contact enquiry (${region.code})\nName: ${name}\nEmail: ${email}\nPhone: ${phone ?? "-"}\n\n${message}`;

  const result = await sendEmail({
    to,
    // Reply-To would be nicer; keep from = configured sender for deliverability.
    subject: `New enquiry from ${name} — Ironwood Equipment LLC ${region.code}`,
    html,
    text,
  });

  if (!result.ok) {
    return NextResponse.json({ error: "Could not send message" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
