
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
      {/* Elementos Decorativos de Luxo */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 blur-[150px] rounded-full -translate-y-1/2 translate-x-1/2"></div>
      
      <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-10 text-center lg:text-left order-2 lg:order-1">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/5 text-primary text-[10px] uppercase tracking-[0.3em] font-bold">
              <Crown className="h-3 w-3" /> Membro de Elite
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-[0.9] font-serif">
              O Lado <br />
              <span className="text-gold italic">Oculto</span> do Luxo
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-lg mx-auto lg:mx-0 leading-relaxed font-light">
              Uma curadoria de momentos íntimos e produções cinematográficas que você não encontrará em nenhum outro lugar do mundo.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-6 justify-center lg:justify-start">
            <Button
              asChild
              size="lg"
              className="bg-luxury-gradient hover:opacity-90 text-black font-black text-lg px-12 py-8 rounded-none transition-all shadow-[0_10px_40px_rgba(191,149,63,0.3)] uppercase"
            >
              <Link href="#planos">Obter Acesso de Elite</Link>
            </Button>
            <div className="text-left">
              <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1">Status do Círculo</p>
              <p className="text-sm font-bold text-primary">84 vagas restantes este mês</p>
            </div>
          </div>
        </div>
        
        <div className="relative order-1 lg:order-2">
          <div className="relative w-full max-w-md mx-auto aspect-[4/5] overflow-hidden shadow-[0_0_80px_rgba(0,0,0,0.5)]">
            {/* Overlay Gradient para profundidade */}
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10"></div>
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover scale-105"
              quality={100}
              priority
              data-ai-hint={heroImage.imageHint}
            />
          </div>
          {/* Badge flutuante minimalista */}
          <div className="absolute top-10 -right-4 bg-background/80 backdrop-blur-md p-6 border border-white/10 hidden md:block z-20">
            <p className="text-4xl font-serif font-bold text-gold">4K</p>
            <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Qualidade Cinema</p>
          </div>
        </div>
      </div>
    </section>
  );
}
