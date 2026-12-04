/** Small DOM helpers shared by the page modules. */
export const $ = (id) => document.getElementById(id);
export const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

export const reducedMotion =
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Build a set of toggle buttons from a list of labels.
 * Keeps `aria-pressed` in sync and selects the first option.
 */
export function createTabs(box, keys, onChange) {
  keys.forEach((key, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = key;
    button.setAttribute("aria-pressed", "false");
    button.addEventListener("click", () => {
      Array.from(box.children).forEach((child) => {
        child.setAttribute("aria-pressed", String(child === button));
      });
      onChange(key);
    });
    box.appendChild(button);
    if (!index) button.click();
  });
}

/** Clamp a number between min and max. */
export const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
