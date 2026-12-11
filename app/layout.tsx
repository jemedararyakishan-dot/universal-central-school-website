import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import ChatAssistant from "@/components/ChatAssistant";
import IntroSplash from "@/components/IntroSplash";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import JsonLd from "@/components/JsonLd";
import { SCHOOL_NAME, SITE_URL, buildOrganizationJsonLd } from "@/lib/seo";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const googleVerificationToken = process.env.GOOGLE_SITE_VERIFICATION?.trim();

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbfbfa" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1b3d" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SCHOOL_NAME} | English Medium School in Mahabubnagar (Est. 1994)`,
    template: `%s | ${SCHOOL_NAME}`,
  },
  description:
    "Universal Central School (UCS) in Mahabubnagar, Telangana. Guiding 1,800+ young learners from Nursery to Grade VII in English Medium since 1994 across Mettugadda and Sri Rama Krishna Colony.",
  applicationName: SCHOOL_NAME,
  category: "education",
  alternates: {
    canonical: SITE_URL,
  },
  creator: SCHOOL_NAME,
  publisher: SCHOOL_NAME,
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
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/ucs-logo.png", sizes: "160x160", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    title: `${SCHOOL_NAME} | English Medium School in Mahabubnagar`,
    description:
      "Guiding young learners from Nursery to Grade VII in Mahabubnagar, Telangana since 1994.",
    url: SITE_URL,
    siteName: SCHOOL_NAME,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/school-og.jpg",
        width: 1200,
        height: 875,
        alt: "Universal Central School campus in Mahabubnagar, Telangana",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SCHOOL_NAME} | English Medium School in Mahabubnagar`,
    description:
      "Guiding young learners from Nursery to Grade VII in Mahabubnagar, Telangana since 1994.",
    images: ["/school-og.jpg"],
  },
  ...(googleVerificationToken
    ? {
        verification: {
          google: googleVerificationToken,
        },
      }
    : {}),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <link
          rel="alternate"
          type="text/plain"
          href={`${SITE_URL}/llms.txt`}
          title="Universal Central School LLMs.txt"
        />
        <link
          rel="alternate"
          type="text/plain"
          href={`${SITE_URL}/llms-full.txt`}
          title="Universal Central School Complete GEO Reference"
        />
        <JsonLd data={buildOrganizationJsonLd()} />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var stored = localStorage.getItem('ucs-theme');
                  var theme = stored ? stored : 'light';
                  document.documentElement.setAttribute('data-theme', theme);
                  if (theme === 'dark') {
                    document.documentElement.classList.add('dark');
                  } else {
                    document.documentElement.classList.remove('dark');
                  }
                  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
                  var seen = sessionStorage.getItem('ucs-intro-seen');
                  if (!seen && !reduced) {
                    document.documentElement.setAttribute('data-ucs-intro', 'active');
                    setTimeout(function() {
                      document.documentElement.removeAttribute('data-ucs-intro');
                    }, 2600);
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-[var(--ucs-bg-page)] text-[var(--ucs-text-primary)] transition-colors duration-300">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[#D4A853] focus:px-5 focus:py-2.5 focus:text-xs focus:font-bold focus:text-[#0B1733] focus:shadow-lg focus:outline-none"
        >
          Skip to main content
        </a>
        <ThemeProvider>
          <IntroSplash />
          {children}
          <ChatAssistant />
        </ThemeProvider>
        <GoogleAnalytics />
      </body>
    </html>
  );
}
