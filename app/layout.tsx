import type { Metadata } from "next";
import { Inter, Bricolage_Grotesque } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingButtons from "@/components/layout/FloatingButtons";
import EntryPopup from "@/components/layout/EntryPopup";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.clyra.co.in'),
  title: {
    default: "Clyra - Where Vision Meets Execution",
    template: "%s | Clyra"
  },
  description:
    "Clyra is a software development agency based in Navi Mumbai, India. We build custom web apps, mobile apps, cloud infrastructure, AI integrations, and automation solutions that matter.",
  keywords: [
    "software development agency India",
    "web development Navi Mumbai",
    "app development Mumbai",
    "custom software development",
    "mobile app development India",
    "cloud infrastructure",
    "DevOps India",
    "automation agency",
    "AI integration",
    "SaaS development",
    "API development",
    "full-stack development",
    "Next.js development",
    "React development",
    "software consulting India",
    "digital transformation",
    "startup software agency",
    "Clyra",
    "clyra.co.in",
  ],
  authors: [{ name: "Clyra Team", url: "https://www.clyra.co.in" }],
  creator: "Clyra",
  publisher: "Clyra",
  category: "technology",
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.clyra.co.in",
    siteName: "Clyra",
    title: "Clyra - Where Vision Meets Execution",
    description: "Custom web & mobile apps, cloud infrastructure, automation, and AI solutions. Built by a collective of builders, thinkers, and makers.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Clyra - Software Development Agency",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@clyra",
    creator: "@clyra",
    title: "Clyra - Where Vision Meets Execution",
    description: "Custom web & mobile apps, cloud infrastructure, automation, and AI solutions.",
    images: [
      {
        url: "/og-image.png",
        alt: "Clyra - Software Development Agency",
      }
    ],
  },
  alternates: {
    canonical: "https://www.clyra.co.in",
  },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon.png', type: 'image/png', sizes: '512x512' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
    shortcut: [{ url: '/favicon.svg' }],
  },
  manifest: '/site.webmanifest',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Clyra",
    "url": "https://www.clyra.co.in",
    "logo": {
      "@type": "ImageObject",
      "url": "https://www.clyra.co.in/logo.png",
      "width": 512,
      "height": 512,
    },
    "description": "Software development agency specializing in custom web & mobile applications, cloud infrastructure, AI integrations, and automation solutions.",
    "foundingDate": "2024",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Navi Mumbai",
      "addressRegion": "Maharashtra",
      "addressCountry": "IN"
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "contactType": "Customer Service",
      "email": "support@clyra.co.in",
      "url": "https://www.clyra.co.in/contact"
    },
    "sameAs": [
      "https://twitter.com/clyra",
      "https://linkedin.com/company/clyra",
      "https://github.com/clyra"
    ]
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Clyra",
    "url": "https://www.clyra.co.in",
    "description": "Software development agency building custom web & mobile apps, cloud infrastructure, and AI solutions.",
    "inLanguage": "en-IN",
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://www.clyra.co.in/search?q={search_term_string}",
      "query-input": "required name=search_term_string"
    }
  };

  return (
    <html lang="en" className={`${inter.variable} ${display.variable}`}>
      <head>
        <link href="https://fonts.googleapis.com/css2?family=DM+Serif+Display&display=swap" rel="stylesheet"/>
        {/* SVG favicon = truly transparent, no white background */}
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="icon" type="image/png" href="/favicon.png" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#141210" />
        <meta name="msapplication-TileColor" content="#141210" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
      </head>
      <body className="antialiased">
        <Navbar />
        <EntryPopup />
        <main className="pt-0">{children}</main>
        <Footer />
        <FloatingButtons />
      </body>
    </html>
  );
}
