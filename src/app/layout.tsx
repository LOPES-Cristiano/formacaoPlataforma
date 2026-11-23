import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { Header } from "@/components/Header";
import { MobileBottomNav } from "@/components/MobileBottomNav";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Formação Dev — Trilhas Práticas de Programação",
  description:
    "Aprenda Java 25, JavaScript, HTML5, CSS3 e Web na prática com playground interativo, quizzes, XP e resoluções da comunidade.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light dark",
};

const THEME_INIT_SCRIPT = `(function(){try{var m=document.cookie.match(/(?:^|;\\s*)lopes_theme=(light|dark|system)(?:;|$)/);var c=m?m[1]:null;var s=c||localStorage.getItem("theme");if(c)try{localStorage.setItem("theme",c);}catch(e){}var d=s==="dark"||((!s||s==="system")&&window.matchMedia("(prefers-color-scheme: dark)").matches);var el=document.documentElement;el.classList.toggle("dark",d);el.style.colorScheme=d?"dark":"light";var meta=document.querySelector('meta[name="color-scheme"]');if(meta)meta.setAttribute("content",(!s||s==="system")?"light dark":s);}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-dvh flex flex-col bg-background text-foreground antialiased">
        <Providers>
          <Header />
          <div className="flex-1 flex flex-col">{children}</div>
          <SiteFooter />
          <MobileBottomNav />
        </Providers>
      </body>
    </html>
  );
}
