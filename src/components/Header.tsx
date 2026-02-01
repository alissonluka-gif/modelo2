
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
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-background/80 backdrop-blur-md border-b border-border py-3 shadow-sm"
          : "bg-transparent py-5"
      )}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        <Link href="/" className="text-xl md:text-2xl font-bold tracking-tighter text-primary">
          ESSÊNCIA VIP
        </Link>
        <nav className="flex items-center gap-4">
          <Button
            asChild
            className="bg-hero-gradient hover:opacity-90 text-white font-semibold transition-all shadow-md rounded-full px-6"
          >
            <Link href="#planos">Quero Acesso VIP</Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}
