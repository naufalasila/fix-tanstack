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
  title: "TanStack Query Workshop",
  description:
    "Starter template untuk hands-on workshop TanStack Query dengan Next.js",
};

// TODO: Bungkus aplikasi dengan QueryClientProvider di layout
// Langkah-langkah:
// 1. Buat file baru `app/providers.tsx` dengan "use client"
// 2. Di dalam file tersebut, buat QueryClient dan bungkus children dengan QueryClientProvider
// 3. Import dan gunakan Providers component di layout ini untuk membungkus {children}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
