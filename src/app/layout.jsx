import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "./navbar";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/toaster";
import { Footer } from "@/components/Footer";
import { BackToTop } from "@/components/BackToTop";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata = {
  title: {
    default: "Andrei Marin — Software Engineer",
    template: "%s | Andrei Marin",
  },
  description:
    "Product-minded software engineer building web, native mobile, and fintech products. Creator of Sliver for Galaxy Z Flip.",
  metadataBase: new URL("https://andreimar.in"),
  openGraph: {
    title: "Andrei Marin — Software Engineer",
    description:
      "Product-minded software engineer working across web, native mobile, and fintech.",
    url: "https://andreimar.in",
    siteName: "Andrei Marin",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning className="overflow-x-clip">
      <head>
        <link
          rel="preconnect"
          href="https://skillicons.dev"
          crossOrigin="anonymous"
        />
        <link rel="dns-prefetch" href="https://skillicons.dev" />
      </head>
      <body className={`${inter.variable} font-sans`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <BackToTop />
          <div className="relative min-h-screen flex flex-col pb-[calc(4.75rem+env(safe-area-inset-bottom))] sm:pb-0">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
          <Toaster />
        </ThemeProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
