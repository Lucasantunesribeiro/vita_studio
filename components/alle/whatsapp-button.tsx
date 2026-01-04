"use client";

import { MessageCircle } from "lucide-react";
import { getWhatsAppURL } from "@/lib/constants";
import { Button } from "@/components/ui/button";

interface WhatsAppButtonProps {
  message?: string;
  className?: string;
  floating?: boolean;
}

export function WhatsAppButton({ message, className, floating = false }: WhatsAppButtonProps) {
  const url = getWhatsAppURL(message);

  if (floating) {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 flex items-center justify-center h-14 w-14 rounded-full bg-[#25D366] text-white shadow-lg hover:bg-[#128C7E] transition-all hover:scale-110 focus-visible:outline-primary"
        aria-label="Abrir conversa no WhatsApp"
      >
        <MessageCircle className="h-7 w-7" />
      </a>
    );
  }

  return (
    <Button asChild size="lg" className={className}>
      <a href={url} target="_blank" rel="noopener noreferrer">
        <MessageCircle className="mr-2 h-5 w-5" />
        Agendar Avaliação no WhatsApp
      </a>
    </Button>
  );
}
