import { Link } from "react-router-dom";
import { ArrowRight, Shield, Home, Layers, Square, Wrench, Search } from "lucide-react";
import { services } from "@/data/siteContent";

const iconMap: Record<string, React.ElementType> = {
  Shield,
  Home,
  Layers,
  Square,
  Wrench,
  Search,
};

const Services = () => {
  return (
    <section className="section-padding bg-secondary">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-accent font-semibold text-sm uppercase tracking-wider mb-4 block">
            Vores Services
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Komplette <span className="text-gradient-gold">tagløsninger</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Fra tagpap til listedækning - vi tilbyder alle former for professionelle tagløsninger til private og erhverv.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon] || Shield;
            return (
              <div
                key={service.id}
                className="group bg-card rounded-xl p-8 card-hover border border-border"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-14 h-14 rounded-lg bg-accent/10 flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors">
                  <Icon className="w-7 h-7 text-accent" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {service.title}
                </h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {service.description}
                </p>
                <Link
                  to="/kontakt"
                  className="inline-flex items-center text-accent font-medium text-sm group-hover:gap-3 gap-2 transition-all"
                >
                  Få tilbud
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
