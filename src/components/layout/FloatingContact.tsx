import { Phone, MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/siteContent";
import { cn } from "@/lib/utils";

const FloatingContact = () => {
  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
      {/* Email/Contact */}
      <a
        href="/kontakt"
        className={cn(
          "w-14 h-14 rounded-full bg-primary shadow-navy flex items-center justify-center",
          "hover:scale-110 transition-transform duration-200",
          "text-primary-foreground"
        )}
        aria-label="Kontakt os"
      >
        <MessageCircle className="w-6 h-6" />
      </a>

      {/* Phone */}
      <a
        href={`tel:${siteConfig.phone}`}
        className={cn(
          "w-14 h-14 rounded-full bg-accent shadow-gold flex items-center justify-center",
          "hover:scale-110 transition-transform duration-200",
          "text-accent-foreground animate-pulse-soft"
        )}
        aria-label="Ring til os"
      >
        <Phone className="w-6 h-6" />
      </a>
    </div>
  );
};

export default FloatingContact;
