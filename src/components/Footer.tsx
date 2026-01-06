import { Phone, Mail, MapPin, Facebook, Instagram, Youtube, Linkedin, BadgeCheck, Clock3, Globe, Building2 } from "lucide-react";
import site from "@/content/siteConfig";

const Footer = () => {
  return (
    <footer id="contact" className="bg-[#0B0B0D] text-white border-t border-white/10">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <img src={site.images.logo} alt={`${site.businessName} logo`} className="w-12 h-12 object-contain" />
              <div>
                <span className="font-bold text-lg leading-tight text-white">{site.businessName}</span>
                <span className="block text-xs text-white/60 -mt-1">{site.category}</span>
              </div>
            </div>
            <p className="text-white/70 mb-6 leading-relaxed">
              Simplified bathrooms, countertops, and flooring with clear communication, clean workmanship, and organized schedules.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-[#C8A45D] transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-[#C8A45D] transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-[#C8A45D] transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-[#C8A45D] transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {["Home", "Services", "Process", "Gallery", "Reviews", "Contact"].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase().replace(" ", "-")}`}
                    className="text-white/70 hover:text-[#C8A45D] transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-lg mb-6">Remodeling Services</h4>
            <ul className="space-y-3">
              {site.services.map((service) => (
                <li key={service.title}>
                  <a href="#services" className="text-white/70 hover:text-[#C8A45D] transition-colors">
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold text-lg mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Building2 className="w-5 h-5 text-[#C8A45D] mt-1 shrink-0" />
                <span className="text-white/70">{site.businessName}</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#C8A45D] mt-1 shrink-0" />
                <div>
                  <a
                    href={`tel:${site.phoneTel}`}
                    className="block text-white hover:text-[#C8A45D] transition-colors"
                  >
                    {site.phoneDisplay}
                  </a>
                  <span className="text-sm text-white/60">Call/Text • {site.hours}</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#C8A45D] mt-1 shrink-0" />
                <span className="text-white/70">{site.email}</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#C8A45D] mt-1 shrink-0" />
                <a href={site.mapsUrl} className="text-white/70 hover:text-[#C8A45D] transition-colors">
                  Serving local homeowners
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Globe className="w-5 h-5 text-[#C8A45D] mt-1 shrink-0" />
                <a href={site.websiteUrl} className="text-white/70 hover:text-[#C8A45D] transition-colors">
                  simplifiedhomeremodeling.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <BadgeCheck className="w-5 h-5 text-[#C8A45D] mt-1 shrink-0" />
                <span className="text-white/70">{site.accreditationLabel}</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock3 className="w-5 h-5 text-[#C8A45D] mt-1 shrink-0" />
                <span className="text-white/70">{site.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-sm text-white/60">
          <p>
            {site.serviceArea}
          </p>
          <p>
            © {new Date().getFullYear()} {site.businessName}. {site.phoneDisplay} • {site.accreditationLabel}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
