import { TARGET_AUDIENCE } from "@/lib/content";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";

export function TargetAudienceSection() {
  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{TARGET_AUDIENCE.title}</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {TARGET_AUDIENCE.description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TARGET_AUDIENCE.cards.map((card, index) => {
            const iconName = card.icon.split("-").map((word: string, i: number) =>
              i === 0 ? word.charAt(0).toUpperCase() + word.slice(1) :
              word.charAt(0).toUpperCase() + word.slice(1)
            ).join("") as keyof typeof Icons;
            const Icon = (Icons[iconName] as LucideIcon) || Icons.Activity;

            return (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="mb-4 inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10">
                    <Icon className="h-6 w-6 text-primary" aria-hidden="true" />
                  </div>
                  <CardTitle className="text-xl">{card.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">{card.description}</CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
