import { createClientFromRequest } from 'npm:@base44/sdk@0.8.31';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);

    const body = await req.json();
    const { inquiry, additional_preferences, other_preference, countryCode, phone, currency } = body;

    if (!inquiry) {
      return Response.json({ error: "Missing inquiry data" }, { status: 400 });
    }

    const apiKey = Deno.env.get("RESEND_API_KEY");
    if (!apiKey) {
      return Response.json({ error: "RESEND_API_KEY not configured" }, { status: 500 });
    }

    const submittedAt = new Date().toLocaleString("en-US", { dateStyle: "full", timeStyle: "short" });

    const adminBody = `NEW PLAN MY JOURNEY INQUIRY

Name:
${inquiry.full_name}

Country of Residence:
${inquiry.country || "Not provided"}

Email:
${inquiry.email}

Country Code:
${countryCode || "Not provided"}

Mobile Number:
${phone || inquiry.whatsapp || "Not provided"}

Preferred Destinations:
${inquiry.destination || "Not specified"}

Travel Dates:
${inquiry.travel_dates || "Not specified"}

Travellers:
${inquiry.adults || 0} Adults / ${inquiry.children || 0} Children

Child Ages:
${inquiry.child_ages || "None"}

Preferred Experiences:
${[inquiry.travel_style, inquiry.travel_category].filter(Boolean).join(" - ") || "Not specified"}

Additional Preferences:
${(additional_preferences || []).filter(p => p !== "Other").join(", ") || "None"}

Other Preferences:
${other_preference || "None"}

Currency:
${currency || inquiry.currency || "Not specified"}

Expected Budget:
${(currency || inquiry.currency) && inquiry.budget ? `${currency || inquiry.currency} ${inquiry.budget}` : "Not specified"}

Special Requests:
${inquiry.message || "None"}

Submission Date & Time:
${submittedAt}

Source:
${inquiry.source || "Journey Wizard"}`;

    const guestBody = `Dear ${inquiry.full_name},

Thank you for planning your journey with CELIXA CEYLON.

Our travel specialists will contact you shortly with a personalized itinerary.

Warm regards,
The CELIXA Ceylon Team`;

    const results = { admin: null, guest: null };

    // Send admin notification
    try {
      const adminRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "CELIXA Ceylon <onboarding@resend.dev>",
          to: "contact.celixa@gmail.com",
          subject: "New Plan My Journey Inquiry - CELIXA CEYLON",
          text: adminBody,
        }),
      });
      const adminData = await adminRes.json();
      results.admin = { ok: adminRes.ok, status: adminRes.status, data: adminData };
    } catch (err) {
      results.admin = { ok: false, error: err.message };
    }

    // Send guest confirmation
    try {
      const guestRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "CELIXA Ceylon <onboarding@resend.dev>",
          to: inquiry.email,
          subject: "Your CELIXA Ceylon Journey Plan",
          text: guestBody,
        }),
      });
      const guestData = await guestRes.json();
      results.guest = { ok: guestRes.ok, status: guestRes.status, data: guestData };
    } catch (err) {
      results.guest = { ok: false, error: err.message };
    }

    const allOk = results.admin?.ok && results.guest?.ok;
    return Response.json({ success: allOk, results }, { status: allOk ? 200 : 500 });
  } catch (error) {
    console.error("[sendJourneyEmails] Error:", error);
    return Response.json({ error: error.message }, { status: 500 });
  }
});