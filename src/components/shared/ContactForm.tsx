import { useState } from "react";
import { Send, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

const ContactForm = () => {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    consent: false,
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const value = e.target.type === "checkbox"
      ? (e.target as HTMLInputElement).checked
      : e.target.value;

    setFormData({
      ...formData,
      [e.target.name]: value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Prepare form data for Web3Forms
      const formDataToSend = new FormData();
      formDataToSend.append("access_key", import.meta.env.VITE_WEB3FORMS_ACCESS_KEY);
      formDataToSend.append("subject", "Ny henvendelse fra A Tagpap's hjemmeside");

      // Custom Danish greeting and message
      formDataToSend.append("from_name", "A Tagpap's Hjemmeside");
      formDataToSend.append("replyto", formData.email);
      formDataToSend.append("botcheck", ""); // Spam protection

      // Form fields with Danish labels
      formDataToSend.append("Navn", formData.name);
      formDataToSend.append("Email", formData.email);
      formDataToSend.append("Telefon", formData.phone);
      formDataToSend.append("Besked", formData.message);

      // Submit to Web3Forms API
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formDataToSend,
      });

      const data = await response.json();

      if (data.success) {
        // Track conversion in Google Ads
        if (typeof window !== 'undefined' && (window as any).gtag_report_conversion) {
          (window as any).gtag_report_conversion();
        }

        toast({
          title: "Tak for din besked!",
          description: "Vi vender tilbage hurtigst muligt.",
        });

        // Reset form
        setFormData({
          name: "",
          email: "",
          phone: "",
          message: "",
          consent: false,
        });
      } else {
        throw new Error("Form submission failed");
      }
    } catch (error) {
      toast({
        title: "Noget gik galt",
        description: "Prøv venligst igen eller ring til os direkte.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="name">Navn *</Label>
          <Input
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Dit fulde navn"
            required
            className="h-12"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email *</Label>
          <Input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="din@email.dk"
            required
            className="h-12"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="phone">Telefon</Label>
        <Input
          id="phone"
          name="phone"
          type="tel"
          value={formData.phone}
          onChange={handleChange}
          placeholder="+45 12 34 56 78"
          className="h-12"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="message">Besked *</Label>
        <Textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder="Fortæl os om dit projekt..."
          required
          rows={5}
          className="resize-none"
        />
      </div>

      <div className="flex items-start gap-3 pt-2">
        <input
          type="checkbox"
          id="consent"
          name="consent"
          checked={formData.consent}
          onChange={handleChange}
          required
          className="mt-1 w-4 h-4 rounded border-gray-300 text-accent focus:ring-accent"
        />
        <Label htmlFor="consent" className="text-sm text-muted-foreground font-normal leading-tight cursor-pointer">
          Jeg accepterer <a href="/privatlivspolitik" target="_blank" className="text-accent hover:underline">privatlivspolitikken</a> og giver samtykke til, at A Tagpap ApS må opbevare og behandle mine oplysninger til at besvare min henvendelse.
        </Label>
      </div>

      <Button
        type="submit"
        size="lg"
        disabled={isLoading}
        className="w-full bg-accent hover:bg-accent/90 text-accent-foreground btn-gold-glow h-12"
      >
        {isLoading ? (
          <>
            <Loader2 className="mr-2 w-5 h-5 animate-spin" />
            Sender...
          </>
        ) : (
          <>
            Send besked
            <Send className="ml-2 w-5 h-5" />
          </>
        )}
      </Button>
    </form>
  );
};

export default ContactForm;
