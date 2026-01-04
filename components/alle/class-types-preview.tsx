import Link from "next/link";
import { CLASS_TYPES } from "@/lib/content";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Clock } from "lucide-react";

export function ClassTypesPreview() {
  // Mostrar apenas os 3 primeiros tipos
  const previewTypes = CLASS_TYPES.types.slice(0, 3);

  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{CLASS_TYPES.title}</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {CLASS_TYPES.description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {previewTypes.map((type, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-xl">{type.name}</CardTitle>
                <CardDescription className="flex items-center gap-1 text-sm">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                  {type.duration}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">{type.description}</p>
                <div className="text-sm text-muted-foreground">
                  <strong>Nível:</strong> {type.level}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button asChild variant="outline" size="lg">
            <Link href="/aulas">
              Ver Todas as Aulas
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
