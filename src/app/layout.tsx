import type { Metadata } from "next";
import "./globals.css";
import PopupNotificationHost from "@/components/PopupNotificationHost";

export const metadata: Metadata = {
  title: "JANGKAR | Jember Geographic Information System",
  description: "Jember Geographic Information System",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
        />
      </head>
      <body>{children}<PopupNotificationHost /></body>
    </html>
  );
}
