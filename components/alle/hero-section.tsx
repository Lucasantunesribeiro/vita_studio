import { WhatsAppButton } from "./whatsapp-button";
import { HERO } from "@/lib/content";
import { CheckCircle2 } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative bg-gradient-to-b from-primary/5 to-background py-20 md:py-32">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 text-balance">
            {HERO.headline}
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8">
            {HERO.subheadline}
          </p>

          {/* CTA Button */}
          <div className="mb-12">
            <WhatsAppButton />
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            {HERO.features.map((feature, index) => (
              <div
                key={index}
                className="flex items-center justify-center gap-2 text-sm md:text-base"
              >
                <CheckCircle2 className="h-5 w-5 text-primary shrink-0" aria-hidden="true" />
                <span>{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
