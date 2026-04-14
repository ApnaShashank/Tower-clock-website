import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tower Clock - Time Never Stops",
  description: "An interactive journey through time with the iconic tower clock",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full" suppressHydrationWarning>{children}</body>
    </html>
  );
}
