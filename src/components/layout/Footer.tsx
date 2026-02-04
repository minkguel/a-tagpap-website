import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Facebook } from "lucide-react";
import { navigation, siteConfig } from "@/data/siteContent";
import logo from "@/assets/logo.jpg";
import { getActivePhoneNumber } from "@/utils/phoneRouting";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [activePhone, setActivePhone] = useState(getActivePhoneNumber());

  useEffect(() => {
    const updatePhoneNumber = () => {
      setActivePhone(getActivePhoneNumber());
    };
    const interval = setInterval(updatePhoneNumber, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer className="bg-primary text-primary-foreground">
      {/* Main Footer */}
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-6">
              <img
                src={logo}
                alt="aTag ApS Logo"
                className="h-14 w-14 rounded-full object-cover"
              />
              <div>
                <span className="font-bold text-xl text-white">{siteConfig.name}</span>
                <span className="block text-sm text-white/70">{siteConfig.tagline}</span>
              </div>
            </Link>
            <p className="text-white/70 text-sm leading-relaxed mb-6">
              {siteConfig.description}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-6 text-white">Sider</h3>
            <ul className="space-y-3">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    to={item.href}
                    className="text-white/70 hover:text-accent transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/privatlivspolitik"
                  className="text-white/70 hover:text-accent transition-colors"
                >
                  Privatlivspolitik
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-lg mb-6 text-white">Services</h3>
            <ul className="space-y-3">
              <li className="text-white/70">Fladt tag</li>
              <li className="text-white/70">Listedækning</li>
              <li className="text-white/70">Glatdækning</li>
              <li className="text-white/70">Sedumtag / Grønt tag</li>
              <li className="text-white/70">Tagisolering</li>
              <li className="text-white/70">Tagservice</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-lg mb-6 text-white">Kontakt</h3>
            <ul className="space-y-4">
              <li>
                <a
                  href={`tel:${activePhone.number}`}
                  className="flex items-start gap-3 text-white/70 hover:text-accent transition-colors"
                >
                  <Phone className="w-5 h-5 mt-0.5 flex-shrink-0" />
                  <span>{activePhone.number}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-start gap-3 text-white/70 hover:text-accent transition-colors"
                >
                  <Mail className="w-5 h-5 mt-0.5 flex-shrink-0" />
                  <span>{siteConfig.email}</span>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-white/70">
                  <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="block">{siteConfig.address.street}</span>
                    <span className="block">{siteConfig.address.city}</span>
                    <span className="block">{siteConfig.address.country}</span>
                  </div>
                </div>
              </li>
              <li>
                <a
                  href={siteConfig.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-white/70 hover:text-accent transition-colors"
                >
                  <Facebook className="w-5 h-5 mt-0.5 flex-shrink-0" />
                  <span>Facebook</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container-custom py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/50 text-sm">
            © {currentYear} A Tagpap ApS. Alle rettigheder forbeholdes.
          </p>
          <p className="text-white/50 text-sm">
            CVR: {siteConfig.cvr}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
