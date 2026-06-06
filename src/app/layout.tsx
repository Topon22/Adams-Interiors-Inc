import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Adams Interiors Inc. | Premier Drywall Contractor in Anaheim, CA",
  description:
    "Professional drywall installation, repair, texturing, painting & interior construction in Anaheim & Orange County. 25+ years experience. Free estimates. Call (714) 630-3037.",
  keywords: [
    "drywall contractor Anaheim",
    "drywall installation Orange County",
    "drywall repair Anaheim CA",
    "interior construction Anaheim",
    "drywall texturing services",
    "painting contractor Anaheim",
    "commercial drywall Anaheim",
    "residential drywall repair",
    "Adams Interiors Inc",
    "drywall finishing Anaheim",
  ],
  authors: [{ name: "Adams Interiors Inc." }],
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "Adams Interiors Inc. | Premier Drywall Contractor in Anaheim, CA",
    description:
      "Professional drywall installation, repair, texturing, painting & interior construction. 25+ years experience. Free estimates.",
    url: "https://adamsinteriors.com",
    siteName: "Adams Interiors Inc.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Adams Interiors Inc. | Drywall Contractor Anaheim",
    description:
      "Professional drywall installation, repair, texturing, painting & interior construction. Call (714) 630-3037.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${playfair.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
