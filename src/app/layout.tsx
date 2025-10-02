import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { ClientProviders } from "@/providers/app-providers";
import "./globals.css";

/**
 * FONT CONFIGURATION
 *
 * Loading fonts with Next.js font optimization
 * This prevents layout shift and improves performance
 */
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mono",
});

/**
 * METADATA CONFIGURATION
 *
 * This is crucial for SEO and social sharing
 * Next.js uses this to generate meta tags
 */
export const metadata: Metadata = {
  title: {
    default: "Karthik Balachandar | Senior Software Engineer",
    template: "%s | Karthik Balachandar", // For nested pages
  },
  description:
    "Senior Software Engineer with 8 years of experience specializing in Next.js, React, and modern web technologies. Building scalable web applications and crafting exceptional user experiences.",
  keywords: [
    "Karthik Balachandar",
    "Senior Software Engineer",
    "Frontend Developer",
    "Next.js Developer",
    "React Developer",
    "Chennai",
    "Tamil Nadu",
    "Full Stack Developer",
    "Web Developer",
    "JavaScript",
    "TypeScript",
  ],
  authors: [
    {
      name: "Karthik Balachandar",
      url: "https://github.com/karthikbalachandar",
    },
  ],
  creator: "Karthik Balachandar",
  publisher: "Karthik Balachandar",

  /**
   * Open Graph tags for social media sharing
   * This controls how your site appears when shared
   */
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://karthikbalachandar.com",
    siteName: "Karthik Balachandar Portfolio",
    title: "Karthik Balachandar | Senior Software Engineer",
    description:
      "Senior Software Engineer with expertise in Next.js, React, and modern web technologies.",
    images: [
      {
        url: "/og-image.png", // We'll create this later
        width: 1200,
        height: 630,
        alt: "Karthik Balachandar - Senior Software Engineer",
      },
    ],
  },

  /**
   * Twitter Card tags
   * Controls how your site appears on Twitter/X
   */
  twitter: {
    card: "summary_large_image",
    title: "Karthik Balachandar | Senior Software Engineer",
    description:
      "Senior Software Engineer with expertise in Next.js, React, and modern web technologies.",
    creator: "@karthikb", // Replace with your Twitter handle
    images: ["/og-image.png"],
  },

  /**
   * Robots directives for search engines
   */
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

  /**
   * Verification tags for search consoles
   * Add these after setting up search console
   */
  verification: {
    // google: 'your-google-verification-code',
    // yandex: 'your-yandex-verification-code',
    // bing: 'your-bing-verification-code',
  },

  /**
   * Other important meta tags
   */
  category: "technology",
  alternates: {
    canonical: "https://karthikbalachandar.com",
  },
};

/**
 * VIEWPORT CONFIGURATION
 *
 * Controls how the site behaves on mobile devices
 */
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};

/**
 * JSON-LD STRUCTURED DATA
 *
 * Helps search engines understand your content
 * Shows rich snippets in search results
 */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Karthik Balachandar",
  jobTitle: "Senior Software Engineer",
  url: "https://karthikbalachandar.com",
  sameAs: [
    "https://github.com/karthikbalachandar",
    "https://linkedin.com/in/karthikbalachandar",
    "https://twitter.com/karthikb",
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Chennai",
    addressRegion: "Tamil Nadu",
    addressCountry: "IN",
  },
  email: "caarthik180@gmail.com",
  telephone: "+919952999775",
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "S.A. Engineering College",
  },
  knowsAbout: [
    "Next.js",
    "React",
    "TypeScript",
    "JavaScript",
    "Frontend Development",
    "Web Development",
    "Software Engineering",
  ],
};

/**
 * ROOT LAYOUT COMPONENT
 *
 * This wraps every page in your application
 * Order of elements matters for performance
 */
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning // Prevents hydration warnings for theme
      className={`${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        {/* Preconnect to external domains for performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />

        {/* Favicon set - we'll create these */}
        <link rel="icon" type="image/x-icon" href="/favicon.ico" />
        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href="/favicon-16x16.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href="/favicon-32x32.png"
        />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />

        {/* Structured Data for SEO */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        {/* Additional meta tags for PWA support */}
        <meta name="application-name" content="Karthik Balachandar Portfolio" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="Karthik B" />
        <meta name="format-detection" content="telephone=no" />
        <meta name="mobile-web-app-capable" content="yes" />
      </head>

      <body
        className={`${inter.className} antialiased min-h-screen`}
        suppressHydrationWarning
      >
        {/* Skip to content link for accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-blue-500 text-white px-4 py-2 rounded-md z-50"
        >
          Skip to content
        </a>

        {/* All providers wrap the app */}
        <ClientProviders>
          {/* Main content with semantic HTML */}
          <div className="relative flex min-h-screen flex-col">{children}</div>
        </ClientProviders>

        {/* 
          Analytics scripts would go here
          Example: Google Analytics, Vercel Analytics
        */}
      </body>
    </html>
  );
}
