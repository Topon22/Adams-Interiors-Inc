import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Adams Interiors Inc. | Premier Drywall Contractor in Anaheim, CA",
  description:
    "Adams Interiors Inc. — Anaheim's premier drywall contractor offering drywall installation, finishing, repair, texturing, and painting services for residential and commercial properties. 25+ years of experience.",
  keywords: [
    "drywall contractor",
    "Anaheim drywall",
    "drywall installation",
    "drywall repair",
    "interior construction",
    "texturing services",
    "painting services",
    "Adams Interiors",
    "commercial drywall",
    "residential drywall",
    "Orange County contractor",
  ],
  authors: [{ name: "Adams Interiors Inc." }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "Adams Interiors Inc. | Premier Drywall Contractor in Anaheim, CA",
    description:
      "Precision drywall and interior excellence. 25+ years serving Anaheim and Orange County.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Adams Interiors Inc. | Premier Drywall Contractor",
    description:
      "Precision drywall and interior excellence. 25+ years serving Anaheim and Orange County.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="scroll-smooth">
      <body
        className={`${inter.variable} ${playfair.variable} antialiased bg-background text-foreground font-sans`}
      >
        {children}
      </body>
    </html>
  );
}
