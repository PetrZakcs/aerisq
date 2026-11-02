"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// The App Router keeps the scroll position (or aligns the new page under the sticky header) when the
// shared layout stays mounted, so a click on another page could land mid-page. Start every page at the top,
// except when the link targets an anchor such as /#audit.
export default function ScrollToTop() {
  const pathname = usePathname();
  useEffect(() => {
    if (!window.location.hash) window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}
