import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Home, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <Layout>
      <section className="min-h-screen flex items-center justify-center bg-background pt-20">
        <div className="container-custom">
          <div className="text-center max-w-lg mx-auto">
            <div className="text-8xl font-bold text-accent mb-6">404</div>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Siden blev ikke fundet
            </h1>
            <p className="text-muted-foreground text-lg mb-8">
              Beklager, men den side du leder efter eksisterer ikke eller er blevet flyttet.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/">
                <Button className="bg-accent hover:bg-accent/90 text-accent-foreground btn-gold-glow">
                  <Home className="mr-2 w-4 h-4" />
                  Gå til forsiden
                </Button>
              </Link>
              <Button
                variant="outline"
                onClick={() => window.history.back()}
                className="border-border"
              >
                <ArrowLeft className="mr-2 w-4 h-4" />
                Gå tilbage
              </Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default NotFound;
