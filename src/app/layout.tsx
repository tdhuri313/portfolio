import type { Metadata } from "next";
import { IntroScript } from "@/components/intro/IntroScript";
import { LayerProvider } from "@/components/layers/LayerProvider";
import { LayerSheets } from "@/components/layers/LayerSheets";
import { LayerTabs } from "@/components/layers/LayerTabs";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { CursorMode } from "@/components/pencil/CursorMode";
import { fontVariables } from "./fonts";
import "@/styles/tokens.css";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: {
    default: "tanvi dhuri — built in layers",
    template: "%s — tanvi dhuri",
  },
  description:
    "Product designer, PM and engineer. I design products, shape what gets built, and get into the code when it helps.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // data-scroll-behavior lets Next.js turn smooth scrolling off during route changes,
    // so new pages start at the top instantly instead of animating there
    // suppressHydrationWarning: the intro script sets <html data-intro> before React loads
    <html
      lang="en"
      className={fontVariables}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body>
        {/* first in the body: it has to run before the wordmark paints (it only acts on "/") */}
        <IntroScript />
        <CursorMode />
        <a href="#main" className="skip-link">
          skip to content
        </a>
        <LayerProvider>
          <SiteHeader />
          <main id="main" tabIndex={-1}>
            {children}
          </main>
          <SiteFooter />
          {/* after the page in DOM order, so tabs come last in the tab sequence */}
          <LayerSheets />
          <LayerTabs />
        </LayerProvider>
      </body>
    </html>
  );
}
