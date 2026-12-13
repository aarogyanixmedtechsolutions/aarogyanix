import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/layout/SmoothScrollProvider";
import { QuoteProvider } from "@/components/products/QuoteDrawer";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const rajdhani = localFont({
  src: "../assets/Rajdhani-Regular.ttf",
  variable: "--font-rajdhani",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AarogyaNIX MedTech Solutions | Critical Care, OT, NICU & Monitoring",
  description:
    "Premium hospital medical equipment portfolio spanning ICU Ventilators, Anesthesia Workstations, Surgical Lights, OT Tables, NICU Incubators & Warmers, Patient Monitors, ECGs & Defibrillators.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${rajdhani.variable} antialiased`}
      >
        <QuoteProvider>
          <SmoothScrollProvider>
            <div className="flex min-h-screen flex-col">
              <Navbar />
              <main className="flex-1">{children}</main>
              <Footer />
            </div>
          </SmoothScrollProvider>
        </QuoteProvider>
      </body>
    </html>
  );
}
