import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  buildPlaygroundAppJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Playground Livre Online (Java 25, JS, HTML/CSS, Bash)",
  description:
    "Escreva e execute código Java 25, JavaScript (Node.js), HTML5/CSS3/JS e Bash/Linux diretamente no navegador, sem instalar nada.",
  path: "/playground",
  keywords: [
    "playground online",
    "compilador Java online",
    "editor JavaScript online",
    "terminal Bash online",
    "sandbox HTML CSS JS",
  ],
});

export default function PlaygroundLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={[
          buildPlaygroundAppJsonLd(),
          buildBreadcrumbJsonLd([
            { name: "Início", path: "/" },
            { name: "Playground Livre", path: "/playground" },
          ]),
        ]}
      />
      {children}
    </>
  );
}
