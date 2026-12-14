import type { Metadata } from "next";
import { Suspense } from "react";
import {
  Geist_Mono,
  Playfair_Display,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { RouteProgressBar } from "@/components/ui/route-progress-bar";
import { RouteTransitionLoader } from "@/components/ui/route-transition-loader";
import { SkipLink } from "@/components/ui/skip-link";
import { siteConfig } from "@/config/site";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-code",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

const fontVariables = [
  plusJakartaSans.variable,
  playfairDisplay.variable,
  geistMono.variable,
].join(" ");

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.canonicalBaseUrl),
  title: {
    default: siteConfig.groupName,
    template: `%s | ${siteConfig.groupName}`,
  },
  description:
    "Paradise Promises corporate platform connecting Paradise Formations, Paradise Promises Travels and Tours, and Shirka Daman Almaladh.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icons/icon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: [{ url: "/favicon.ico" }],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${fontVariables} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-page text-ink transition-colors duration-[var(--duration-base)] motion-reduce:transition-none">
        <SkipLink />
        <Suspense fallback={null}>
          <RouteProgressBar />
          <RouteTransitionLoader />
        </Suspense>
        {children}
      </body>
    </html>
  );
}
