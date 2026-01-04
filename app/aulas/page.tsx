import type { Metadata } from "next";
import { CLASS_TYPES } from "@/lib/content";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CTASection } from "@/components/alle/cta-section";
import { Clock, TrendingUp, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Tipos de Aula",
  description: "Conheça os diferentes tipos de aulas de Pilates oferecidos: Solo, Aparelhos, Funcional e Reabilitação.",
};

export default function AulasPage() {
  return (
    <>
      {/* Hero */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-primary/5 to-background">
        <div className="container max-w-4xl text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">{CLASS_TYPES.title}</h1>
          <p className="text-lg text-muted-foreground">{CLASS_TYPES.description}</p>
        </div>
      </section>

      {/* Tipos de Aula */}
      <section className="py-16 md:py-24">
        <div className="container max-w-6xl">
          <div className="space-y-12">
            {CLASS_TYPES.types.map((type, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow overflow-hidden">
                <div className="grid grid-cols-1 lg:grid-cols-2">
                  {/* Imagem - Placeholder */}
                  <div className="bg-gradient-to-br from-primary/10 to-primary/5 aspect-video lg:aspect-auto flex items-center justify-center">
                    <div className="text-center p-8">
                      <p className="text-sm text-muted-foreground">
                        Adicione uma imagem em:
                        <br />
                        <code className="text-xs bg-muted px-2 py-1 rounded mt-2 inline-block">
                          {type.image}
                        </code>
                      </p>
                    </div>
                  </div>

                  {/* Conteúdo */}
                  <div className="p-6 lg:p-8">
                    <CardHeader className="p-0 mb-4">
                      <CardTitle className="text-2xl md:text-3xl mb-2">{type.name}</CardTitle>
                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" aria-hidden="true" />
                          <span>{type.duration}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <TrendingUp className="h-4 w-4" aria-hidden="true" />
                          <span>{type.level}</span>
                        </div>
                      </div>
                    </CardHeader>

                    <CardContent className="p-0 space-y-4">
                      <p className="text-muted-foreground">{type.description}</p>

                      <div>
                        <h3 className="font-semibold mb-2">Benefícios:</h3>
                        <ul className="space-y-2">
                          {type.benefits.map((benefit, benefitIndex) => (
                            <li key={benefitIndex} className="flex items-start gap-2">
                              <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                              <span className="text-sm">{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </CardContent>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contraindicações Gerais */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container max-w-4xl">
          <Card className="border-l-4 border-l-primary">
            <CardHeader>
              <CardTitle className="text-2xl">Importante</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-muted-foreground">
              <p>
                O Pilates é uma atividade física de baixo impacto e pode ser praticado por pessoas de todas as idades.
                No entanto, é importante consultar um médico antes de iniciar qualquer programa de exercícios, especialmente se você:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Está grávida ou suspeita de gravidez</li>
                <li>Tem problemas cardíacos ou cardiovasculares</li>
                <li>Passou por cirurgia recentemente</li>
                <li>Tem lesões ou dores crônicas</li>
                <li>Possui condições médicas específicas</li>
              </ul>
              <p className="font-semibold">
                Nossa equipe está preparada para adaptar os exercícios às suas necessidades individuais,
                sempre respeitando suas limitações e objetivos.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      <CTASection
        title="Encontre a aula ideal para você"
        description="Agende sua avaliação e descubra qual tipo de aula se encaixa melhor nos seus objetivos."
      />
    </>
  );
}
