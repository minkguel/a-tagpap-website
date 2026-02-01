import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { services } from "@/data/siteContent";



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
            Komplette <span className="text-gradient-gold">tagpapløsninger</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Vi tilbyder alle former for professionelle tagpapløsninger til private og erhverv.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {

            return (
              <div
                key={service.id}
                className="group relative bg-card rounded-xl overflow-hidden card-hover border border-border h-full"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Background Image */}
                <div className="absolute inset-0">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/70 to-black/50" />
                </div>

                {/* Content */}
                <div className="relative z-10 p-8 flex flex-col h-full">
                  <h3 className="text-xl font-semibold text-white mb-3">
                    {service.title}
                  </h3>
                  <p className="text-white/80 mb-4 leading-relaxed flex-grow">
                    {service.description}
                  </p>
                  <Link
                    to="/projekter"
                  >

                  </Link>
                  <div className="flex gap-4 mt-auto">
                    <Link
                      to={`/projekter?category=${service.id}`}
                      className="inline-flex items-center text-white/90 hover:text-white font-medium text-sm group-hover:gap-3 gap-2 transition-all"
                    >
                      Se mere
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <Link
                      to="/kontakt"
                      className="inline-flex items-center text-accent font-medium text-sm group-hover:gap-3 gap-2 transition-all"
                    >
                      Få tilbud
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
