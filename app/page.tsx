import { HeroSection } from "@/components/alle/hero-section";
import { TargetAudienceSection } from "@/components/alle/target-audience-section";
import { TestimonialsSection } from "@/components/alle/testimonials-section";
import { ClassTypesPreview } from "@/components/alle/class-types-preview";
import { FAQSection } from "@/components/alle/faq-section";
import { CTASection } from "@/components/alle/cta-section";
import { SITE_CONFIG } from "@/lib/constants";

// JSON-LD para SEO
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HealthAndBeautyBusiness",
  "@id": SITE_CONFIG.url,
  name: SITE_CONFIG.name,
  description: SITE_CONFIG.description,
  url: SITE_CONFIG.url,
  telephone: SITE_CONFIG.phone,
  email: SITE_CONFIG.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${SITE_CONFIG.address.street}, ${SITE_CONFIG.address.number}`,
    addressLocality: SITE_CONFIG.address.city,
    addressRegion: SITE_CONFIG.address.state,
    postalCode: SITE_CONFIG.address.zip,
    addressCountry: "BR",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: SITE_CONFIG.address.lat,
    longitude: SITE_CONFIG.address.lng,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "06:00",
      closes: "21:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "08:00",
      closes: "13:00",
    },
  ],
  priceRange: "$$",
  image: `${SITE_CONFIG.url}/studio-vita-pilates/og-image.jpg`,
};

export default function Home() {
  return (
    <>
      {/* JSON-LD para SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <HeroSection />
      <TargetAudienceSection />
      <TestimonialsSection />
      <ClassTypesPreview />
      <FAQSection />
      <CTASection />
    </>
  );
}
