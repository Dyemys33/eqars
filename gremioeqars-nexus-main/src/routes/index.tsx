import { createFileRoute } from "@tanstack/react-router";
import { InteractiveBackground } from "@/components/InteractiveBackground";
import { ThemeToggle } from "@/components/ThemeToggle";
import { AdminGate } from "@/components/AdminGate";
import { Hero } from "@/components/Hero";
import { Sobre } from "@/components/Sobre";
import { Mudancas } from "@/components/Mudancas";
import { Sugestoes } from "@/components/Sugestoes";
import { Toaster } from "@/components/ui/sonner";
import logo from "@/assets/logo-vdr.jpg";
import { useState } from "react";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Grêmio Estudantil EQARS — Voz que resiste" },
      { name: "description", content: "Site oficial do Grêmio Estudantil do EQARS. Mudanças, sugestões e a força da comunidade estudantil." },
    ],
  }),
});

function Index() {
  const [, force] = useState(0);
  return (
    <>
      <InteractiveBackground />
      <Toaster position="bottom-right" />

      <header className="fixed top-0 inset-x-0 z-50 px-6 py-4">
        <nav className="max-w-7xl mx-auto flex items-center justify-between glass rounded-full px-4 py-2">
          <a href="#top" className="flex items-center gap-2 font-display font-bold">
            <img src={logo} alt="" className="h-8 w-8 rounded-full object-cover" />
            <span className="hidden sm:inline">VDR · EQARS</span>
          </a>
          <div className="hidden md:flex items-center gap-6 text-sm text-muted-foreground">
            <a href="#sobre" className="hover:text-foreground transition">Sobre</a>
            <a href="#mudancas" className="hover:text-foreground transition">Mudanças</a>
            <a href="#sugestoes" className="hover:text-foreground transition">Sugestões</a>
          </div>
          <div className="flex items-center gap-1.5">
            <ThemeToggle />
            <AdminGate onChange={() => force((n) => n + 1)} />
          </div>
        </nav>
      </header>

      <main id="top" className="pt-24">
        <Hero />
        <Sobre />
        <Mudancas />
        <Sugestoes />
      </main>

      <footer className="border-t border-border/50 py-10 px-6 text-center text-sm text-muted-foreground">
        <img src={logo} alt="" className="h-12 w-12 rounded-full object-cover mx-auto mb-3 opacity-80" />
        <p>Grêmio Estudantil EQARS · Feito com punho fechado.</p>
        <p className="text-xs mt-1 opacity-60">@gremioestudantil_eqars</p>
      </footer>
    </>
  );
}
