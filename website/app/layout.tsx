import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SmoothScroll } from "@/components/smooth-scroll";
import { Providers } from "./providers";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "StackForge — Generate Your Perfect Dev Stack",
    template: "%s | StackForge",
  },
  description:
    "StackForge helps developers choose a tech stack, generate the latest setup commands, and launch projects faster with one intelligent flow. Compatible, version-aware, and CLI-ready.",
  keywords: [
    "tech stack generator",
    "project scaffold",
    "developer tools",
    "nextjs boilerplate",
    "stack compatibility",
    "command generator",
    "CLI bootstrap",
  ],
  authors: [{ name: "StackForge" }],
  creator: "StackForge",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "StackForge — Generate Your Perfect Dev Stack",
    description:
      "Generate complete, compatibility-checked project setup commands in seconds.",
    siteName: "StackForge",
  },
  twitter: {
    card: "summary_large_image",
    title: "StackForge — Generate Your Perfect Dev Stack",
    description:
      "Generate complete, compatibility-checked project setup commands in seconds.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-background text-foreground flex flex-col">
        <SmoothScroll />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
