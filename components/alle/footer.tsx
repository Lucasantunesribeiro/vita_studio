import { SITE_CONFIG } from "@/lib/constants";
import { MapPin, Phone, Mail, Instagram, Facebook } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t bg-muted/50">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Sobre */}
          <div>
            <h3 className="font-semibold text-lg mb-4">{SITE_CONFIG.name}</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Pilates com cuidado e resultado. Profissionais qualificados, turmas reduzidas e ambiente seguro.
            </p>
          </div>

          {/* Contato */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Contato</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-2 text-sm">
                <MapPin className="h-4 w-4 mt-0.5 text-primary shrink-0" aria-hidden="true" />
                <address className="not-italic text-muted-foreground">
                  {SITE_CONFIG.address.street}, {SITE_CONFIG.address.number}
                  {SITE_CONFIG.address.complement && ` - ${SITE_CONFIG.address.complement}`}
                  <br />
                  {SITE_CONFIG.address.neighborhood} - {SITE_CONFIG.address.city}/{SITE_CONFIG.address.state}
                </address>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Phone className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
                <a href={`tel:${SITE_CONFIG.whatsapp}`} className="text-muted-foreground hover:text-primary transition-colors">
                  {SITE_CONFIG.phone}
                </a>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Mail className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
                <a href={`mailto:${SITE_CONFIG.email}`} className="text-muted-foreground hover:text-primary transition-colors">
                  {SITE_CONFIG.email}
                </a>
              </div>
            </div>
          </div>

          {/* Horários e Redes Sociais */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Horários</h3>
            <div className="space-y-2 text-sm text-muted-foreground mb-4">
              <p>{SITE_CONFIG.hours.weekdays}</p>
              <p>{SITE_CONFIG.hours.saturday}</p>
              <p>{SITE_CONFIG.hours.sunday}</p>
            </div>

            <div className="flex gap-4 mt-4">
              <a
                href={SITE_CONFIG.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href={SITE_CONFIG.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} {SITE_CONFIG.name}. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
