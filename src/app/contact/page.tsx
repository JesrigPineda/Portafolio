import type { Metadata } from "next";
import { ContactPage } from "@/components/contact-page";

export const metadata: Metadata = {
  title: "Contacto",
  description: "Contacto directo con Jesrig Pineda — disponible remoto desde México para backend, integraciones, automatización e IA aplicada.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contacto | Jesrig Pineda",
    description: "Disponible remoto desde México para backend, integraciones, automatización e IA aplicada.",
    url: "/contact",
    siteName: "Jesrig Pineda",
    locale: "es_MX",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Jesrig Pineda — Contacto" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contacto | Jesrig Pineda",
    description: "Disponible remoto desde México para backend, integraciones, automatización e IA aplicada.",
    images: ["/opengraph-image"],
  },
};

export default function ContactRoute() {
  return <ContactPage />;
}
