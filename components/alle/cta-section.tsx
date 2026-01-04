import { WhatsAppButton } from "./whatsapp-button";

interface CTASectionProps {
  title?: string;
  description?: string;
  className?: string;
}

export function CTASection({
  title = "Pronto para começar?",
  description = "Agende sua avaliação gratuita e dê o primeiro passo para uma vida mais saudável.",
  className = "",
}: CTASectionProps) {
  return (
    <section className={`py-16 bg-primary text-primary-foreground ${className}`}>
      <div className="container text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">{title}</h2>
        <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto opacity-90">
          {description}
        </p>
        <WhatsAppButton />
      </div>
    </section>
  );
}
