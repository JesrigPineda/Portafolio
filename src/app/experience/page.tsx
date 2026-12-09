import type { Metadata } from "next";
import { ExperiencePage } from "@/components/experience-page";

export const metadata: Metadata = {
  title: "Experiencia",
  description:
    "Trayectoria profesional de Jesrig Pineda en backend, integraciones, automatización cloud, certificaciones y stack técnico.",
  alternates: { canonical: "/experience" },
  openGraph: {
    title: "Experiencia | Jesrig Pineda",
    description: "Trayectoria profesional, stack técnico, educación y certificaciones verificadas.",
    url: "/experience",
    siteName: "Jesrig Pineda",
    locale: "es_MX",
    type: "profile",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Jesrig Pineda — Experiencia" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Experiencia | Jesrig Pineda",
    description: "Trayectoria profesional, stack técnico, educación y certificaciones verificadas.",
    images: ["/opengraph-image"],
  },
};

export default function ExperienceRoute() {
  return <ExperiencePage />;
}
