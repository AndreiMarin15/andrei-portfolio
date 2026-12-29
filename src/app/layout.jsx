import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { Navbar } from "./navbar";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/toaster";
import { Footer } from "@/components/Footer";
import { BackToTop } from "@/components/BackToTop";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-display", display: "swap" });

export const metadata = {
  title: {
    default: "Andrei Marin — Software Engineer",
    template: "%s | Andrei Marin",
  },
  description:
    "Product-minded software engineer building web, native mobile, and fintech products. Creator of Sliver for Galaxy Z Flip.",
  metadataBase: new URL("https://andreimar.in"),
  icons: { icon: [{url:"/icon.svg", type:"image/svg+xml"}] },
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
      <body className={`${inter.variable} ${manrope.variable} font-sans`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <BackToTop />
          <a className="skip-link" href="#main-content">Skip to content</a>
          <div className="relative min-h-screen flex flex-col pb-[calc(4.5rem+env(safe-area-inset-bottom))] sm:pb-0">
            <Navbar />
            <main id="main-content" className="flex-1">{children}</main>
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
