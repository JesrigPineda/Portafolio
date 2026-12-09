import type { Metadata } from "next";
import { ArticlesPage } from "@/components/articles-page";

export const metadata: Metadata = {
  title: "Artículos",
  description: "Notas técnicas en preparación sobre backend, webhooks, integraciones e IA aplicada.",
  robots: { index: false, follow: true },
};

export default function ArticlesRoute() {
  return <ArticlesPage />;
}
