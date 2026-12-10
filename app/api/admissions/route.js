import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const body = await request.json();
    const {
      parentName,
      studentName,
      mobile,
      email,
      applyingClass,
      academicYear,
      previousSchool,
      message,
      website, // honeypot
    } = body;

    // Spam honeypot check
    if (website) {
      return NextResponse.json({ ok: true, mode: "ignored" }, { status: 200 });
    }

    if (!parentName?.trim() || !studentName?.trim() || !mobile?.trim() || !email?.trim() || !applyingClass?.trim() || !academicYear?.trim()) {
      return NextResponse.json(
        { error: "Please complete all required fields." },
        { status: 400 }
      );
    }

    const cleanMobile = mobile.replace(/\D/g, "");
    if (!/^[6-9]\d{9}$/.test(cleanMobile)) {
      return NextResponse.json(
        { error: "Please enter a valid 10-digit Indian mobile number." },
        { status: 400 }
      );
    }

    const payload = {
      parentName: parentName.trim(),
      studentName: studentName.trim(),
      mobile: cleanMobile,
      email: email.trim(),
      applyingClass: applyingClass.trim(),
      academicYear: academicYear.trim(),
      previousSchool: previousSchool?.trim() || "",
      message: message?.trim() || "",
      submittedAt: new Date().toISOString(),
    };

    // Configurable webhook integration
    const webhookUrl = process.env.ADMISSION_WEBHOOK_URL;
    if (webhookUrl) {
      const res = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        return NextResponse.json(
          { error: "Unable to deliver enquiry to the school office right now." },
          { status: 502 }
        );
      }
      return NextResponse.json({ ok: true, mode: "delivered", data: payload });
    }

    // Configurable Resend email integration
    const resendKey = process.env.RESEND_API_KEY;
    const schoolEmail = process.env.ADMISSION_NOTIFY_EMAIL;
    if (resendKey && schoolEmail) {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "Prakash Public School Website <onboarding@resend.dev>",
          to: [schoolEmail],
          subject: `Admission Enquiry: ${payload.studentName} (${payload.applyingClass})`,
          text: [
            `Parent/Guardian: ${payload.parentName}`,
            `Student: ${payload.studentName}`,
            `Mobile: ${payload.mobile}`,
            `Email: ${payload.email}`,
            `Applying for Class: ${payload.applyingClass}`,
            `Academic Year: ${payload.academicYear}`,
            `Previous School: ${payload.previousSchool || "N/A"}`,
            `Message: ${payload.message || "N/A"}`,
          ].join("\n"),
        }),
      });
      if (!res.ok) {
        return NextResponse.json(
          { error: "Email delivery service returned an error." },
          { status: 502 }
        );
      }
      return NextResponse.json({ ok: true, mode: "delivered", data: payload });
    }

    // Honest unconfigured response — never fake a successful email delivery
    return NextResponse.json(
      {
        ok: false,
        mode: "unconfigured",
        message:
          "Online email/webhook delivery is not configured on this server yet. Your enquiry details were validated — please copy them or visit the school office directly.",
        data: payload,
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
