import { useState, useEffect } from "react";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import Layout from "@/components/layout/Layout";
import PageHero from "@/components/shared/PageHero";
import ContactForm from "@/components/shared/ContactForm";
import { siteConfig } from "@/data/siteContent";
import { isOpeningHours } from "@/utils/phoneRouting";
import useActivePhone from "@/hooks/useActivePhone";


const Kontakt = () => {
  const activePhone = useActivePhone();
  const [isOpen, setIsOpen] = useState(isOpeningHours());

  // Keep isOpen in sync precisely at the hour boundary
  useEffect(() => {
    const schedule = () => {
      setIsOpen(isOpeningHours());

      const now = new Date();
      const currentMinutes = now.getHours() * 60 + now.getMinutes();
      const currentSeconds = now.getSeconds();
      const currentMs = now.getMilliseconds();
      const openingTime = 8 * 60;
      const closingTime = 15 * 60;

      let nextBoundaryMinutes: number;
      if (currentMinutes < openingTime) {
        nextBoundaryMinutes = openingTime;
      } else if (currentMinutes < closingTime) {
        nextBoundaryMinutes = closingTime;
      } else {
        nextBoundaryMinutes = openingTime + 24 * 60;
      }

      const msUntilBoundary =
        (nextBoundaryMinutes - currentMinutes) * 60 * 1000
        - currentSeconds * 1000
        - currentMs
        + 500;

      timeout = setTimeout(schedule, msUntilBoundary);
    };

    let timeout: ReturnType<typeof setTimeout>;
    schedule();

    // Track page view in Google Ads
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'page_view', {
        page_title: 'Kontakt',
        page_location: window.location.href,
        page_path: '/kontakt',
        send_to: 'AW-17926347656'
      });
    }

    return () => clearTimeout(timeout);
  }, []);

  const contactInfo = [
    {
      icon: Phone,
      title: "Telefon",
      value: activePhone.number,
      href: `tel:${activePhone.number}`,
      description: activePhone.description,
      badge: isOpen ? "Åbent nu" : "Udenfor åbningstid"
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
      title: "Telefontid",
      value: "Man-Fre: 08:00-15:00",
      description: "Vores mandskab arbejder hele ugen"
    }
  ];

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
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-foreground">
                          {item.title}
                        </h3>
                        {item.badge && (
                          <span className={`text-xs px-2 py-0.5 rounded-full ${isOpen
                            ? 'bg-green-500/10 text-green-600 dark:text-green-400'
                            : 'bg-orange-500/10 text-orange-600 dark:text-orange-400'
                            }`}>
                            {item.badge}
                          </span>
                        )}
                      </div>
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

              {/* Alternative Contact - Only show during opening hours */}
              {isOpen && (
                <div className="mt-8 p-6 bg-accent/5 border border-accent/20 rounded-xl">
                  <h3 className="font-semibold text-foreground mb-3">
                    Udenfor telefontid?
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    Du er velkommen til at kontakte Mathias eller Anders direkte:
                  </p>
                  <div className="space-y-3">
                    <a
                      href="tel:+4530527487"
                      className="flex items-center gap-3 p-3 bg-background rounded-lg hover:bg-secondary transition-colors"
                    >
                      <Phone className="w-4 h-4 text-accent" />
                      <div>
                        <div className="font-medium text-foreground text-sm">Mathias Wass Bolander</div>
                        <div className="text-accent text-sm">+45 30 52 74 87</div>
                      </div>
                    </a>
                    <a
                      href="tel:+4522392027"
                      className="flex items-center gap-3 p-3 bg-background rounded-lg hover:bg-secondary transition-colors"
                    >
                      <Phone className="w-4 h-4 text-accent" />
                      <div>
                        <div className="font-medium text-foreground text-sm">Anders Sabransky</div>
                        <div className="text-accent text-sm">+45 22 39 20 27</div>
                      </div>
                    </a>
                  </div>
                </div>
              )}

              {/* Google Maps */}
              <div className="mt-8 rounded-xl overflow-hidden border border-border">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2268.8!2d11.5547!3d55.4314!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x464d1e8c8c8c8c8d%3A0x0!2sPedersborg%20Torv%205%2C%204180%20Sor%C3%B8!5e0!3m2!1sen!2sdk!4v1234567890"
                  width="100%"
                  height="400"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="A Tagpap ApS Location"
                  className="w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Kontakt;

