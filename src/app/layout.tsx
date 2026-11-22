import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import { Providers } from "@/components/providers";
import { SupportWidget } from "@/components/chat/support-widget";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

export const viewport: Viewport = {
  themeColor: "#1B2D78",
};

export const metadata: Metadata = {
  title: { default: "urRoute — Book your bus, earn every ride", template: "%s | urRoute" },
  description: "Search buses across 200+ routes, book in seconds, and earn operator-exclusive loyalty rewards on every trip.",
  manifest: "/manifest.json",
  icons: {
    icon: "/icon.svg",
    apple: "/apple-touch-icon.svg",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preload" href="/route-coimbatore-isha.webp" as="image" type="image/webp" />
        <link rel="preload" href="/route-mysore-palace.webp" as="image" type="image/webp" />
        <link rel="preload" href="/route-madurai-meenakshi.webp" as="image" type="image/webp" />
      </head>
      <body className={`${geist.variable} font-sans antialiased`}>
        <Providers>
          {children}
          <Toaster richColors position="top-right" />
        </Providers>
        <SupportWidget />
      </body>
    </html>
  );
}
