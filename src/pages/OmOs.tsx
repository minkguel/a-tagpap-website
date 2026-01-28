import { Award, Users, Clock, Heart } from "lucide-react";
import Layout from "@/components/layout/Layout";
import PageHero from "@/components/shared/PageHero";
import CTA from "@/components/home/CTA";
import { team, achievements } from "@/data/siteContent";

const values = [
  {
    icon: Award,
    title: "Kvalitet først",
    description: "Vi går aldrig på kompromis med kvaliteten. Hvert projekt udføres med omhu og professionelt håndværk."
  },
  {
    icon: Users,
    title: "Familievirksomhed",
    description: "Som familievirksomhed sætter vi ære i personlig service og langvarige kunderelationer."
  },
  {
    icon: Clock,
    title: "Overholder tidsfrister",
    description: "Vi forstår vigtigheden af at overholde tidsplaner og leverer altid til aftalt tid."
  },
  {
    icon: Heart,
    title: "Passionerede håndværkere",
    description: "Vores team elsker deres arbejde, og det afspejles i kvaliteten af hvert eneste projekt."
  }
];

const OmOs = () => {
  return (
    <Layout>
      <PageHero
        badge="Om Os"
        title="Professionelt håndværk siden 1999"
        subtitle="Vi er en familieejet virksomhed med passion for kvalitetstagløsninger. Læs mere om vores historie, værdier og det team der står bag."
      />

      {/* Story Section */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-accent font-semibold text-sm uppercase tracking-wider mb-4 block">
                Vores Historie
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Fra lille værksted til <span className="text-gradient-gold">anerkendt tagekspert</span>
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  aTag ApS blev grundlagt i 1999 af Thomas Jensen med en simpel vision: at levere tagløsninger af højeste kvalitet med personlig service.
                </p>
                <p>
                  Fra starten som en lille virksomhed er vi vokset til et team af dedikerede fagfolk, der deler den samme passion for godt håndværk. Vores rejse har været præget af hårdt arbejde, kontinuerlig læring og en urokkelig forpligtelse til vores kunder.
                </p>
                <p>
                  I dag er vi stolte af at være en af regionens mest betroede tagvirksomheder med over 1500 gennemførte projekter. Vores succes bygger på et fundament af kvalitet, pålidelighed og ægte kundefokus.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square bg-secondary rounded-2xl overflow-hidden">
                <div className="w-full h-full bg-primary/5 flex items-center justify-center">
                  <div className="text-center p-8">
                    <div className="text-6xl font-bold text-accent mb-2">25+</div>
                    <div className="text-lg text-muted-foreground">Års erfaring</div>
                  </div>
                </div>
              </div>
              {/* Decorative element */}
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-accent/10 rounded-2xl -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-padding bg-secondary">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-accent font-semibold text-sm uppercase tracking-wider mb-4 block">
              Vores Værdier
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Det vi <span className="text-gradient-gold">står for</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center mx-auto mb-6">
                  <value.icon className="w-8 h-8 text-accent" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {value.title}
                </h3>
                <p className="text-muted-foreground">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-accent font-semibold text-sm uppercase tracking-wider mb-4 block">
              Vores Team
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Mød <span className="text-gradient-gold">holdet</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              Bag aTag ApS står et dedikeret team af fagfolk med mange års erfaring i branchen.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div
                key={index}
                className="bg-card rounded-xl overflow-hidden border border-border card-hover"
              >
                <div className="aspect-[4/3] bg-secondary flex items-center justify-center">
                  <Users className="w-16 h-16 text-muted-foreground/30" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-1">
                    {member.name}
                  </h3>
                  <div className="text-accent font-medium text-sm mb-3">
                    {member.role}
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                    {member.bio}
                  </p>
                  {member.achievements && (
                    <div className="flex flex-wrap gap-2">
                      {member.achievements.map((achievement, i) => (
                        <span
                          key={i}
                          className="inline-flex items-center gap-1 bg-accent/10 text-accent text-xs font-medium px-3 py-1 rounded-full"
                        >
                          <Award className="w-3 h-3" />
                          {achievement}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="section-padding bg-secondary">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-accent font-semibold text-sm uppercase tracking-wider mb-4 block">
              Anerkendelser
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Certificeringer & <span className="text-gradient-gold">priser</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {achievements.map((achievement, index) => (
              <div
                key={index}
                className="bg-card rounded-xl p-8 border border-border text-center card-hover"
              >
                <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-6">
                  <Award className="w-8 h-8 text-accent" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {achievement.title}
                </h3>
                <p className="text-muted-foreground">
                  {achievement.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </Layout>
  );
};

export default OmOs;
