import { Linkedin, Twitter, Mail, Diamond } from "lucide-react";
import ueoLogo from "@/assets/ueo-logo.jpg";

const footerLinks = {
  services: [
    { label: "SaaS & PaaS Solutions", href: "#services" },
    { label: "Enterprise Architecture", href: "#services" },
    { label: "Business Analysis", href: "#services" },
    { label: "Software Development", href: "#services" },
  ],
  company: [
    { label: "About Us", href: "#about" },
    { label: "Our Methodology", href: "#about" },
    { label: "Industries", href: "#industries" },
    { label: "Contact", href: "#contact" },
  ],
};

export function Footer() {
  const handleNavClick = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-foreground py-14 sm:py-20 lg:py-24 relative">
      {/* Top Border */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      
      <div className="container-wide">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 sm:gap-12 lg:gap-16 mb-14 sm:mb-20">
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-4 mb-6">
              <img
                src={ueoLogo}
                alt="UEO Group"
                className="h-14 w-14 object-cover"
              />
              <span className="font-light text-xl text-white tracking-tight">
                UEO Group
              </span>
            </div>
            <p className="text-white/40 leading-relaxed mb-8 font-light">
              Premier South African IT consultancy driving digital transformation
              through strategic innovation and excellence.
            </p>
            <div className="flex gap-3">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 border border-white/20 flex items-center justify-center hover:border-gold/50 hover:bg-gold/10 transition-all duration-500 group"
              >
                <Linkedin className="w-4 h-4 text-white/60 group-hover:text-gold transition-colors duration-500" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 border border-white/20 flex items-center justify-center hover:border-gold/50 hover:bg-gold/10 transition-all duration-500 group"
              >
                <Twitter className="w-4 h-4 text-white/60 group-hover:text-gold transition-colors duration-500" />
              </a>
              <a
                href="mailto:solutions@ueogroup.co.za"
                className="w-11 h-11 border border-white/20 flex items-center justify-center hover:border-gold/50 hover:bg-gold/10 transition-all duration-500 group"
              >
                <Mail className="w-4 h-4 text-white/60 group-hover:text-gold transition-colors duration-500" />
              </a>
            </div>
          </div>

          {/* Services Links */}
          <div>
            <h4 className="text-gold text-xs font-medium mb-6 tracking-luxury uppercase">
              Services
            </h4>
            <ul className="space-y-4">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className="text-white/50 hover:text-gold transition-colors duration-300 font-light text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-gold text-xs font-medium mb-6 tracking-luxury uppercase">
              Company
            </h4>
            <ul className="space-y-4">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className="text-white/50 hover:text-gold transition-colors duration-300 font-light text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-gold text-xs font-medium mb-6 tracking-luxury uppercase">
              Contact
            </h4>
            <ul className="space-y-4 text-white/50 font-light text-sm">
              <li>
                <a
                  href="mailto:solutions@ueogroup.co.za"
                  className="hover:text-gold transition-colors duration-300"
                >
                  solutions@ueogroup.co.za
                </a>
              </li>
              <li>
                <a
                  href="tel:+27738515362"
                  className="hover:text-gold transition-colors duration-300"
                >
                  +27 73 851 5362
                </a>
              </li>
              <li>Gauteng, South Africa</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-10 flex flex-col sm:flex-row justify-between items-center gap-6">
          <p className="text-white/30 text-sm font-light">
            © {new Date().getFullYear()} UEO Group. All rights reserved.
          </p>
          <div className="flex items-center gap-3">
            <div className="w-6 h-px bg-gold/40" />
            <Diamond className="w-3 h-3 text-gold/40" />
            <p className="text-white/30 text-sm font-light italic">
              Where vision meets execution
            </p>
            <Diamond className="w-3 h-3 text-gold/40" />
            <div className="w-6 h-px bg-gold/40" />
          </div>
        </div>
      </div>
    </footer>
  );
}
