"use client";

import { useEffect } from "react";

/** Loads the DOM behaviour modules once, after hydration. */
let booted = false;

export default function Boot() {
  useEffect(() => {
    if (booted) return;
    booted = true;
    import("../src/js/main.js");
  }, []);

  return null;
}
