import type { Metadata } from "next";
import { METHOD } from "@/lib/content";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CTASection } from "@/components/alle/cta-section";
import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";

export const metadata: Metadata = {
  title: "Nosso Método",
  description: "Conheça o método Studio Vita Pilates: avaliação completa, acompanhamento personalizado e progressão gradual para resultados reais.",
};

export default function MetodoPage() {
  return (
    <>
      {/* Hero */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-primary/5 to-background">
        <div className="container max-w-4xl text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">{METHOD.title}</h1>
          <p className="text-xl md:text-2xl text-primary mb-4">{METHOD.subtitle}</p>
          <p className="text-lg text-muted-foreground">{METHOD.description}</p>
        </div>
      </section>

      {/* Etapas do Método */}
      <section className="py-16 md:py-24">
        <div className="container max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Como Funciona</h2>

          <div className="space-y-6">
            {METHOD.steps.map((step, index) => {
              const iconName = step.icon.split("-").map((word: string, i: number) =>
                i === 0 ? word.charAt(0).toUpperCase() + word.slice(1) :
                word.charAt(0).toUpperCase() + word.slice(1)
              ).join("") as keyof typeof Icons;
              const Icon = (Icons[iconName] as LucideIcon) || Icons.CheckCircle2;

              return (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Icon className="h-6 w-6 text-primary" aria-hidden="true" />
                      </div>
                      <div className="flex-1">
                        <CardTitle className="text-2xl mb-2">{step.title}</CardTitle>
                        <CardDescription className="text-base">
                          {step.description}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Princípios do Pilates */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
            Princípios do Pilates
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {METHOD.principles.map((principle, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="text-xl">{principle.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{principle.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Experimente nosso método"
        description="Agende sua avaliação gratuita e conheça de perto como trabalhamos."
      />
    </>
  );
}
