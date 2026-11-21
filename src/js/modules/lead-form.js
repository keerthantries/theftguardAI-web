import { $ } from "../lib/dom.js";

/**
 * Contact form controller.
 *
 * The markup is a plain form that works without JavaScript (native validation,
 * server-side fallback can be added later). This module adds:
 *  - inline field validation with accessible error messages
 *  - a loading state and an aria-live status message
 *  - submission through `submitLead()`, which is the single seam where
 *    Firestore / a Firebase Function / an SMTP relay will be plugged in.
 */
import { submitLead } from "../lib/api.js";

const form = document.querySelector("[data-lead-form]");
if (form) init(form);

function init(form) {
  const status = form.querySelector("[data-form-status]");
  const submit = form.querySelector('button[type="submit"]');
  const fields = Array.from(form.querySelectorAll("input, select, textarea"));

  // Clear an error as soon as the user starts fixing it.
  fields.forEach((field) => {
    field.addEventListener("input", () => setError(field, ""), { once: true });
    field.addEventListener("change", () => setError(field, ""));
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (form.querySelector('[name="company_website"]')?.value) return; // honeypot

    const errors = fields
      .filter((field) => field.type !== "hidden" && field.name !== "company_website")
      .map((field) => [field, validate(field)])
      .filter(([, message]) => message);

    if (errors.length) {
      errors.forEach(([field, message]) => setError(field, message));
      status.dataset.state = "error";
      status.textContent = `Please check ${errors.length === 1 ? "the highlighted field" : `${errors.length} highlighted fields`}.`;
      errors[0][0].focus();
      return;
    }

    setBusy(true);
    status.dataset.state = "pending";
    status.textContent = "Sending…";

    try {
      await submitLead(Object.fromEntries(new FormData(form)));
      form.reset();
      form.classList.add("is-sent");
      status.dataset.state = "success";
      status.textContent = "Thanks — we've received your request and will reply within 48 hours.";
      submit.textContent = "Request received";
    } catch (error) {
      console.error("[lead-form]", error);
      status.dataset.state = "error";
      status.textContent =
        "Something went wrong. Please try again or email hello@your-domain.com.";
    } finally {
      setBusy(false);
      submit.disabled = form.classList.contains("is-sent");
    }
  });

  function setBusy(busy) {
    submit.toggleAttribute("data-busy", busy);
    submit.setAttribute("aria-busy", String(busy));
    submit.disabled = busy;
  }
}

function validate(field) {
  if (field.type === "checkbox" && field.required && !field.checked) {
    return "Please accept this to continue.";
  }
  if (field.required && !field.value.trim()) return "This field is required.";
  if (field.type === "email" && field.value && !field.checkValidity()) {
    return "Enter a valid email address.";
  }
  if (field.type === "tel" && field.value && field.value.replace(/\D/g, "").length < 7) {
    return "Enter a phone number we can reach you on.";
  }
  return "";
}

function setError(field, message) {
  const id = `${field.id || field.name}-error`;
  let output = document.getElementById(id);
  if (message) {
    if (!output) {
      output = document.createElement("span");
      output.id = id;
      output.className = "field-error";
      output.setAttribute("aria-live", "polite");
      field.insertAdjacentElement("afterend", output);
    }
    output.textContent = message;
    field.setAttribute("aria-invalid", "true");
    field.setAttribute("aria-describedby", id);
  } else if (output) {
    output.textContent = "";
    field.removeAttribute("aria-invalid");
    field.removeAttribute("aria-describedby");
  }
}
