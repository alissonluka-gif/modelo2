
"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function Hero() {
  const heroImage = PlaceHolderImages.find((img) => img.id === "hero-portrait")!;

  return (
    <section className="relative pt-32 pb-20 overflow-hidden bg-background">
      <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8 text-center lg:text-left order-2 lg:order-1">
          <div className="space-y-4">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight">
              Meu Lado <br />
              <span className="text-gradient">Secreto</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-lg mx-auto lg:mx-0 leading-relaxed">
              O que você não vê em nenhum outro lugar. Conteúdo exclusivo, ousado e sem censura. Liberte seus desejos mais profundos.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
            <Button
              asChild
              size="lg"
              className="bg-hero-gradient hover:opacity-90 text-white font-bold text-lg px-10 py-7 rounded-full transition-all shadow-xl hover:shadow-primary/20"
            >
              <Link href="#planos">Quero Acesso VIP</Link>
            </Button>
            <p className="text-sm text-muted-foreground font-medium italic">
              +1.200 membros ativos hoje
            </p>
          </div>
        </div>
        
        <div className="relative order-1 lg:order-2">
          <div className="absolute inset-0 bg-hero-gradient blur-[100px] opacity-20 -z-10 animate-pulse"></div>
          <div className="relative w-full max-w-md mx-auto aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover"
              quality={100}
              priority
              data-ai-hint={heroImage.imageHint}
            />
          </div>
          <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-lg border border-border hidden md:block">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold">VIP</div>
              <div>
                <p className="text-xs text-muted-foreground uppercase font-semibold">Atualizado</p>
                <p className="text-sm font-bold">Hoje às 10:30</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
