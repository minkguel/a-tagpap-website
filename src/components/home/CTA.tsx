import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/data/siteContent";
import { getActivePhoneNumber } from "@/utils/phoneRouting";

const CTA = () => {
  const [activePhone, setActivePhone] = useState(getActivePhoneNumber());

  useEffect(() => {
    const updatePhoneNumber = () => {
      setActivePhone(getActivePhoneNumber());
    };
    const interval = setInterval(updatePhoneNumber, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="section-padding bg-primary relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-accent rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="container-custom relative z-10">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
            Klar til at få et <span className="text-accent">nyt tag?</span>
          </h2>
          <p className="text-white/80 text-lg mb-10 max-w-2xl mx-auto">
            Kontakt os i dag for en uforpligtende snak om dit projekt. Vi tilbyder gratis opmåling og tilbud.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/kontakt">
              <Button
                size="lg"
                className="bg-accent hover:bg-accent/90 text-accent-foreground btn-gold-glow text-base px-8 py-6"
              >
                Kontakt os nu
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <a href={`tel:${activePhone.number}`}>
              <Button
                size="lg"
                variant="outline"
                className="border-white/30 bg-white/10 text-white hover:bg-white/20 text-base px-8 py-6"
              >
                <Phone className="mr-2 w-5 h-5" />
                {activePhone.number}
              </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
