/**
 * Lead submission API — the single seam between the website and the backend.
 *
 * Today the site runs in demo mode: nothing leaves the browser.
 *
 * Phase 2 (Firebase): point NEXT_PUBLIC_LEADS_ENDPOINT at a Cloud Function that
 *   - validates + rate-limits the payload (App Check),
 *   - writes the lead to Firestore,
 *   - sends the notification email over SMTP (Nodemailer / SendGrid).
 * Never write to Firestore directly from the browser: it would expose the
 * collection to spam and add no validation.
 */
const ENDPOINT = (process.env.NEXT_PUBLIC_LEADS_ENDPOINT || "").trim();

const DEMO_DELAY_MS = 600;

export async function submitLead(values) {
  const payload = buildPayload(values);

  if (!ENDPOINT) {
    // Demo mode: simulate a round trip so the UI states are exercised.
    await new Promise((resolve) => setTimeout(resolve, DEMO_DELAY_MS));
    console.info("[lead] demo mode — payload not sent", payload);
    return { ok: true, demo: true, id: crypto.randomUUID() };
  }

  const response = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`Lead submission failed with status ${response.status}`);
  }

  return response.json().catch(() => ({ ok: true }));
}

function buildPayload(values) {
  return {
    firstName: values.firstName?.trim() || "",
    email: values.email?.trim().toLowerCase() || "",
    phone: values.phone?.trim() || "",
    businessType: values.businessType || "",
    location: values.location?.trim() || "",
    message: values.message?.trim() || "",
    consent: values.consent === "on",
    page: window.location.pathname,
    referrer: document.referrer || null,
    submittedAt: new Date().toISOString(),
  };
}
