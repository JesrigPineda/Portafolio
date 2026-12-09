import type { Metadata } from "next";
import { ProjectsIndex } from "@/components/projects-index";

export const metadata: Metadata = {
  title: "Proyectos",
  description: "Prototipos técnicos públicos en backend, integraciones, observabilidad e IA aplicada de Jesrig Pineda.",
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "Proyectos | Jesrig Pineda",
    description: "Prototipos técnicos públicos en backend, integraciones, observabilidad e IA aplicada.",
    url: "/projects",
    siteName: "Jesrig Pineda",
    locale: "es_MX",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Jesrig Pineda — Proyectos" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Proyectos | Jesrig Pineda",
    description: "Prototipos técnicos públicos en backend, integraciones, observabilidad e IA aplicada.",
    images: ["/opengraph-image"],
  },
};

export default function ProjectsPage() {
  return <ProjectsIndex />;
}
