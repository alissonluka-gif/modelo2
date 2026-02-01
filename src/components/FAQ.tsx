
"use client";

import { ShieldCheck, Lock, CreditCard } from "lucide-react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";

const faqs = [
  {
    icon: <ShieldCheck className="h-6 w-6 text-white" />,
    question: "O acesso é seguro?",
    answer: "Sim! Utilizamos tecnologia de ponta para garantir que seus dados e sua navegação sejam 100% protegidos e sigilosos.",
  },
  {
    icon: <Lock className="h-6 w-6 text-white" />,
    question: "Minha privacidade é garantida?",
    answer: "Sua identidade nunca será exposta. A fatura aparece com um nome discreto na sua conta, garantindo total anonimato.",
  },
  {
    icon: <CreditCard className="h-6 w-6 text-white" />,
    question: "Como funciona o cancelamento?",
    answer: "Você tem total liberdade. Pode cancelar sua renovação a qualquer momento diretamente pelo painel, sem taxas extras.",
  },
];

export function FAQ() {
  return (
    <section className="py-24 bg-background border-t border-white/5">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter">Dúvidas Frequentes</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto font-light">
            Tudo o que você precisa saber para assinar com total segurança e tranquilidade.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {faqs.map((faq, index) => (
            <Card key={index} className="rounded-none border border-white/5 bg-card hover:border-white/20 transition-all duration-300">
              <CardHeader>
                <div className="mb-4 bg-white/5 w-fit p-4 border border-white/10">
                  {faq.icon}
                </div>
                <CardTitle className="text-xl font-black uppercase tracking-tight">{faq.question}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed font-light">
                  {faq.answer}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
