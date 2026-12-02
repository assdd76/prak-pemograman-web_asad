// File: src/app/page.tsx
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Spotlight } from "@/components/aceternity/Spotlight";
import { CatalogClient } from "@/components/CatalogClient";
import { Flame, Gamepad2 } from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 relative overflow-hidden selection:bg-sky-500/30">
      <Spotlight className="-top-40 left-0 md:left-60 md:-top-20" fill="#38bdf8" />

      {/* Navbar */}
      <header className="relative z-10 border-b border-slate-800/80 bg-slate-950/60 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-lg tracking-tight">
            <Gamepad2 className="w-5 h-5 text-sky-400" />
            <span>GameBook<span className="text-sky-400">.laptop</span></span>
          </div>
          <Button asChild variant="outline" size="sm" className="border-slate-700 bg-slate-900 text-slate-200 hover:bg-slate-800">
            <a href="#katalog">Lihat Katalog</a>
          </Button>
        </div>
      </header>

      <main className="relative z-10 max-w-6xl mx-auto px-6 py-20 space-y-20">
        {/* Hero */}
        <section className="text-center max-w-2xl mx-auto space-y-6">
          <Badge variant="outline" className="border-sky-500/40 text-sky-300 bg-sky-500/10">
            <Flame className="w-3 h-3 mr-1" />
            Dari pemula sampai expert
          </Badge>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-b from-white to-slate-400 bg-clip-text text-transparent">
            Temukan Laptop Gaming yang Pas untuk Kantong dan Gaya Mainmu
          </h1>
          <p className="text-slate-400 text-base md:text-lg leading-relaxed">
            Katalog laptop gaming dari tingkat Friendly yang terjangkau sampai Expert dengan spek paling gahar.
          </p>
        </section>

        <CatalogClient />
      </main>

      <footer className="relative z-10 border-t border-slate-800/80 py-6 text-center text-xs text-slate-500">
        Tugas Modul 9 – Praktikum Pemrograman Web · Next.js 16, shadcn/ui, Motion, Lucide
      </footer>
    </div>
  );
}
