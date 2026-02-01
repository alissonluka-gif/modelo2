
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
    icon: <ShieldCheck className="h-6 w-6 text-primary" />,
    question: "O acesso é seguro?",
    answer: "Sim! Utilizamos tecnologia de ponta para garantir que seus dados e sua navegação sejam 100% protegidos e sigilosos.",
  },
  {
    icon: <Lock className="h-6 w-6 text-primary" />,
    question: "Minha privacidade é garantida?",
    answer: "Sua identidade nunca será exposta. A fatura aparece com um nome discreto na sua conta, garantindo total anonimato.",
  },
  {
    icon: <CreditCard className="h-6 w-6 text-primary" />,
    question: "Como funciona o cancelamento?",
    answer: "Você tem total liberdade. Pode cancelar sua renovação a qualquer momento diretamente pelo painel, sem taxas extras.",
  },
];

export function FAQ() {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-5xl font-bold">Dúvidas Frequentes</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Tudo o que você precisa saber para assinar com total segurança e tranquilidade.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {faqs.map((faq, index) => (
            <Card key={index} className="rounded-3xl border-none shadow-md bg-white hover:shadow-xl transition-shadow duration-300">
              <CardHeader>
                <div className="mb-4 bg-primary/10 w-fit p-4 rounded-2xl">
                  {faq.icon}
                </div>
                <CardTitle className="text-xl font-bold">{faq.question}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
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
