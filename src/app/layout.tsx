// The root App Router layout wraps every page, so the legacy pages/_document
// font warning does not apply here.
/* eslint-disable @next/next/no-page-custom-font */
import type { Metadata, Viewport } from "next";
import "./globals.css";
import "../astryx-themes";
import { AppShell } from "@astryxdesign/core/AppShell";
import { Theme } from "@astryxdesign/core/theme";
import { MobileTabBar } from "@/components/MobileTabBar";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { GreenListProvider } from "@/lib/store";
import { defaultThemeSlug, themes, themeModes } from "../astryx-themes";

export const metadata: Metadata = {
  title: {
    default: "GreenList — give it away, sell it cheap, or swap it",
    template: "%s · GreenList",
  },
  description:
    "A neighborhood board for the stuff you're done with. Give it away, sell it cheap, or swap it with someone nearby in Baguio.",
};

export const viewport: Viewport = {
  themeColor: "#0E4B36",
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-theme="light">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@75..125,400..900&family=Public+Sans:ital,wght@0,400..800;1,400..700&display=swap"
        />
      </head>
      <body>
        <Theme
          theme={themes[defaultThemeSlug]}
          mode={themeModes[defaultThemeSlug] ?? "light"}
        >
          <GreenListProvider>
            <AppShell
              height="auto"
              variant="section"
              contentPadding={0}
              mobileNav={false}
              topNav={<SiteHeader />}
            >
              {children}
            </AppShell>
            <SiteFooter />
            <MobileTabBar />
          </GreenListProvider>
        </Theme>
      </body>
    </html>
  );
}
