"use client";

import { useEffect } from "react";
import EurekaSplashScreen from "./components/EurekaSplashScreen";

export default function EurekaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    // Override the global fixed positioning for this route
    const html = document.documentElement;
    const body = document.body;
    
    // Store original styles
    const originalHtmlStyle = html.style.cssText;
    const originalBodyStyle = body.style.cssText;
    
    // Override to allow scrolling
    html.style.position = "static";
    html.style.overflow = "auto";
    html.style.height = "auto";
    body.style.position = "static";
    body.style.overflow = "auto";
    body.style.height = "auto";
    
    return () => {
      // Restore on unmount
      html.style.cssText = originalHtmlStyle;
      body.style.cssText = originalBodyStyle;
    };
  }, []);

  // Force refresh when service worker updates
  useEffect(() => {
    if ("serviceWorker" in navigator) {
      const handleControllerChange = () => {
        window.location.reload();
      };

      navigator.serviceWorker.addEventListener("controllerchange", handleControllerChange);

      return () => {
        navigator.serviceWorker.removeEventListener("controllerchange", handleControllerChange);
      };
    }
  }, []);

  return (
    <EurekaSplashScreen minDuration={2000}>
      {children}
    </EurekaSplashScreen>
  );
}
