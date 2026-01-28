import { Phone, Mail, MapPin, Clock } from "lucide-react";
import Layout from "@/components/layout/Layout";
import PageHero from "@/components/shared/PageHero";
import ContactForm from "@/components/shared/ContactForm";
import { siteConfig } from "@/data/siteContent";

const contactInfo = [
  {
    icon: Phone,
    title: "Telefon",
    value: siteConfig.phone,
    href: `tel:${siteConfig.phone}`,
    description: "Ring til os i åbningstiden"
  },
  {
    icon: Mail,
    title: "Email",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
    description: "Vi svarer inden for 24 timer"
  },
  {
    icon: MapPin,
    title: "Adresse",
    value: `${siteConfig.address.street}, ${siteConfig.address.city}`,
    href: `https://maps.google.com/?q=${encodeURIComponent(`${siteConfig.address.street}, ${siteConfig.address.city}`)}`,
    description: "Kom forbi til en snak"
  },
  {
    icon: Clock,
    title: "Åbningstider",
    value: "Man-Fre: 07:00-16:00",
    description: "Lørdag og søndag lukket"
  }
];

const Kontakt = () => {
  return (
    <Layout>
      <PageHero
        badge="Kontakt"
        title="Kontakt os"
        subtitle="Har du spørgsmål eller ønsker du et tilbud? Vi står klar til at hjælpe dig med dit projekt."
      />

      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                Send os en besked
              </h2>
              <p className="text-muted-foreground mb-8">
                Udfyld formularen nedenfor, og vi vender tilbage hurtigst muligt.
              </p>
              <ContactForm />
            </div>

            {/* Contact Info */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                Kontaktinformation
              </h2>
              <p className="text-muted-foreground mb-8">
                Du er også velkommen til at kontakte os direkte.
              </p>

              <div className="space-y-6">
                {contactInfo.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-4 p-4 bg-secondary rounded-xl"
                  >
                    <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">
                        {item.title}
                      </h3>
                      {item.href ? (
                        <a
                          href={item.href}
                          target={item.href.startsWith("http") ? "_blank" : undefined}
                          rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                          className="text-accent hover:underline block mb-1"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <span className="text-foreground block mb-1">
                          {item.value}
                        </span>
                      )}
                      <span className="text-muted-foreground text-sm">
                        {item.description}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Map Placeholder */}
              <div className="mt-8 rounded-xl overflow-hidden border border-border">
                <div className="aspect-video bg-secondary flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-12 h-12 text-muted-foreground/30 mx-auto mb-2" />
                    <span className="text-muted-foreground text-sm">
                      Kort kommer snart
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Kontakt;
