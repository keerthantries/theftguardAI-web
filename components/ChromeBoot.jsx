"use client";

import { useEffect } from "react";

/** Loads the shared header behaviour on non-home pages. */
export default function ChromeBoot() {
  useEffect(() => {
    import("../src/js/modules/header.js").catch(() => {});
    import("../src/js/modules/nav.js").catch(() => {});
  }, []);

  return null;
}
