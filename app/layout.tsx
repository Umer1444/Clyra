import type { Metadata } from "next";
import { Inter } from "next/font/google";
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

export const metadata: Metadata = {
  metadataBase: new URL('https://clyra.com'),
  title: {
    default: "Clyra - Where Vision Meets Execution",
    template: "%s | Clyra"
  },
  description:
    "Clyra is a collective of builders, thinkers, and makers dedicated to building software that matters. Custom web & mobile apps, cloud infrastructure, automation, and more.",
  keywords: [
    "software development",
    "web development",
    "app development",
    "mobile app development",
    "cloud infrastructure",
    "DevOps",
    "automation",
    "AI integration",
    "custom software",
    "Clyra",
    "Navi Mumbai",
    "Mumbai",
    "India",
    "startup",
    "agency",
    "software consulting",
    "digital transformation",
    "SaaS development",
    "API development",
    "full-stack development"
  ],
  authors: [{ name: "Clyra Team" }],
  creator: "Clyra",
  publisher: "Clyra",
  robots: {
    index: true,
    follow: true,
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
    locale: "en_US",
    url: "https://clyra.com",
    siteName: "Clyra",
    title: "Clyra - Where Vision Meets Execution",
    description: "We bring together a collective of builders, thinkers, and makers dedicated to building software that matters.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Clyra - Software Development Agency",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Clyra - Where Vision Meets Execution",
    description: "We bring together a collective of builders, thinkers, and makers dedicated to building software that matters.",
    images: ["/og-image.png"],
    creator: "@clyra",
  },
  alternates: {
    canonical: "https://clyra.com",
  },
  verification: {
    google: "your-google-verification-code",
  },
  icons: {
    icon: [
      { url: '/favicon.png', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
    shortcut: '/favicon.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Structured Data (JSON-LD)
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Clyra",
    "url": "https://clyra.com",
    "logo": "https://clyra.com/logo.png",
    "description": "Software development agency specializing in custom web & mobile applications, cloud infrastructure, and automation solutions.",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Navi Mumbai",
      "addressRegion": "Maharashtra",
      "addressCountry": "IN"
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "contactType": "Customer Service",
      "email": "hello@clyra.com",
      "url": "https://clyra.com/contact"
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
    "url": "https://clyra.com",
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://clyra.com/search?q={search_term_string}",
      "query-input": "required name=search_term_string"
    }
  };

  return (
    <html lang="en" className={inter.variable}>
      <head>
        <link href="https://fonts.googleapis.com/css2?family=DM+Serif+Display&display=swap" rel="stylesheet"/>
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
