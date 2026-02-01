
"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PixPaymentDialog } from "@/components/PixPaymentDialog";
import { cn } from "@/lib/utils";

const plans = [
  {
    name: "Mensal",
    price: "R$ 49,90",
    period: "/ mês",
    description: "Ideal para experimentar.",
    benefits: [
      "Acesso completo ao feed",
      "Chat direto comigo",
      "Conteúdo em 4K",
      "Cancelamento a qualquer hora",
    ],
    popular: false,
  },
  {
    name: "Trimestral",
    price: "R$ 119,70",
    period: "/ 3 meses",
    description: "O melhor custo-benefício.",
    benefits: [
      "Todos os benefícios do mensal",
      "Vídeo exclusivo de boas-vindas",
      "Prioridade no chat",
      "Acesso antecipado a fotos",
    ],
    popular: true,
  },
  {
    name: "Anual",
    price: "R$ 399,90",
    period: "/ ano",
    description: "A experiência definitiva.",
    benefits: [
      "Todos os benefícios do trimestral",
      "Presente especial no seu aniversário",
      "Participação em votações de temas",
      "2 meses grátis (desconto real)",
    ],
    popular: false,
  },
];

export function SubscriptionPlans() {
  const [selectedPlan, setSelectedPlan] = useState<{ name: string; price: string } | null>(null);

  return (
    <section id="planos" className="py-24 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-5xl font-bold">Torne-se Membro VIP</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Escolha o plano que melhor se adapta aos seus desejos e comece a explorar meu conteúdo exclusivo agora mesmo.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan) => (
            <Card
              key={plan.name}
              className={cn(
                "relative flex flex-col transition-all duration-300 border-2 rounded-3xl overflow-hidden backdrop-blur-sm bg-background/60",
                plan.popular ? "border-primary shadow-2xl scale-105 z-10" : "border-border shadow-md hover:border-primary/50"
              )}
            >
              {plan.popular && (
                <div className="absolute top-0 right-0 bg-primary text-white text-[10px] font-bold uppercase tracking-widest px-4 py-1.5 rounded-bl-2xl">
                  Mais Popular
                </div>
              )}
              <CardHeader>
                <CardTitle className="text-2xl font-bold">{plan.name}</CardTitle>
                <CardDescription>{plan.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1 space-y-6">
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-black">{plan.price}</span>
                  <span className="text-muted-foreground text-sm font-medium">{plan.period}</span>
                </div>
                <ul className="space-y-3">
                  {plan.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-2 text-sm">
                      <div className="mt-1 h-4 w-4 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                        <Check className="h-2.5 w-2.5 text-primary" />
                      </div>
                      <span className="text-muted-foreground font-medium">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button
                  onClick={() => setSelectedPlan({ name: plan.name, price: plan.price })}
                  className={cn(
                    "w-full font-bold py-6 rounded-2xl transition-all shadow-lg",
                    plan.popular
                      ? "bg-hero-gradient text-white hover:opacity-90"
                      : "bg-white border-2 border-primary/20 text-primary hover:bg-primary/5 shadow-sm"
                  )}
                >
                  Quero Acesso
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>

      <PixPaymentDialog
        open={!!selectedPlan}
        onOpenChange={(open) => !open && setSelectedPlan(null)}
        planName={selectedPlan?.name || ""}
        price={selectedPlan?.price || ""}
      />
    </section>
  );
}
