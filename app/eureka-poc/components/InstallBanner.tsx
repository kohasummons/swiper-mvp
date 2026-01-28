"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

export default function InstallBanner() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [showBanner, setShowBanner] = useState(false);
  const [isInstalled, setIsInstalled] = useState(false);

  useEffect(() => {
    // Check if already installed (standalone mode)
    if (window.matchMedia("(display-mode: standalone)").matches) {
      setIsInstalled(true);
      return;
    }

    // Check if on iOS (no beforeinstallprompt support)
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
    
    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      setShowBanner(true);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstall);

    // For iOS, show manual install instructions
    if (isIOS && !window.matchMedia("(display-mode: standalone)").matches) {
      setShowBanner(true);
    }

    // Hide banner if app gets installed
    window.addEventListener("appinstalled", () => {
      setShowBanner(false);
      setIsInstalled(true);
    });

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstall);
    };
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;

    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;

    if (outcome === "accepted") {
      setShowBanner(false);
    }
    setDeferredPrompt(null);
  };

  const handleDismiss = () => {
    setShowBanner(false);
    // Remember dismissal for this session
    sessionStorage.setItem("installBannerDismissed", "true");
  };

  // Don't show if already installed or dismissed this session
  if (isInstalled) return null;
  if (typeof window !== "undefined" && sessionStorage.getItem("installBannerDismissed")) return null;

  const isIOS = typeof navigator !== "undefined" && /iPad|iPhone|iPod/.test(navigator.userAgent);

  return (
    <AnimatePresence>
      {showBanner && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="fixed top-[calc(3.5rem+env(safe-area-inset-top))] left-4 right-4 z-40"
        >
          <div className="rounded-2xl bg-white border border-gray-200 shadow-lg p-4">
            <div className="flex items-start gap-3">
              <div className="h-12 w-12 rounded-xl bg-gray-900 flex items-center justify-center text-2xl shrink-0">
                🎓
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-gray-900">Install Eureka</h3>
                <p className="text-sm text-gray-500 mt-0.5">
                  {isIOS
                    ? "Tap the share button, then \"Add to Home Screen\""
                    : "Add to your home screen for the best experience"}
                </p>
              </div>
              <button
                onClick={handleDismiss}
                className="shrink-0 rounded-full p-1 text-gray-400 hover:bg-gray-100"
              >
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            {!isIOS && deferredPrompt && (
              <button
                onClick={handleInstall}
                className="mt-3 w-full rounded-xl bg-gray-900 py-2.5 text-sm font-semibold text-white hover:bg-gray-800"
              >
                Install App
              </button>
            )}
            
            {isIOS && (
              <div className="mt-3 flex items-center justify-center gap-2 text-sm text-gray-500">
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                </svg>
                <span>Tap share, then &quot;Add to Home Screen&quot;</span>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
