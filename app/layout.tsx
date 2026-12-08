import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import ChatAssistant from "@/components/ChatAssistant";
import IntroSplash from "@/components/IntroSplash";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Universal Central School",
  description:
    "Universal Central School — Mahabubnagar, Telangana. Guiding young learners from Nursery to Grade VII since 1994.",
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
        <ThemeProvider>
          <IntroSplash />
          {children}
          <ChatAssistant />
        </ThemeProvider>
      </body>
    </html>
  );
}
