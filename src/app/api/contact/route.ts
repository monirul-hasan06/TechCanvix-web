import { NextResponse } from "next/server";
import { OFFICIAL_EMAIL } from "@/data/site";

const TARGET_EMAIL = OFFICIAL_EMAIL;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, company, phone, service, estimate, message } = body;

    if (typeof name !== "string" || !name.trim() || typeof email !== "string" || !email.trim()) {
      return NextResponse.json(
        { error: "Name and email are required." },
        { status: 400 }
      );
    }

    const origin = request.headers.get("origin") || "https://tech-canvix-web.vercel.app";
    const response = await fetch(
      `https://formsubmit.co/ajax/${TARGET_EMAIL}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Origin: origin,
          Referer: `${origin}/`,
          "User-Agent": request.headers.get("user-agent") || "Mozilla/5.0",
        },
        signal: AbortSignal.timeout(60_000),
        body: JSON.stringify({
          _subject: `[Tech Canvix Website] New Consultation Request: ${service || "General Inquiry"}`,
          _replyto: email.trim(),
          _captcha: "false",
          Name: name.trim(),
          Email: email.trim(),
          Company: company || "Not specified",
          "Phone / WhatsApp": phone || "Not provided",
          "Requested Service": service || "General Inquiry",
          "Estimated total": estimate || "Not specified",
          "Project Details": message || "No additional details provided.",
          _template: "table",
        }),
      }
    );

    const result = await response.json().catch(() => null);

    if (!response.ok || (result?.success !== true && result?.success !== "true")) {
      console.error("FormSubmit rejected contact notification:", response.status, result);
      return NextResponse.json(
        {
          success: false,
          error:
            typeof result?.message === "string"
              ? result.message
              : "The email provider rejected the notification.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
    });
  } catch (error) {
    console.error("Contact notification error:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to dispatch automatic email notification.",
      },
      { status: 500 }
    );
  }
}

