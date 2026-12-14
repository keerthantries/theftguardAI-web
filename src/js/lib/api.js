/**
 * Lead submission API — the single seam between the website and the backend.
 * Defaults to same-origin `/api` (Cloudflare Pages Functions).
 */
const API_BASE = (process.env.NEXT_PUBLIC_API_URL || "/api").replace(/\/+$/, "");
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
    throw new Error(
      "We couldn't reach the server. Check your connection and try again.",
    );
  } finally {
    clearTimeout(timer);
  }

  if (!response.ok) {
    const detail = await response.json().catch(() => null);
    const message =
      detail?.errors?.map((e) => e.message).filter(Boolean).join(" ") ||
      detail?.message ||
      "";
    const fallback =
      response.status === 429
        ? "Too many requests. Please wait a moment and try again."
        : response.status >= 500
          ? "Our server is having trouble right now. Please try again in a moment."
          : "Please check your details and try again.";
    const error = new Error(message || fallback);
    error.status = response.status;
    error.fields = detail?.errors || [];
    throw error;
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
