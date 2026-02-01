import { useState, useEffect, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import { X } from "lucide-react";
import Layout from "@/components/layout/Layout";
import PageHero from "@/components/shared/PageHero";
import CTA from "@/components/home/CTA";
import { projects, projectCategories } from "@/data/siteContent";
import { cn } from "@/lib/utils";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";

const Projekter = () => {
  const [searchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);
  const filterSectionRef = useRef<HTMLDivElement>(null);

  // Read category from URL query parameter on mount and scroll to filters
  useEffect(() => {
    const categoryFromUrl = searchParams.get("category");
    if (categoryFromUrl) {
      setSelectedCategory(categoryFromUrl);
      // Scroll to filter section after a short delay to ensure page is loaded
      setTimeout(() => {
        filterSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    }
  }, [searchParams]);

  const filteredProjects = selectedCategory === "all"
    ? projects
    : projects.filter((project) =>
      project.category.includes(selectedCategory)
    );

  return (
    <Layout>
      <PageHero
        badge="Vores Arbejde"
        title="Projekter"
        subtitle="Se eksempler på vores arbejde. Fra private villaer til store erhvervsbygninger - vi har erfaring med alle typer projekter."
      />

      {/* Filter & Gallery */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          {/* Category Filter */}
          <div ref={filterSectionRef} className="flex flex-wrap justify-center gap-3 mb-12">
            {projectCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={cn(
                  "px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200",
                  selectedCategory === category.id
                    ? "bg-accent text-accent-foreground shadow-gold"
                    : "bg-secondary text-muted-foreground hover:bg-secondary/80 hover:text-foreground"
                )}
              >
                {category.name}
              </button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="group bg-card rounded-xl overflow-hidden border border-border card-hover cursor-pointer"
                onClick={() => setSelectedProject(project)}
              >
                <div className="aspect-[4/3] bg-secondary relative img-zoom">
                  {project.images && project.images.length > 0 ? (
                    <img
                      src={project.images[0]}
                      alt={`Project ${project.id}`}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-primary/10 flex items-center justify-center">
                      <span className="text-muted-foreground/50 text-sm">Billede kommer snart</span>
                    </div>
                  )}
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-primary/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="text-white font-medium">Se billede</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-16">
              <p className="text-muted-foreground">
                Ingen projekter fundet i denne kategori.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Project Modal */}
      <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
        <DialogContent className="max-w-4xl p-0 overflow-hidden">
          <DialogTitle className="sr-only">
            Project Image
          </DialogTitle>
          {selectedProject && (
            <div className="relative bg-secondary">
              {selectedProject.images && selectedProject.images.length > 0 ? (
                <img
                  src={selectedProject.images[0]}
                  alt={`Project ${selectedProject.id}`}
                  className="w-full h-auto object-contain max-h-[90vh]"
                />
              ) : (
                <div className="w-full aspect-video bg-primary/10 flex items-center justify-center">
                  <span className="text-muted-foreground/50">Billede kommer snart</span>
                </div>
              )}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 flex items-center justify-center hover:bg-white transition-colors"
                aria-label="Luk"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <CTA />
    </Layout>
  );
};

export default Projekter;
