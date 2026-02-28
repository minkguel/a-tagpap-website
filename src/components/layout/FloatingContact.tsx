import { Phone, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { siteConfig } from "@/data/siteContent";
import { cn } from "@/lib/utils";
import useActivePhone from "@/hooks/useActivePhone";

const FloatingContact = () => {
  const activePhone = useActivePhone();

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
      {/* Email/Contact */}
      <Link
        to="/kontakt"
        className={cn(
          "w-14 h-14 rounded-full bg-primary shadow-navy flex items-center justify-center",
          "hover:scale-110 transition-transform duration-200",
          "text-primary-foreground"
        )}
        aria-label="Kontakt os"
      >
        <MessageCircle className="w-6 h-6" />
      </Link>

      {/* Phone */}
      <a
        href={`tel:${activePhone.number}`}
        className={cn(
          "w-14 h-14 rounded-full bg-accent shadow-gold flex items-center justify-center",
          "hover:scale-110 transition-transform duration-200",
          "text-accent-foreground"
        )}
        aria-label="Ring til os"
      >
        <Phone className="w-6 h-6" />
      </a>
    </div>
  );
};

export default FloatingContact;
