
"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Crown } from "lucide-react";

export function Hero() {
  const heroImage = PlaceHolderImages.find((img) => img.id === "hero-portrait")!;

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-background">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/5 blur-[150px] rounded-full -translate-y-1/2 translate-x-1/2"></div>
      
      <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-10 text-center lg:text-left order-2 lg:order-1">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/20 bg-white/5 text-white text-[10px] uppercase tracking-[0.3em] font-black">
              <Crown className="h-3 w-3" /> Membro de Elite
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-[0.9] uppercase">
              O Lado <br />
              <span className="text-white/30">Oculto</span> do Luxo
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-lg mx-auto lg:mx-0 leading-relaxed font-light">
              Uma curadoria de momentos íntimos e produções cinematográficas que você não encontrará em nenhum outro lugar do mundo.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-6 justify-center lg:justify-start">
            <Button
              asChild
              size="lg"
              className="bg-white hover:bg-white/90 text-black font-black text-lg px-12 py-8 rounded-none transition-all shadow-[0_10px_40px_rgba(255,255,255,0.1)] uppercase"
            >
              <Link href="#planos">Obter Acesso de Elite</Link>
            </Button>
            <div className="text-left">
              <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1">Status do Círculo</p>
              <p className="text-sm font-black text-white uppercase tracking-tighter">84 vagas restantes este mês</p>
            </div>
          </div>
        </div>
        
        <div className="relative order-1 lg:order-2">
          <div className="relative w-full max-w-md mx-auto aspect-[4/5] overflow-hidden shadow-[0_0_80px_rgba(0,0,0,0.5)] border border-white/5 bg-muted">
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover scale-100 z-0"
              quality={100}
              priority
              data-ai-hint={heroImage.imageHint}
              unoptimized
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent z-10"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
