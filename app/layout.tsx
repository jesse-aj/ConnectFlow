import type { Metadata, Viewport } from "next";
import "./globals.css";
import RegisterServiceWorker from "@/components/RegisterServiceWorker";

export const metadata: Metadata = {
  title: "ConnectFlow",
  description: "Follow up with new contacts.",
  appleWebApp: { capable: true, title: "ConnectFlow", statusBarStyle: "default" },
  icons: { apple: "/icons/apple-touch-icon.png" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#d41367",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full antialiased">
      {/* suppressHydrationWarning: browser extensions (e.g. Grammarly) add attributes to <body> */}
      <body suppressHydrationWarning className="min-h-dvh bg-white text-slate-900">
        {children}
        <RegisterServiceWorker />
      </body>
    </html>
  );
}
