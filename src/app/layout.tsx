import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { CommandPalette } from "@/components/command-palette";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { LanguageProvider } from "@/components/language-provider";
import { IntroSequence, MotionProvider, PageTransition } from "@/components/motion-primitives";
import { OrganicAmbient } from "@/components/organic-ambient";
import { SoundProvider } from "@/components/sound-provider";
import "./globals.css";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://jesrig.dev"),
  title: {
    default: "Jesrig Pineda — Software Engineer | Integrations, Automation & Applied AI",
    template: "%s | Jesrig Pineda",
  },
  description:
    "Software Engineer especializado en backend, integraciones, automatización, cloud e IA aplicada para resolver problemas reales de negocio. Disponible remoto desde México.",
  applicationName: "Jesrig Pineda Portfolio",
  authors: [{ name: "Jesrig Pineda", url: "https://github.com/JesrigPineda" }],
  creator: "Jesrig Pineda",
  publisher: "Jesrig Pineda",
  keywords: [
    "Jesrig Pineda",
    "Software Engineer",
    "Integration Engineer",
    "Automation Engineer",
    "Backend Engineer",
    "Applied AI",
    "API integrations",
    "Cloud automation",
    "Shopify integrations",
    "Firebase",
    "AWS",
    "Node.js",
    "TypeScript",
  ],
  openGraph: {
    title: "Jesrig Pineda — Software Engineer | Integrations, Automation & Applied AI",
    description:
      "Software Engineer especializado en backend, integraciones, automatización, cloud e IA aplicada.",
    url: "https://jesrig.dev/",
    siteName: "Jesrig Pineda",
    locale: "es_MX",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Jesrig Pineda — Software Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jesrig Pineda — Software Engineer | Integrations, Automation & Applied AI",
    description:
      "Software Engineer especializado en backend, integraciones, automatización, cloud e IA aplicada.",
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "technology",
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbfbf9" },
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${geistSans.variable} ${geistMono.variable} scroll-smooth`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                var theme = localStorage.getItem("jesrig-theme");
                var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
                var shouldUseDark = theme ? theme === "dark" : prefersDark;
                document.documentElement.classList.toggle("dark", shouldUseDark);
                document.documentElement.style.colorScheme = shouldUseDark ? "dark" : "light";
              } catch (_) {}
            `,
          }}
        />
      </head>
      <body>
        <LanguageProvider>
          <SoundProvider>
            <MotionProvider>
              <OrganicAmbient />
              <IntroSequence />
              <CommandPalette />
              <Header />
              <PageTransition>{children}</PageTransition>
              <div className="page-shell">
                <Footer />
              </div>
            </MotionProvider>
          </SoundProvider>
        </LanguageProvider>
        <Analytics />
      </body>
    </html>
  );
}
