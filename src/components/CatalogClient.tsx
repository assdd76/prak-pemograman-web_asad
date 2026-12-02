// File: src/components/CatalogClient.tsx
"use client";

import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { Cpu, Gamepad2, HardDrive, MemoryStick, Monitor, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { AnimatedCard } from "@/components/aceternity/AnimatedCard";
import { laptops, tierInfo, type Tier } from "@/data/laptops";

type Filter = "all" | Tier;

// Kelas Tailwind ditulis lengkap agar terbaca oleh Tailwind
const tierStyle: Record<Tier, { badge: string; bar: string; border: string }> = {
  friendly: {
    badge: "border-emerald-500/40 text-emerald-300 bg-emerald-500/10",
    bar: "bg-emerald-400",
    border: "hover:border-emerald-500/50",
  },
  mainstream: {
    badge: "border-sky-500/40 text-sky-300 bg-sky-500/10",
    bar: "bg-sky-400",
    border: "hover:border-sky-500/50",
  },
  advanced: {
    badge: "border-violet-500/40 text-violet-300 bg-violet-500/10",
    bar: "bg-violet-400",
    border: "hover:border-violet-500/50",
  },
  expert: {
    badge: "border-rose-500/40 text-rose-300 bg-rose-500/10",
    bar: "bg-rose-400",
    border: "hover:border-rose-500/50",
  },
};

const formatRupiah = (n: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(n);

const filters: { value: Filter; label: string }[] = [
  { value: "all", label: "Semua" },
  { value: "friendly", label: tierInfo.friendly.label },
  { value: "mainstream", label: tierInfo.mainstream.label },
  { value: "advanced", label: tierInfo.advanced.label },
  { value: "expert", label: tierInfo.expert.label },
];

export function CatalogClient() {
  const [active, setActive] = useState<Filter>("all");

  // Urutkan dari termurah ke termahal, lalu saring sesuai tingkatan
  const list = useMemo(() => {
    const sorted = [...laptops].sort((a, b) => a.price - b.price);
    return active === "all" ? sorted : sorted.filter((l) => l.tier === active);
  }, [active]);

  return (
    <section id="katalog" className="space-y-6">
      <div className="space-y-2">
        <h2 className="text-2xl font-bold text-slate-100">Katalog Laptop Gaming</h2>
        <p className="text-sm text-slate-400">
          {active === "all"
            ? "Diurutkan dari yang paling ramah kantong sampai yang paling gahar."
            : `${tierInfo[active].label} (${tierInfo[active].range}): ${tierInfo[active].desc}`}
        </p>
      </div>

      {/* Filter tingkatan */}
      <div className="flex flex-wrap gap-2">
        {filters.map((f) => (
          <Button
            key={f.value}
            size="sm"
            variant="outline"
            onClick={() => setActive(f.value)}
            className={
              active === f.value
                ? "border-sky-500 bg-sky-500 text-slate-950 hover:bg-sky-400 hover:text-slate-950"
                : "border-slate-700 bg-slate-900/50 text-slate-200 hover:bg-slate-800 hover:text-slate-100"
            }
          >
            {f.label}
          </Button>
        ))}
      </div>

      {/* Grid kartu laptop */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {list.map((item, idx) => {
          const style = tierStyle[item.tier];
          return (
            <AnimatedCard key={`${active}-${item.id}`} delay={idx * 0.06}>
              <Card
                className={`bg-slate-900/70 border-slate-800 text-slate-100 h-full flex flex-col justify-between transition-colors ${style.border}`}
              >
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <div className="w-10 h-10 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center">
                      <Gamepad2 className="w-5 h-5 text-sky-400" />
                    </div>
                    <Badge variant="outline" className={style.badge}>
                      {tierInfo[item.tier].label}
                    </Badge>
                  </div>
                  <CardTitle className="text-lg">{item.name}</CardTitle>
                  <CardDescription className="text-slate-400 text-sm">
                    {item.tagline}
                  </CardDescription>
                </CardHeader>

                <CardContent className="space-y-4">
                  <ul className="space-y-1.5 text-sm text-slate-300">
                    <li className="flex items-center gap-2"><Cpu className="w-4 h-4 text-slate-500 shrink-0" />{item.cpu}</li>
                    <li className="flex items-center gap-2"><Zap className="w-4 h-4 text-slate-500 shrink-0" />{item.gpu}</li>
                    <li className="flex items-center gap-2"><MemoryStick className="w-4 h-4 text-slate-500 shrink-0" />{item.ram}</li>
                    <li className="flex items-center gap-2"><HardDrive className="w-4 h-4 text-slate-500 shrink-0" />{item.storage}</li>
                    <li className="flex items-center gap-2"><Monitor className="w-4 h-4 text-slate-500 shrink-0" />{item.display}</li>
                  </ul>

                  {/* Bar skor performa */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs text-slate-400">
                      <span>Tingkat performa</span>
                      <span>{item.power}/100</span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                      <motion.div
                        className={`h-full rounded-full ${style.bar}`}
                        initial={{ width: 0 }}
                        animate={{ width: `${item.power}%` }}
                        transition={{ duration: 0.8, delay: 0.2 + idx * 0.06 }}
                      />
                    </div>
                  </div>
                </CardContent>

                <CardFooter className="flex items-center justify-between border-t border-slate-800 pt-4">
                  <div>
                    <p className="text-xs text-slate-500">Estimasi harga</p>
                    <p className="font-bold text-slate-50">{formatRupiah(item.price)}</p>
                  </div>
                  <Button size="sm" className="bg-sky-500 hover:bg-sky-600 text-slate-950 font-semibold">
                    Detail
                  </Button>
                </CardFooter>
              </Card>
            </AnimatedCard>
          );
        })}
      </div>

      <p className="text-xs text-slate-500">
        * Konfigurasi dan harga bersifat contoh/perkiraan untuk keperluan tugas. Cek toko resmi untuk harga terbaru.
      </p>
    </section>
  );
}
