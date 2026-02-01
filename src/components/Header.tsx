
"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        isScrolled
          ? "bg-background/90 backdrop-blur-xl border-b border-white/5 py-4 shadow-2xl"
          : "bg-transparent py-6"
      )}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        <Link href="/" className="text-2xl md:text-3xl font-black tracking-[0.2em] text-white uppercase">
          ESSÊNCIA VIP
        </Link>
        <nav className="flex items-center gap-6">
          <Link href="#galeria" className="hidden md:block text-[10px] uppercase tracking-[0.3em] font-black hover:text-white/70 transition-colors">Galeria</Link>
          <Button
            asChild
            className="bg-white hover:bg-white/90 text-black font-black transition-all shadow-xl rounded-none px-8 h-12 uppercase tracking-tighter"
          >
            <Link href="#planos">Assinar Agora</Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}
