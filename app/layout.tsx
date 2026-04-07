import type { Metadata } from "next";
import { Battambang, Geist_Mono, Lato } from "next/font/google";
import "./globals.css";
import "leaflet/dist/leaflet.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const battambang = Battambang({
  variable: "--font-battambang",
  subsets: ["khmer", "latin"],
  weight: ["100", "300", "400", "700", "900"],
});

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["100", "300", "400", "700", "900"],
  style: ["normal", "italic"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://ccymcr.org';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "CCYMCR - Cambodia Children and Young People Movement for Child Rights",
    template: "%s | CCYMCR",
  },
  description: "Cambodia Children and Young People Movement for Child Rights (CCYMCR) is a leading NGO empowering children and youth in Cambodia through education, advocacy, and child protection programs. Join us in creating lasting change.",
  keywords: [
    "CCYMCR",
    "Cambodia children rights",
    "child rights Cambodia",
    "youth empowerment Cambodia",
    "child protection Cambodia",
    "NGO Cambodia",
    "children NGO",
    "youth movement Cambodia",
    "child advocacy",
    "education Cambodia",
    "volunteer Cambodia",
    "donate to children",
    "child welfare Cambodia",
    "youth development",
    "human rights Cambodia",
  ],
  authors: [{ name: "CCYMCR" }],
  creator: "CCYMCR",
  publisher: "CCYMCR",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["km_KH"],
    url: siteUrl,
    siteName: "CCYMCR - Cambodia Children and Young People Movement for Child Rights",
    title: "CCYMCR - Empowering Children and Youth in Cambodia",
    description: "Cambodia Children and Young People Movement for Child Rights (CCYMCR) is a leading NGO empowering children and youth in Cambodia through education, advocacy, and child protection programs.",
    images: [
      {
        url: `${siteUrl}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "CCYMCR - Cambodia Children and Young People Movement for Child Rights",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CCYMCR - Empowering Children and Youth in Cambodia",
    description: "Cambodia Children and Young People Movement for Child Rights (CCYMCR) is a leading NGO empowering children and youth in Cambodia through education, advocacy, and child protection programs.",
    images: [`${siteUrl}/og-image.jpg`],
    creator: "@CCYMCR",
  },
  facebook: {
    appId: process.env.NEXT_PUBLIC_FACEBOOK_APP_ID,
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION,
    yandex: process.env.NEXT_PUBLIC_YANDEX_VERIFICATION,
  },
  alternates: {
    canonical: siteUrl,
    languages: {
      'en-US': siteUrl,
      'km-KH': `${siteUrl}/km`,
    },
  },
  icons: {
    icon: '/ccymcr.ico',
  },
  category: "Non-Profit Organization",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "NGO",
    "name": "Cambodia Children and Young People Movement for Child Rights",
    "alternateName": "CCYMCR",
    "url": siteUrl,
    "logo": `${siteUrl}/logo.png`,
    "description": "Cambodia Children and Young People Movement for Child Rights (CCYMCR) is a leading NGO empowering children and youth in Cambodia through education, advocacy, and child protection programs.",
    "areaServed": {
      "@type": "Country",
      "name": "Cambodia"
    },
    "foundingDate": "2010",
    "keywords": "child rights, youth empowerment, education, child protection, Cambodia NGO",
    "sameAs": [
      "https://www.facebook.com/CCYMCR/"
    ],
    "contactPoint": {
      "@type": "ContactPoint",
      "contactType": "Customer Service",
      "email": "info@ccymcr.org"
    },
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "Cambodia",
      "addressRegion": "Phnom Penh"
    }
  };

  return (
    <html
      lang="en"
      className={`${battambang.variable} ${lato.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
