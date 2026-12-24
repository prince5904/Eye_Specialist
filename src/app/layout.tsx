import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import { VisionComfortProvider } from "@/components/accessibility/VisionComfortProvider";
import { VisionComfortToolbar } from "@/components/accessibility/VisionComfortToolbar";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { AIConciergeWidget } from "@/components/concierge/AIConciergeWidget";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: {
    default: "Aurea Ocular Institute — Precision Ophthalmology & Vision Care",
    template: "%s | Aurea Ocular Institute",
  },
  description:
    "Next-generation ophthalmology institute combining Swiss clinical precision, interactive 3D ocular diagnostics, AI patient triage, and seamless appointment care.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-text-scale="100"
      data-contrast="standard"
      data-reduced-motion="false"
      className={`${cormorant.variable} ${jakarta.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-canvas text-ink">
        <VisionComfortProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded bg-indigo px-4 py-2 text-sm font-medium text-ink-inverse"
          >
            Skip to main content
          </a>
          <VisionComfortToolbar />
          <SiteHeader />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <SiteFooter />
          <AIConciergeWidget />
        </VisionComfortProvider>
      </body>
    </html>
  );
}
