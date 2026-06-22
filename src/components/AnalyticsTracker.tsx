"use client";

import { useEffect, useRef, Suspense } from "react";
import { usePathname } from "next/navigation";

function Tracker() {
  const pathname = usePathname();
  const lastTrackedPath = useRef<string | null>(null);

  useEffect(() => {
    // Skip tracking administrative console pages or API endpoints
    if (!pathname || pathname.startsWith("/admin") || pathname.startsWith("/api")) {
      return;
    }

    const currentPath = pathname;
    if (lastTrackedPath.current === currentPath) return;
    lastTrackedPath.current = currentPath;

    let visitorId = "";
    try {
      visitorId = localStorage.getItem("ss_visitor_id") || "";
      if (!visitorId) {
        visitorId = crypto.randomUUID();
        localStorage.setItem("ss_visitor_id", visitorId);
      }
    } catch {
      // Fallback in case localStorage is disabled or throw errors (e.g. private browsing mode)
      try {
        visitorId = "temp_" + Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
      } catch {
        visitorId = "temp_fallback_id";
      }
    }

    fetch("/api/analytics/visit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        page_path: currentPath,
        visitor_id: visitorId,
        referrer: typeof document !== "undefined" ? document.referrer || "" : "",
      }),
    }).catch((err) => {
      console.error("Error logging visit:", err);
    });
  }, [pathname]);

  return null;
}

export default function AnalyticsTracker() {
  return (
    <Suspense fallback={null}>
      <Tracker />
    </Suspense>
  );
}
