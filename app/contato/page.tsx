import type { Metadata } from "next";
import { SITE_CONFIG, getWhatsAppURL, getGoogleMapsURL, getGoogleMapsEmbedURL } from "@/lib/constants";
import { Card, CardContent } from "@/components/ui/card";
import { WhatsAppButton } from "@/components/alle/whatsapp-button";
import { MapPin, Phone, Mail, Clock, Instagram, Facebook } from "lucide-react";

export const metadata: Metadata = {
  title: "Contato",
  description: `Entre em contato com ${SITE_CONFIG.name}. Estamos localizados no ${SITE_CONFIG.fullLocation}.`,
};

export default function ContatoPage() {
  return (
    <>
      {/* Hero */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-primary/5 to-background">
        <div className="container max-w-4xl text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Entre em Contato</h1>
          <p className="text-lg text-muted-foreground mb-8">
            Estamos prontos para atendê-lo. Entre em contato pelo WhatsApp ou visite nosso estúdio.
          </p>
          <WhatsAppButton />
        </div>
      </section>

      {/* Informações de Contato */}
      <section className="py-16">
        <div className="container max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {/* Endereço */}
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="flex flex-col items-center text-center">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <MapPin className="h-6 w-6 text-primary" aria-hidden="true" />
                  </div>
                  <h2 className="font-semibold mb-2">Endereço</h2>
                  <address className="not-italic text-sm text-muted-foreground">
                    {SITE_CONFIG.address.street}, {SITE_CONFIG.address.number}
                    {SITE_CONFIG.address.complement && <><br />{SITE_CONFIG.address.complement}</>}
                    <br />
                    {SITE_CONFIG.address.neighborhood}
                    <br />
                    {SITE_CONFIG.address.city}/{SITE_CONFIG.address.state}
                    <br />
                    CEP: {SITE_CONFIG.address.zip}
                  </address>
                  <a
                    href={getGoogleMapsURL()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-primary hover:underline mt-2"
                  >
                    Ver no mapa
                  </a>
                </div>
              </CardContent>
            </Card>

            {/* Telefone */}
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="flex flex-col items-center text-center">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <Phone className="h-6 w-6 text-primary" aria-hidden="true" />
                  </div>
                  <h2 className="font-semibold mb-2">Telefone</h2>
                  <a
                    href={`tel:${SITE_CONFIG.whatsapp}`}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {SITE_CONFIG.phone}
                  </a>
                  <a
                    href={getWhatsAppURL()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-primary hover:underline mt-2"
                  >
                    Abrir no WhatsApp
                  </a>
                </div>
              </CardContent>
            </Card>

            {/* Email */}
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="flex flex-col items-center text-center">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <Mail className="h-6 w-6 text-primary" aria-hidden="true" />
                  </div>
                  <h2 className="font-semibold mb-2">E-mail</h2>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors break-all"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </div>
              </CardContent>
            </Card>

            {/* Horários */}
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="flex flex-col items-center text-center">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <Clock className="h-6 w-6 text-primary" aria-hidden="true" />
                  </div>
                  <h2 className="font-semibold mb-2">Horários</h2>
                  <div className="text-sm text-muted-foreground space-y-1">
                    <p>{SITE_CONFIG.hours.weekdays}</p>
                    <p>{SITE_CONFIG.hours.saturday}</p>
                    <p>{SITE_CONFIG.hours.sunday}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Mapa */}
          <Card>
            <CardContent className="p-0">
              <div className="aspect-video w-full bg-muted rounded-lg overflow-hidden">
                <iframe
                  src={getGoogleMapsEmbedURL()}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title={`Localização de ${SITE_CONFIG.name}`}
                ></iframe>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Redes Sociais */}
      <section className="py-16 bg-muted/30">
        <div className="container max-w-4xl text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-6">Siga-nos nas Redes Sociais</h2>
          <div className="flex justify-center gap-6">
            <a
              href={SITE_CONFIG.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-2 hover:text-primary transition-colors group"
            >
              <div className="w-14 h-14 rounded-full bg-primary/10 group-hover:bg-primary/20 flex items-center justify-center transition-colors">
                <Instagram className="h-7 w-7" />
              </div>
              <span className="text-sm font-medium">Instagram</span>
            </a>
            <a
              href={SITE_CONFIG.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-2 hover:text-primary transition-colors group"
            >
              <div className="w-14 h-14 rounded-full bg-primary/10 group-hover:bg-primary/20 flex items-center justify-center transition-colors">
                <Facebook className="h-7 w-7" />
              </div>
              <span className="text-sm font-medium">Facebook</span>
            </a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Prefere falar pelo WhatsApp?
          </h2>
          <p className="text-lg mb-8 opacity-90">
            É rápido, fácil e você recebe resposta imediata!
          </p>
          <WhatsAppButton />
        </div>
      </section>
    </>
  );
}
