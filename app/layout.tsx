import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

// Font configurations...

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // පහත පේළිය වෙනස් කරන්න (suppressHydrationWarning එකතු කරන්න)
    <html lang="en" suppressHydrationWarning>
      <body className={`antialiased`}>
        {children}
      </body>
    </html>
  );
}