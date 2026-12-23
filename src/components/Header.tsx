import { Menu, X, ChevronDown, MessageCircle, Facebook, Youtube, Linkedin } from "lucide-react";
import AcademyBrand from "./brand/AcademyBrand";
import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";

const serviceAnchors: Record<string, string> = {
  "1st – 4th Standard Coaching": "coaching-1-4",
  "5th – 7th Standard Coaching": "coaching-5-7",
  "8th – 10th Standard Coaching": "coaching-8-10",
  "Doubt Solving Sessions": "doubt-solving",
  "Weekly Test Series": "weekly-tests"
};

const navLinks = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Gallery", path: "/gallery" },
  {
    label: "Services",
    path: "/services",
    dropdown: [
      "1st – 4th Standard Coaching",
      "5th – 7th Standard Coaching",
      "8th – 10th Standard Coaching",
      "Doubt Solving Sessions",
      "Weekly Test Series",
    ],
  },
  {
    label: "Schemes",
    path: "/schemes",
    dropdown: [
      "Scholarship Scheme",
      "Early Admission Offer",
      "Referral Program",
      "Merit Based Discount",
    ],
  },
  { label: "Register", path: "/register" },
  { label: "Contact Us", path: "/contact" },
];

const socialLinks = [
  { icon: MessageCircle, href: "https://wa.me/919823618142", label: "WhatsApp" },
  { icon: Facebook, href: "https://www.facebook.com/share/19QKU9sfkQ/", label: "Facebook" },
  { icon: Youtube, href: "https://youtube.com", label: "YouTube" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/dr-milind-r-kothavade-85071b161?utm_source=share_via&utm_content=profile&utm_medium=member_android", label: "LinkedIn" },
];

export const SocialIcons = ({ className = "" }: { className?: string }) => (
  <div className={`flex items-center gap-3 ${className}`}>
    {socialLinks.map((s) => (
      <a
        key={s.label}
        href={s.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={s.label}
        className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary transition-all duration-300 hover:bg-primary hover:text-primary-foreground hover:scale-110"
      >
        <s.icon size={17} aria-hidden="true" />
      </a>
    ))}
  </div>
);

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const location = useLocation();
  const toggleRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!mobileOpen) return;
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        setOpenDropdown(null);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onEscape);
    return () => window.removeEventListener("keydown", onEscape);
  }, [mobileOpen]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [location.key]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled ? "bg-card/95 backdrop-blur-md nav-shadow" : "bg-card"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 lg:px-8">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <AcademyBrand />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <div
              key={link.label}
              className="relative"
              onMouseEnter={() => link.dropdown && setOpenDropdown(link.label)}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <Link
                to={link.path}
                className={`flex items-center gap-1 rounded-lg px-4 py-2 font-medium transition-colors duration-200 ${
                  location.pathname === link.path
                    ? "bg-primary/10 text-primary"
                    : "text-foreground/70 hover:bg-muted hover:text-foreground"
                }`}
              >
                {link.label}
                {link.dropdown && (
                  <i className="fas fa-chevron-down ml-1 text-[10px] transition-transform duration-200" style={{ transform: openDropdown === link.label ? "rotate(180deg)" : "" }}></i>
                )}
              </Link>
              {link.dropdown && openDropdown === link.label && (
                <div className="absolute left-0 top-full z-50 min-w-[240px] rounded-xl border bg-card p-2 card-shadow">
                  {link.dropdown.map((item) => (
                    <Link
                      key={item}
                      to={link.path === "/services" && serviceAnchors[item] ? `${link.path}#${serviceAnchors[item]}` : link.path}
                      onClick={() => { setMobileOpen(false); setOpenDropdown(null); }}
                      className="block rounded-lg px-4 py-2.5 text-sm text-foreground/70 transition-colors duration-200 hover:bg-primary/10 hover:text-primary"
                    >
                      {item}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Social + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <SocialIcons className="hidden xl:flex" />
          <button
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-foreground transition-colors hover:bg-muted lg:hidden"
            ref={toggleRef}
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="academy-mobile-nav"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <nav id="academy-mobile-nav" aria-label="Mobile navigation" className="academy-mobile-nav border-t bg-card px-4 pb-4 lg:hidden">
          {navLinks.map((link) => (
            <div key={link.label}>
              <div className="flex items-center justify-between">
                <Link
                  to={link.path}
                  className={`block w-full rounded-lg px-4 py-3 font-medium transition-colors ${
                    location.pathname === link.path
                      ? "text-primary"
                      : "text-foreground/70 hover:text-foreground"
                  }`}
                >
                  {link.label}
                </Link>
                {link.dropdown && (
                  <button
                    onClick={() => setOpenDropdown(openDropdown === link.label ? null : link.label)}
                    className="flex h-11 w-11 shrink-0 items-center justify-center text-muted-foreground"
                    type="button"
                    aria-label={`Toggle ${link.label} submenu`}
                    aria-expanded={openDropdown === link.label}
                  >
                    <ChevronDown size={18} aria-hidden="true" className={`transition-transform duration-200 ${openDropdown === link.label ? "rotate-180" : ""}`} />
                  </button>
                )}
              </div>
              {link.dropdown && openDropdown === link.label && (
                <div className="ml-4 border-l-2 border-primary/20 pl-4">
                  {link.dropdown.map((item) => (
                    <Link
                      key={item}
                      to={link.path === "/services" && serviceAnchors[item] ? `${link.path}#${serviceAnchors[item]}` : link.path}
                      onClick={() => { setMobileOpen(false); setOpenDropdown(null); }}
                      className="block py-2 text-sm text-muted-foreground hover:text-primary"
                    >
                      {item}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <div className="mt-4 border-t pt-4">
            <SocialIcons />
          </div>
        </nav>
      )}
    </header>
  );
};

export default Header;
