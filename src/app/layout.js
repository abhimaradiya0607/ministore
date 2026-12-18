import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL("https://example.com"),
  title: {
    default: "MiniStore | Simple Product Management",
    template: "%s | MiniStore",
  },
  description:
    "Explore MiniStore, a simple product management platform. Browse products, discover categories, and find products at competitive prices.",

  keywords: [
    "MiniStore",
    "online store",
    "product management",
    "browse products",
    "product catalog",
  ],

  applicationName: "MiniStore",

  openGraph: {
    title: "MiniStore | Simple Product Management",
    description:
      "Explore products and discover different categories with MiniStore.",
    siteName: "MiniStore",
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary",
    title: "MiniStore | Simple Product Management",
    description:
      "Explore products and discover different categories with MiniStore.",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
