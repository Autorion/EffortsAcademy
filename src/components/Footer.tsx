import { Mail, Phone } from "lucide-react";
import AcademyBrand from "./brand/AcademyBrand";
import { Link } from "react-router-dom";
import { SocialIcons } from "./Header";

const footerLinks = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Gallery", path: "/gallery" },
  { label: "Services", path: "/services" },
  { label: "Schemes", path: "/schemes" },
  { label: "Register", path: "/register" },
  { label: "Contact", path: "/contact" },
];

const Footer = () => (
  <footer className="bg-foreground text-primary-foreground">
    <div className="mx-auto max-w-7xl px-4 py-6 md:py-9 lg:px-8">
      <div className="grid gap-5 md:grid-cols-3">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <AcademyBrand footer />
          </div>
          <p className="text-primary-foreground/80 text-sm leading-relaxed">
            Classes 1–10 · Shaniwar Peth, Pune
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-heading text-base font-semibold mb-2">Quick Links</h4>
          <div className="grid grid-cols-3 gap-2 md:grid-cols-2">
            {footerLinks.map((link) => (
              <Link
                key={link.label}
                to={link.path}
                className="text-sm text-primary-foreground/80 transition-colors hover:text-primary-foreground"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="min-w-0">
          <div className="flex flex-col items-start text-sm">
            <a className="inline-flex items-center gap-2 min-h-9 hover:underline" href="tel:+919823618142">
              <Phone size={16} aria-hidden="true" /> +91 98236 18142
            </a>
            <a className="inline-flex items-center gap-2 min-h-9 max-w-full hover:underline" href="mailto:milindkothavade71@gmail.com">
              <Mail size={16} className="shrink-0" aria-hidden="true" />
              <span className="[overflow-wrap:anywhere]">milindkothavade71@gmail.com</span>
            </a>
          </div>
          <SocialIcons className="mt-2 [&_a]:text-white [&_a]:bg-white/10" />
        </div>
      </div>
      <div className="mt-5 border-t border-white/15 pt-4 text-center text-xs text-white/70">
        © {new Date().getFullYear()} Efforts Academy
      </div>
    </div>
  </footer>
);
export default Footer;
