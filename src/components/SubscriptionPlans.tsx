
"use client";

import { useState } from "react";
import { Check, ShieldCheck } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PixPaymentDialog } from "@/components/PixPaymentDialog";
import { cn } from "@/lib/utils";

const plans = [
  {
    name: "Standard Muse",
    price: "R$ 69",
    period: "/ mensal",
    description: "Acesso básico ao universo Aura.",
    benefits: [
      "Acesso ao Feed Principal",
      "Qualidade HD Garantida",
      "Suporte Prioritário",
      "Renovação Automática",
    ],
    popular: false,
  },
  {
    name: "Golden Muse",
    price: "R$ 159",
    period: "/ trimestral",
    description: "A experiência mais cobiçada.",
    benefits: [
      "Todo o acervo histórico",
      "Chat Direto e Privado",
      "Qualidade 4K Ultra",
      "Conteúdo 'Behind the Scenes'",
    ],
    popular: true,
  },
  {
    name: "Diamond Muse",
    price: "R$ 499",
    period: "/ anual",
    description: "Para os verdadeiros patronos.",
    benefits: [
      "Acesso Vitalício Garantido",
      "Presente Físico Exclusivo",
      "Votação em Próximos Ensaios",
      "Consultoria de Estilo Direta",
    ],
    popular: false,
  },
];

export function SubscriptionPlans() {
  const [selectedPlan, setSelectedPlan] = useState<{ name: string; price: string } | null>(null);

  return (
    <section id="planos" className="py-32 bg-background relative">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-6 mb-24">
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter">Níveis de <span className="text-white">Prestígio</span></h2>
          <p className="text-muted-foreground max-w-2xl mx-auto font-light text-lg">
            Escolha sua porta de entrada para o círculo mais exclusivo de conteúdo premium.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {plans.map((plan) => (
            <Card
              key={plan.name}
              className={cn(
                "relative flex flex-col transition-all duration-500 border-white/5 rounded-none overflow-hidden bg-card",
                plan.popular ? "border-white/30 shadow-[0_0_50px_rgba(255,255,255,0.05)] scale-105 z-10" : "hover:border-white/10"
              )}
            >
              {plan.popular && (
                <div className="absolute top-0 right-0 bg-white text-black text-[9px] font-black uppercase tracking-[0.2em] px-5 py-2">
                  Recomendado
                </div>
              )}
              <CardHeader className="pt-10">
                <CardTitle className="text-2xl font-black uppercase tracking-tight">{plan.name}</CardTitle>
                <CardDescription className="font-light">{plan.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1 space-y-10 pt-6">
                <div className="flex items-baseline gap-1">
                  <span className="text-5xl font-black tracking-tighter">{plan.price}</span>
                  <span className="text-muted-foreground text-[10px] font-bold uppercase tracking-widest">{plan.period}</span>
                </div>
                <ul className="space-y-4">
                  {plan.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-center gap-3 text-sm">
                      <div className="h-5 w-5 rounded-full border border-white/30 flex items-center justify-center shrink-0">
                        <Check className="h-3 w-3 text-white" />
                      </div>
                      <span className="text-muted-foreground font-light">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter className="pb-10">
                <Button
                  onClick={() => setSelectedPlan({ name: plan.name, price: plan.price })}
                  className={cn(
                    "w-full font-black py-8 rounded-none transition-all uppercase tracking-[0.2em]",
                    plan.popular
                      ? "bg-white text-black hover:bg-white/90"
                      : "bg-transparent border border-white/10 text-white hover:bg-white/5"
                  )}
                >
                  Entrar no Círculo
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
        
        <div className="mt-16 flex items-center justify-center gap-4 text-muted-foreground text-[10px] uppercase tracking-[0.3em] font-bold">
          <ShieldCheck className="h-4 w-4 text-white/40" /> Pagamento 100% Criptografado e Sigiloso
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
