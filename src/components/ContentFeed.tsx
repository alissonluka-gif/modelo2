
"use client";

import Image from "next/image";
import { Lock } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function ContentFeed() {
  const publicImages = PlaceHolderImages.filter((img) => img.id.startsWith("gallery-"));
  const lockedImages = PlaceHolderImages.filter((img) => img.id.startsWith("locked-"));

  return (
    <section id="galeria" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-5xl font-bold">Uma prévia do paraíso</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Sinta um pouco do que te espera na área de membros. Novas fotos e vídeos postados diariamente.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {publicImages.map((image) => (
            <div key={image.id} className="group relative aspect-[3/4] rounded-3xl overflow-hidden shadow-lg border border-border">
              <Image
                src={image.imageUrl}
                alt={image.description}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                quality={100}
                data-ai-hint={image.imageHint}
              />
            </div>
          ))}
          
          {lockedImages.map((image) => (
            <div key={image.id} className="relative aspect-[3/4] rounded-3xl overflow-hidden shadow-lg border border-border">
              <Image
                src={image.imageUrl}
                alt={image.description}
                fill
                className="object-cover blur-md grayscale opacity-40"
                quality={100}
                data-ai-hint={image.imageHint}
              />
              <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center p-4 text-center">
                <div className="bg-primary p-3 rounded-full mb-3 shadow-xl">
                  <Lock className="h-6 w-6 text-white" />
                </div>
                <p className="text-white text-xs font-bold uppercase tracking-widest mb-1">Conteúdo</p>
                <p className="text-white font-bold">Exclusivo para VIPs</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Button
            asChild
            size="lg"
            className="bg-hero-gradient hover:opacity-90 text-white font-bold px-12 py-7 rounded-full transition-all shadow-xl"
          >
            <Link href="#planos">Liberar Todo o Conteúdo</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
