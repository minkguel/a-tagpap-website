import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/data/siteContent";
import { getActivePhoneNumber } from "@/utils/phoneRouting";

const Hero = () => {
  const [activePhone, setActivePhone] = useState(getActivePhoneNumber());

  useEffect(() => {
    const updatePhoneNumber = () => {
      setActivePhone(getActivePhoneNumber());
    };
    const interval = setInterval(updatePhoneNumber, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/backgrounds/baggrund.jpg"
          alt="Professionelt tagarbejde"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Content */}
      <div className="relative z-10 container-custom text-center text-white pt-20">
        <div className="max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-8 animate-fade-in">
            <span className="w-2 h-2 bg-accent rounded-full animate-pulse-soft" />
            <span className="text-sm font-medium">Professionelle Tageksperter</span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-6 animate-fade-in-up">
            Dit tag i{" "}
            <span className="text-gradient-gold">sikre hænder</span>
          </h1>

          {/* Subheading */}
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto mb-10 animate-fade-in-up animation-delay-200">
            {siteConfig.description}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up animation-delay-300">
            <Link to="/kontakt">
              <Button
                size="lg"
                className="bg-accent hover:bg-accent/90 text-accent-foreground btn-gold-glow text-base px-8 py-6"
              >
                Få et gratis tilbud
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
                Ring nu
              </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
