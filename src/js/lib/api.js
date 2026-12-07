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
const API_BASE = (
  process.env.NEXT_PUBLIC_API_URL ||
  "https://theftguartai-web-backend.onrender.com/api"
).replace(/\/+$/, "");
const ENDPOINT = `${API_BASE}/leads`;

export async function submitLead(values) {
  const payload = buildPayload(values);

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);

  let response;
  try {
    response = await fetch(ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
  } catch (error) {
    if (error.name === "AbortError") {
      throw new Error("The request timed out. Please try again.");
    }
    throw error;
  } finally {
    clearTimeout(timer);
  }

  if (!response.ok) {
    const detail = await response.json().catch(() => null);
    const message =
      detail?.errors?.map((e) => e.message).join(" ") || detail?.message || "";
    throw new Error(
      `Lead submission failed with status ${response.status}${message ? `: ${message}` : ""}`,
    );
  }

  return response.json().catch(() => ({ ok: true }));
}

function buildPayload(values) {
  let aiModules = [];
  if (Array.isArray(values.aiModules)) {
    aiModules = values.aiModules;
  } else if (typeof values.aiModules === "string" && values.aiModules.trim()) {
    try {
      const parsed = JSON.parse(values.aiModules);
      aiModules = Array.isArray(parsed) ? parsed : [values.aiModules];
    } catch {
      aiModules = values.aiModules.split(",").map((s) => s.trim()).filter(Boolean);
    }
  }

  return {
    firstName: values.firstName?.trim() || "",
    email: values.email?.trim().toLowerCase() || "",
    phone: values.phone?.trim() || "",
    businessType: values.businessType || "",
    location: values.location?.trim() || "",
    message: values.message?.trim() || "",
    consent: values.consent === "on" || values.consent === true,
    plan: values.plan || values.planSlug || undefined,
    aiModules,
    page: typeof window !== "undefined" ? window.location.pathname : "",
    referrer: typeof document !== "undefined" ? document.referrer || null : null,
    source: "website",
  };
}
