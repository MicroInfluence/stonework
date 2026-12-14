import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { COMPANY } from "@/config/company";
import { getSiteUrl } from "@/config/site";
import { SERVICES } from "@/data/services";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const siteUrl = getSiteUrl();

export const viewport: Viewport = {
  themeColor: "#1c1e24",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: COMPANY.shortName,
  title: {
    default: `${COMPANY.legalName} | Infrastructure, Supply & Empowerment`,
    template: `%s | ${COMPANY.legalName}`,
  },
  description: COMPANY.description,
  keywords: [
    "Stoneworks House Investment Limited",
    "RC 1102286",
    "Abuja construction company",
    "Kado District Abuja",
    "Construction of Roads Nigeria",
    "Construction of Buildings Nigeria",
    "Erosion Control Nigeria",
    "Supply of Medical Equipment Nigeria",
    "General Contracts Abuja",
    "Consultancy Nigeria",
    "Empowerment Programs Nigeria",
  ],
  authors: [{ name: COMPANY.legalName }],
  creator: COMPANY.legalName,
  publisher: COMPANY.legalName,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: siteUrl,
    siteName: COMPANY.legalName,
    title: `${COMPANY.legalName} | Infrastructure, Supply & Empowerment`,
    description: COMPANY.description,
    images: [
      {
        url: "/images/og-cover.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: `${COMPANY.legalName} — ${COMPANY.rcNumber} — Official Portal`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${COMPANY.legalName} | Infrastructure, Supply & Empowerment`,
    description: COMPANY.description,
    images: ["/images/og-cover.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "LocalBusiness"],
        name: COMPANY.legalName,
        alternateName: COMPANY.shortName,
        taxID: COMPANY.rcNumber,
        foundingDate: COMPANY.incorporatedIso,
        url: siteUrl,
        logo: `${siteUrl}/icon.png`,
        image: `${siteUrl}/images/og-cover.jpg`,
        description: COMPANY.description,
        email: COMPANY.primaryEmail,
        telephone: COMPANY.phones.map((p) => p.international),
        address: {
          "@type": "PostalAddress",
          streetAddress: COMPANY.streetAddress,
          addressLocality: `${COMPANY.district}, ${COMPANY.city}`,
          addressRegion: COMPANY.region,
          addressCountry: COMPANY.countryCode,
        },
        founder: COMPANY.directors.map((director) => ({
          "@type": "Person",
          name: director,
          nationality: "Nigerian",
        })),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Core Corporate Services",
          itemListElement: SERVICES.map((svc, idx) => ({
            "@type": "Offer",
            position: idx + 1,
            itemOffered: {
              "@type": "Service",
              name: svc.title,
              description: svc.shortDescription,
              url: `${siteUrl}/services/${svc.slug}`,
            },
          })),
        },
      },
      {
        "@type": "WebSite",
        name: COMPANY.legalName,
        url: siteUrl,
      },
    ],
  };

  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={plusJakarta.variable}
    >
      <body className="flex min-h-screen flex-col bg-canvas text-ink antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
