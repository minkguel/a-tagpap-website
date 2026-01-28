import { useState } from "react";
import { MapPin, Clock, ChevronDown, ChevronUp, Check, Users, GraduationCap, Heart } from "lucide-react";
import Layout from "@/components/layout/Layout";
import PageHero from "@/components/shared/PageHero";
import CTA from "@/components/home/CTA";
import { Button } from "@/components/ui/button";
import { jobOpenings } from "@/data/siteContent";
import { cn } from "@/lib/utils";
import { Link } from "react-router-dom";

const benefits = [
  {
    icon: Users,
    title: "Godt kollegaskab",
    description: "Bliv en del af et tæt sammentømret team med godt humør og stærkt sammenhold."
  },
  {
    icon: GraduationCap,
    title: "Læring & udvikling",
    description: "Vi investerer i din udvikling med kurser, certificeringer og efteruddannelse."
  },
  {
    icon: Heart,
    title: "Work-life balance",
    description: "Vi respekterer din fritid og tilbyder fleksible arbejdstider hvor muligt."
  }
];

const Karriere = () => {
  const [expandedJob, setExpandedJob] = useState<number | null>(null);

  return (
    <Layout>
      <PageHero
        badge="Karriere"
        title="Bliv en del af holdet"
        subtitle="Vi er altid på udkig efter dygtige og dedikerede medarbejdere. Hos aTag ApS får du mulighed for at udvikle dine færdigheder i et godt arbejdsmiljø."
      />

      {/* Why Work With Us */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-accent font-semibold text-sm uppercase tracking-wider mb-4 block">
              Hvorfor aTag?
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Det får du som <span className="text-gradient-gold">medarbejder</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              Vi tror på at glade medarbejdere skaber det bedste arbejde. Derfor gør vi alt for at skabe et godt arbejdsmiljø.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center mx-auto mb-6">
                  <benefit.icon className="w-8 h-8 text-accent" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {benefit.title}
                </h3>
                <p className="text-muted-foreground">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Job Openings */}
      <section className="section-padding bg-secondary">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-accent font-semibold text-sm uppercase tracking-wider mb-4 block">
              Ledige Stillinger
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Find dit næste <span className="text-gradient-gold">job</span>
            </h2>
          </div>

          <div className="max-w-3xl mx-auto space-y-6">
            {jobOpenings.map((job) => (
              <div
                key={job.id}
                className="bg-card rounded-xl border border-border overflow-hidden"
              >
                {/* Job Header */}
                <button
                  onClick={() => setExpandedJob(expandedJob === job.id ? null : job.id)}
                  className="w-full p-6 flex items-center justify-between text-left hover:bg-secondary/50 transition-colors"
                >
                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">
                      {job.title}
                    </h3>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {job.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {job.type}
                      </span>
                    </div>
                  </div>
                  <div className="flex-shrink-0 ml-4">
                    {expandedJob === job.id ? (
                      <ChevronUp className="w-6 h-6 text-muted-foreground" />
                    ) : (
                      <ChevronDown className="w-6 h-6 text-muted-foreground" />
                    )}
                  </div>
                </button>

                {/* Expanded Content */}
                <div
                  className={cn(
                    "overflow-hidden transition-all duration-300",
                    expandedJob === job.id ? "max-h-[1000px]" : "max-h-0"
                  )}
                >
                  <div className="px-6 pb-6 border-t border-border pt-6">
                    <p className="text-muted-foreground mb-6">
                      {job.description}
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                      {/* Requirements */}
                      <div>
                        <h4 className="font-semibold text-foreground mb-4">
                          Vi forventer
                        </h4>
                        <ul className="space-y-2">
                          {job.requirements.map((req, index) => (
                            <li key={index} className="flex items-start gap-2 text-muted-foreground">
                              <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                              <span>{req}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Benefits */}
                      <div>
                        <h4 className="font-semibold text-foreground mb-4">
                          Vi tilbyder
                        </h4>
                        <ul className="space-y-2">
                          {job.benefits.map((benefit, index) => (
                            <li key={index} className="flex items-start gap-2 text-muted-foreground">
                              <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                              <span>{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <Link to="/kontakt">
                      <Button className="bg-accent hover:bg-accent/90 text-accent-foreground btn-gold-glow">
                        Søg stillingen
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Open Application */}
          <div className="max-w-3xl mx-auto mt-12 text-center">
            <div className="bg-card rounded-xl p-8 border border-border">
              <h3 className="text-xl font-semibold text-foreground mb-3">
                Uopfordret ansøgning
              </h3>
              <p className="text-muted-foreground mb-6">
                Kan du ikke finde den rette stilling? Send os en uopfordret ansøgning - vi er altid interesserede i at høre fra dygtige folk.
              </p>
              <Link to="/kontakt">
                <Button variant="outline" className="border-accent text-accent hover:bg-accent/10">
                  Send ansøgning
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CTA />
    </Layout>
  );
};

export default Karriere;
