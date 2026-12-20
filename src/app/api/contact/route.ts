import { NextResponse } from "next/server";
import { OFFICIAL_EMAIL } from "@/data/site";

const TARGET_EMAIL = OFFICIAL_EMAIL;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, company, service, message } = body;

    if (!name || !email) {
      return NextResponse.json(
        { error: "Name and email are required." },
        { status: 400 }
      );
    }

    // Forward notification directly to the official inbox via FormSubmit AJAX API
    const response = await fetch(
      `https://formsubmit.co/ajax/${TARGET_EMAIL}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        signal: AbortSignal.timeout(10_000),
        body: JSON.stringify({
          _subject: `[Tech Canvix Website] New Consultation Request: ${service || "General Inquiry"}`,
          Name: name,
          Email: email,
          _replyto: email,
          Company: company || "Not specified",
          "Requested Service": service || "General Inquiry",
          "Project Details": message || "No additional details provided.",
          _template: "table",
        }),
      }
    );

    const result = await response.json().catch(() => null);

    if (
      !response.ok ||
      (result && (result.success === false || result.success === "false"))
    ) {
      console.error("FormSubmit rejected contact notification:", response.status, result);
      return NextResponse.json(
        {
          success: false,
          notifiedEmail: TARGET_EMAIL,
          error: "The email provider rejected the notification.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      notifiedEmail: TARGET_EMAIL,
      formSubmitResult: result,
    });
  } catch (error) {
    console.error("Contact notification error:", error);
    return NextResponse.json(
      {
        success: false,
        notifiedEmail: TARGET_EMAIL,
        error: "Failed to dispatch automatic email notification.",
      },
      { status: 500 }
    );
  }
}

