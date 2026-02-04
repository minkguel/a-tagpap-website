import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { navigation, siteConfig } from "@/data/siteContent";
import logo from "@/assets/logo.jpg";
import { cn } from "@/lib/utils";
import { getActivePhoneNumber } from "@/utils/phoneRouting";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activePhone, setActivePhone] = useState(getActivePhoneNumber());
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const updatePhoneNumber = () => {
      setActivePhone(getActivePhoneNumber());
    };
    const interval = setInterval(updatePhoneNumber, 60000);
    return () => clearInterval(interval);
  }, []);

  // Close menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "glass shadow-soft py-2"
          : "bg-transparent py-4"
      )}
    >
      <div className="container-custom">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <img
              src={logo}
              alt="A Tagpap"
              className="h-16 w-16 rounded-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="hidden sm:block">
              <span className={cn(
                "font-bold text-xl transition-colors",
                scrolled ? "text-primary" : "text-white"
              )}>
                {siteConfig.name}
              </span>
              <span className={cn(
                "block text-sm transition-colors",
                scrolled ? "text-muted-foreground" : "text-white/80"
              )}>
                {siteConfig.tagline}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navigation.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className={cn(
                  "link-underline text-sm font-medium transition-colors",
                  location.pathname === item.href
                    ? scrolled ? "text-accent" : "text-accent"
                    : scrolled ? "text-foreground hover:text-accent" : "text-white hover:text-accent"
                )}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* CTA & Mobile Menu Toggle */}
          <div className="flex items-center gap-4">
            <a
              href={`tel:${activePhone.number}`}
              className="hidden md:flex items-center gap-2"
            >
              <Button
                variant="default"
                size="sm"
                className="bg-accent hover:bg-accent/90 text-accent-foreground btn-gold-glow"
              >
                <Phone className="w-4 h-4 mr-2" />
                Ring til os
              </Button>
            </a>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={cn(
                "lg:hidden p-2 rounded-md transition-colors",
                scrolled ? "text-foreground" : "text-white"
              )}
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          "lg:hidden absolute top-full left-0 right-0 bg-card shadow-lg transition-all duration-300 overflow-hidden",
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <nav className="container-custom py-6 flex flex-col gap-4">
          {navigation.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className={cn(
                "text-lg font-medium py-2 transition-colors",
                location.pathname === item.href
                  ? "text-accent"
                  : "text-foreground hover:text-accent"
              )}
            >
              {item.name}
            </Link>
          ))}
          <a
            href={`tel:${activePhone.number}`}
            className="mt-4"
          >
            <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
              <Phone className="w-4 h-4 mr-2" />
              {activePhone.number}
            </Button>
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
