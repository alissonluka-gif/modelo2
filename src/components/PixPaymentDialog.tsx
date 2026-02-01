"use client";

import { useState } from "react";
import { Check, Copy, QrCode } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "@/hooks/use-toast";
import Image from "next/image";

interface PixPaymentDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  planName: string;
  price: string;
}

export function PixPaymentDialog({ open, onOpenChange, planName, price }: PixPaymentDialogProps) {
  const [copied, setCopied] = useState(false);
  const pixCode = "00020101021226850014br.gov.bcb.pix0123contato@essenciavip.com.br520400005303986540510.005802BR5915EssenciaVIP6009SAOPAULO62070503***6304E21A";

  const handleCopy = () => {
    navigator.clipboard.writeText(pixCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    toast({
      title: "Código copiado!",
      description: "Cole o código no app do seu banco para pagar.",
    });
  };

  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(pixCode)}`;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md rounded-3xl overflow-hidden bg-card border-white/10">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-center">Pagamento PIX</DialogTitle>
          <DialogDescription className="text-center text-muted-foreground">
            Finalize sua assinatura do plano <span className="text-white font-semibold">{planName}</span> por <span className="font-bold">{price}</span>.
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col items-center justify-center space-y-6 py-4">
          <div className="bg-white p-4 rounded-2xl shadow-inner border-2 border-dashed border-white/20">
            <div className="relative w-48 h-48">
              <Image
                src={qrCodeUrl}
                alt="QR Code PIX"
                fill
                className="object-contain"
                unoptimized
              />
            </div>
          </div>
          
          <div className="w-full space-y-3">
            <p className="text-xs font-medium text-center uppercase tracking-widest text-muted-foreground">Ou copie o código</p>
            <div className="flex gap-2">
              <Input
                readOnly
                value={pixCode}
                className="bg-muted border-none focus-visible:ring-1 focus-visible:ring-white rounded-xl text-white"
              />
              <Button
                onClick={handleCopy}
                size="icon"
                className="shrink-0 bg-white hover:bg-white/90 text-black rounded-xl"
              >
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              </Button>
            </div>
          </div>

          <div className="text-center space-y-2">
            <p className="text-sm text-muted-foreground">
              O acesso é liberado instantaneamente após a confirmação do pagamento.
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
