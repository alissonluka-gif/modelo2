
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { SubscriptionPlans } from "@/components/SubscriptionPlans";
import { ContentFeed } from "@/components/ContentFeed";
import { FAQ } from "@/components/FAQ";
import { Toaster } from "@/components/ui/toaster";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <ContentFeed />
      <SubscriptionPlans />
      <FAQ />
      
      <footer className="py-12 bg-background border-t border-border">
        <div className="container mx-auto px-4 text-center space-y-4">
          <p className="text-2xl font-bold text-primary tracking-tighter uppercase">Vera Arcana</p>
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Vera Arcana. Todos os direitos reservados. 
            <br />Conteúdo proibido para menores de 18 anos.
          </p>
          <div className="flex justify-center gap-6 text-xs font-semibold text-muted-foreground">
            <a href="#" className="hover:text-primary transition-colors">Termos de Uso</a>
            <a href="#" className="hover:text-primary transition-colors">Política de Privacidade</a>
            <a href="#" className="hover:text-primary transition-colors">Contato</a>
          </div>
        </div>
      </footer>
      
      <Toaster />
    </main>
  );
}
