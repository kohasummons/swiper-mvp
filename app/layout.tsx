import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Swipe Cards",
  description: "Tinder-style swipe cards PWA",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Swipe",
  },
  formatDetection: {
    telephone: false,
  },
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/icons/icon-72.png", sizes: "72x72", type: "image/png" },
      { url: "/icons/icon-96.png", sizes: "96x96", type: "image/png" },
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  minimumScale: 1,
  userScalable: false,
  viewportFit: "cover" as const,
};

// Service Worker registration
const registerSWScript = `
if ('serviceWorker' in navigator) {
  window.addEventListener('load', function() {
    navigator.serviceWorker.register('/sw.js').then(function(registration) {
      console.log('SW registered:', registration.scope);
    }).catch(function(error) {
      console.log('SW registration failed:', error);
    });
  });
}
`;

// Script to prevent edge swipes at the earliest possible moment
const preventEdgeSwipeScript = `
(function() {
  var threshold = Math.max(20, window.innerWidth * 0.1);
  
  document.addEventListener('touchstart', function(e) {
    var touch = e.touches[0];
    if (touch.clientX < threshold || touch.clientX > window.innerWidth - threshold) {
      e.preventDefault();
    }
  }, { passive: false });
  
  document.addEventListener('touchmove', function(e) {
    if (e.touches.length === 1) {
      var touch = e.touches[0];
      if (touch.clientX < threshold || touch.clientX > window.innerWidth - threshold) {
        e.preventDefault();
      }
    }
  }, { passive: false });
  
  // Prevent pinch zoom
  document.addEventListener('gesturestart', function(e) {
    e.preventDefault();
  }, { passive: false });
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Prevent edge swipe navigation - must run ASAP */}
        <script dangerouslySetInnerHTML={{ __html: preventEdgeSwipeScript }} />
        
        {/* Register Service Worker */}
        <script dangerouslySetInnerHTML={{ __html: registerSWScript }} />
        
        {/* iOS PWA meta tags */}
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="mobile-web-app-capable" content="yes" />
        
        {/* Apple touch icon */}
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        
        {/* Disable format detection */}
        <meta name="format-detection" content="telephone=no" />
        
        {/* Theme color for browser chrome */}
        <meta name="theme-color" content="#7c3aed" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
