import type { Metadata } from "next";
import "./globals.css";
import { PageTransition, PageVideoBackdrop } from "@/components/PageVideoBackdrop";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: {
    default: "MetaMate — Our Journey | CHAOS.EXE",
    template: "%s | MetaMate",
  },
  description:
    "How CHAOS.EXE questioned the product demo problem, investigated the market, and engineered MetaMate — an AI demo agent that knows when to bring a human in.",
  icons: {
    icon: "/brand/chaos-logo.jpg",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-bg-primary text-text-primary font-sans selection:bg-accent-primary/30 selection:text-text-primary">
        <PageVideoBackdrop />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-accent-primary focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-bg-primary"
        >
          Skip to main content
        </a>
        <div className="relative z-10 flex min-h-screen flex-col">
          <SiteHeader />
          <main id="main-content" className="flex flex-1 flex-col">
            <PageTransition>{children}</PageTransition>
          </main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
