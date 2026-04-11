import type { Metadata } from "next";
import { Battambang, Geist_Mono, Lato } from "next/font/google";
import "./globals.css";
import "leaflet/dist/leaflet.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { createClient } from "@/lib/supabase/server";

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

async function getSiteMetadata() {
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from('site_metadata')
      .select('*')
      .limit(1)
      .single();
    return data;
  } catch {
    return null;
  }
}

export async function generateMetadata(): Promise<Metadata> {
  const data = await getSiteMetadata();

  const title = data?.site_title || 'CCYMCR - Cambodia Children and Young People Movement for Child Rights';
  const titleTemplate = data?.site_title_template || '%s | CCYMCR';
  const description = data?.site_description || 'Cambodia Children and Young People Movement for Child Rights (CCYMCR) is a leading NGO empowering children and youth in Cambodia through education, advocacy, and child protection programs. Join us in creating lasting change.';
  const keywords: string[] = data?.keywords || [
    "CCYMCR", "Cambodia children rights", "child rights Cambodia",
    "youth empowerment Cambodia", "child protection Cambodia", "NGO Cambodia",
    "children NGO", "youth movement Cambodia", "child advocacy",
    "education Cambodia", "volunteer Cambodia", "donate to children",
    "child welfare Cambodia", "youth development", "human rights Cambodia",
  ];
  const ogTitle = data?.og_title || 'CCYMCR - Empowering Children and Youth in Cambodia';
  const ogDescription = data?.og_description || 'Cambodia Children and Young People Movement for Child Rights (CCYMCR) is a leading NGO empowering children and youth in Cambodia through education, advocacy, and child protection programs.';
  const ogImage = data?.og_image || '/og-image.jpg';
  const twitterTitle = data?.twitter_title || 'CCYMCR - Empowering Children and Youth in Cambodia';
  const twitterDescription = data?.twitter_description || 'Cambodia Children and Young People Movement for Child Rights (CCYMCR) is a leading NGO empowering children and youth in Cambodia through education, advocacy, and child protection programs.';
  const twitterCreator = data?.twitter_creator || '@CCYMCR';

  const ogImageUrl = ogImage.startsWith('http') ? ogImage : `${siteUrl}${ogImage}`;

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: title,
      template: titleTemplate,
    },
    description,
    keywords,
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
      siteName: title,
      title: ogTitle,
      description: ogDescription,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: twitterTitle,
      description: twitterDescription,
      images: [ogImageUrl],
      creator: twitterCreator,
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
      icon: '/favicon.ico',
    },
    category: "Non-Profit Organization",
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const data = await getSiteMetadata();

  const orgName = data?.org_name || 'Cambodia Children and Young People Movement for Child Rights';
  const orgAlternateName = data?.org_alternate_name || 'CCYMCR';
  const orgDescription = data?.org_description || 'Cambodia Children and Young People Movement for Child Rights (CCYMCR) is a leading NGO empowering children and youth in Cambodia through education, advocacy, and child protection programs.';
  const orgLogo = data?.org_logo || '/logo.png';
  const orgFoundingDate = data?.org_founding_date || '2010';
  const orgEmail = data?.org_email || 'info@ccymcr.org';
  const orgAddressCountry = data?.org_address_country || 'Cambodia';
  const orgAddressRegion = data?.org_address_region || 'Phnom Penh';
  const orgFacebookUrl = data?.org_facebook_url || 'https://www.facebook.com/CCYMCR/';

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "NGO",
    "name": orgName,
    "alternateName": orgAlternateName,
    "url": siteUrl,
    "logo": orgLogo.startsWith('http') ? orgLogo : `${siteUrl}${orgLogo}`,
    "description": orgDescription,
    "areaServed": {
      "@type": "Country",
      "name": orgAddressCountry
    },
    "foundingDate": orgFoundingDate,
    "keywords": "child rights, youth empowerment, education, child protection, Cambodia NGO",
    "sameAs": [
      orgFacebookUrl
    ],
    "contactPoint": {
      "@type": "ContactPoint",
      "contactType": "Customer Service",
      "email": orgEmail
    },
    "address": {
      "@type": "PostalAddress",
      "addressCountry": orgAddressCountry,
      "addressRegion": orgAddressRegion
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
