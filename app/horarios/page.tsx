"use client";

import { useState } from "react";
import { SCHEDULE } from "@/lib/content";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CTASection } from "@/components/alle/cta-section";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const filters = [
  { value: "all", label: "Todos" },
  { value: "morning", label: "Manhã" },
  { value: "afternoon", label: "Tarde" },
  { value: "evening", label: "Noite" },
];

function getTimeCategory(time: string): string {
  const hour = parseInt(time.split(":")[0]);
  if (hour >= 6 && hour < 12) return "morning";
  if (hour >= 12 && hour < 18) return "afternoon";
  return "evening";
}

export default function HorariosPage() {
  const [selectedFilter, setSelectedFilter] = useState("all");

  const filteredSchedule = SCHEDULE.schedule.map((day) => ({
    ...day,
    slots: day.slots.filter((slot) => {
      if (selectedFilter === "all") return true;
      return getTimeCategory(slot.time) === selectedFilter;
    }),
  }));

  return (
    <>
      {/* Hero */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-primary/5 to-background">
        <div className="container max-w-4xl text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">{SCHEDULE.title}</h1>
          <p className="text-lg text-muted-foreground">{SCHEDULE.description}</p>
        </div>
      </section>

      {/* Filtros */}
      <section className="py-8 border-b">
        <div className="container max-w-6xl">
          <div className="flex flex-wrap gap-2 justify-center">
            {filters.map((filter) => (
              <Button
                key={filter.value}
                variant={selectedFilter === filter.value ? "default" : "outline"}
                onClick={() => setSelectedFilter(filter.value)}
              >
                {filter.label}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Grade de Horários */}
      <section className="py-16">
        <div className="container max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSchedule.map((day, dayIndex) => (
              <Card key={dayIndex} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="text-xl">{day.day}</CardTitle>
                </CardHeader>
                <CardContent>
                  {day.slots.length === 0 ? (
                    <p className="text-sm text-muted-foreground py-4">
                      Nenhum horário disponível para este filtro.
                    </p>
                  ) : (
                    <div className="space-y-2">
                      {day.slots.map((slot, slotIndex) => (
                        <div
                          key={slotIndex}
                          className={cn(
                            "flex items-center justify-between p-3 rounded-md border",
                            slot.available
                              ? "bg-background hover:bg-accent/50 border-border"
                              : "bg-muted/50 border-muted text-muted-foreground"
                          )}
                        >
                          <div className="flex flex-col">
                            <span className="font-medium">{slot.time}</span>
                            <span className="text-xs text-muted-foreground">
                              {slot.type}
                            </span>
                          </div>
                          <div>
                            {slot.available ? (
                              <span className="text-xs font-medium text-primary">
                                Disponível
                              </span>
                            ) : (
                              <span className="text-xs font-medium">Lotado</span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Legenda */}
      <section className="py-8 bg-muted/30">
        <div className="container max-w-6xl">
          <div className="flex flex-wrap gap-6 justify-center text-sm">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded border border-border bg-background"></div>
              <span className="text-muted-foreground">Disponível</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded border border-muted bg-muted/50"></div>
              <span className="text-muted-foreground">Lotado</span>
            </div>
          </div>
          <p className="text-center text-sm text-muted-foreground mt-4">
            Os horários estão sujeitos a alterações. Entre em contato para confirmar disponibilidade.
          </p>
        </div>
      </section>

      <CTASection
        title="Encontrou o horário ideal?"
        description="Reserve sua vaga agora mesmo pelo WhatsApp!"
      />
    </>
  );
}
