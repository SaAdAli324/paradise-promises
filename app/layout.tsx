import type { Metadata } from "next";
import { Suspense } from "react";
import {
  Cinzel,
  DM_Serif_Display,
  Geist_Mono,
  Inter,
  Manrope,
  Outfit,
  Playfair_Display,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { GatewayLaunchOverlay } from "@/components/ui/gateway-launch-overlay";
import { RouteProgressBar } from "@/components/ui/route-progress-bar";
import { RouteTransitionLoader } from "@/components/ui/route-transition-loader";
import { SkipLink } from "@/components/ui/skip-link";
import { ThemePreviewBar } from "@/components/ui/theme-preview-bar";
import { defaultBackgroundId } from "@/config/backgrounds";
import { defaultFontPairingId } from "@/config/fonts";
import { defaultPaletteId } from "@/config/palettes";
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

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
  preload: false,
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  preload: false,
});

const dmSerifDisplay = DM_Serif_Display({
  variable: "--font-dm-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
  preload: false,
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  preload: false,
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
  preload: false,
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
  cinzel.variable,
  manrope.variable,
  dmSerifDisplay.variable,
  inter.variable,
  outfit.variable,
  geistMono.variable,
].join(" ");

export const metadata: Metadata = {
  // TODO: add metadataBase once canonicalBaseUrl is set in config/site.ts.
  title: {
    default: siteConfig.brandName,
    template: `%s | ${siteConfig.brandName}`,
  },
  description:
    "Paradise Promises corporate platform connecting Paradise Formations, Paradise Promises Travels and Tours, and Shirka Daman Almaladh.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-palette={defaultPaletteId}
      data-font={defaultFontPairingId}
      data-gateway-bg={defaultBackgroundId}
      className={`${fontVariables} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-page text-ink transition-colors duration-[var(--duration-base)] motion-reduce:transition-none">
        <SkipLink />
        <Suspense fallback={null}>
          <RouteProgressBar />
          <GatewayLaunchOverlay />
          <RouteTransitionLoader />
        </Suspense>
        {children}
        <ThemePreviewBar />
      </body>
    </html>
  );
}
