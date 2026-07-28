import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Preloader } from "@/components/Preloader";
import { ScrollProgress } from "@/components/ScrollProgress";
import { BackToTop } from "@/components/BackToTop";
import { site } from "@/lib/site";

const display = localFont({
  src: [
    {
      path: "./fonts/cormorant-garamond-latin.woff2",
      weight: "400 700",
      style: "normal",
    },
    {
      path: "./fonts/cormorant-garamond-latin-italic.woff2",
      weight: "400 700",
      style: "italic",
    },
  ],
  variable: "--font-display",
  display: "swap",
});

const sans = localFont({
  src: "./fonts/manrope-latin.woff2",
  weight: "400 700",
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Jakhotia Group – Manufacturer of PP Woven Sacks.",
    template: "%s – Jakhotia Group",
  },
  description: "Manufacturer of PP Woven Sacks.",
  keywords: [
    "PP woven sacks", "PP woven sacks manufacturer", "Jakhotia Group",
    "packaging", "cement bags", "fertilizer bags", "Hyderabad", "Sedam", "Peddapalli",
  ],
  authors: [{ name: "Jakhotia Group" }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    title: "Jakhotia Group – Manufacturer of PP Woven Sacks.",
    description: "Manufacturer of PP Woven Sacks.",
    url: site.url,
    siteName: site.name,
    images: [{ url: "/images/business/woven-sacks.jpg", width: 1024, height: 513 }],
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "Jakhotia Group", description: "Manufacturer of PP Woven Sacks." },
  robots: { index: true, follow: true },
  icons: { icon: site.logo },
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Jakhotia Group",
  url: site.url,
  logo: `${site.url}${site.logo}`,
  email: site.email,
  description: "Manufacturer of PP Woven Sacks.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "3-6-314, 2nd Floor, Jakhotia Arcade, Basheerbagh",
    addressLocality: "Hyderabad",
    postalCode: "500 029",
    addressCountry: "IN",
  },
  telephone: "+91-40-23441966",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
        <Preloader />
        <ScrollProgress />
        <Header />
        <main>{children}</main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
