import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const title = "Colorado Springs Health Collective | Closed";
const description =
  "Colorado Springs Health Collective has closed and is no longer seeing patients. Contact us by email for medical records.";

export const metadata: Metadata = {
  title: { default: title, template: "%s | Colorado Springs Health Collective" },
  description,
  metadataBase: new URL("https://coshealthcollective.com"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://coshealthcollective.com",
    siteName: "Colorado Springs Health Collective",
    title,
    description,
  },
  twitter: { card: "summary", title, description },
  verification: {
    google: "i4Mnpoloin41x71ScMA9UG1ijvh9sJhliTsW4Tv0_Sw",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  interactiveWidget: "resizes-content",
  // The site is always dark — force browser UA surfaces (scrollbars, form
  // controls, pre-paint canvas) and the mobile toolbar to match, regardless of
  // the visitor's OS setting.
  colorScheme: "dark",
  themeColor: "#101a25",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
