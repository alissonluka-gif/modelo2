
"use client";

import Image from "next/image";
import { Lock, Eye } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function ContentFeed() {
  const publicImages = PlaceHolderImages.filter((img) => img.id.startsWith("gallery-"));
  const lockedImages = PlaceHolderImages.filter((img) => img.id.startsWith("locked-"));

  return (
    <section id="galeria" className="py-32 bg-background relative border-y border-white/5">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-end justify-between mb-20 gap-8">
          <div className="space-y-4 max-w-2xl">
            <h2 className="text-4xl md:text-6xl font-bold font-serif leading-tight">Crônicas <span className="text-gold italic">Visuais</span></h2>
            <p className="text-muted-foreground font-light text-lg">
              Fragmentos de uma vida privada, capturados com a estética do cinema noir e a sofisticação da alta costura.
            </p>
          </div>
          <div className="bg-card p-6 border border-white/5 inline-block">
            <p className="text-[10px] uppercase tracking-[0.3em] text-primary font-bold mb-2">Próxima Revelação</p>
            <p className="text-2xl font-serif font-bold tracking-widest text-foreground">14:22:05</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {publicImages.map((image) => (
            <div key={image.id} className="group relative aspect-[3/4] overflow-hidden bg-black border border-white/5 hover:border-primary/50 transition-colors duration-500">
              <Image
                src={image.imageUrl}
                alt={image.description}
                fill
                className="object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                quality={100}
                data-ai-hint={image.imageHint}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60"></div>
              <div className="absolute bottom-6 left-6 flex items-center gap-2">
                <div className="h-px w-8 bg-primary"></div>
                <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-white">Visualização Liberada</span>
              </div>
            </div>
          ))}
          
          {lockedImages.map((image) => (
            <div key={image.id} className="relative aspect-[3/4] overflow-hidden bg-black border border-white/5">
              <Image
                src={image.imageUrl}
                alt={image.description}
                fill
                className="object-cover blur-[30px] opacity-20"
                quality={100}
                data-ai-hint={image.imageHint}
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center bg-black/40">
                <div className="mb-6 border border-primary/30 p-4 rounded-full">
                  <Lock className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-serif font-bold mb-2 tracking-wide">Área Restrita</h3>
                <p className="text-xs text-muted-foreground uppercase tracking-widest leading-relaxed">
                  Conteúdo disponível apenas para assinantes do Círculo de Elite
                </p>
                <Button variant="link" className="mt-4 text-primary uppercase text-[10px] tracking-[0.2em] font-bold hover:no-underline hover:text-white transition-colors">
                  Desbloquear <Eye className="ml-2 h-3 w-3" />
                </Button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-24 text-center">
          <Button
            asChild
            size="lg"
            className="bg-transparent border-2 border-primary text-primary hover:bg-primary hover:text-black font-bold px-16 py-8 rounded-none transition-all uppercase tracking-[0.2em]"
          >
            <Link href="#planos">Explorar o Acervo Completo</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
