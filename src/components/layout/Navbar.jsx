import * as React from "react";
import { Menu, X } from "lucide-react";
import { Button } from "../ui/button";
import { NAV_LINKS } from "../../data/constants";
import { getWhatsAppLink } from "../../utils/whatsapp";
import { cn } from "../../lib/utils";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 z-50 w-full transition-all duration-300",
        isScrolled
          ? "border-b border-cocoa-200/60 bg-cream/80 backdrop-blur-md py-3"
          : "bg-transparent py-5"
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brick-600 font-bold text-cream">
            DRN
          </div>
          <div>
            <p className="font-display text-lg font-bold leading-none text-cocoa-900">
              Dapur Rasa Nusantara
            </p>
            <p className="text-[10px] uppercase tracking-[0.2em] text-cocoa-500">
              Catering Nusantara
            </p>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-cocoa-700 transition-colors hover:text-brick-600"
            >
              {link.label}
            </a>
          ))}
          <Button href={getWhatsAppLink()} target="_blank" size="sm">
            Pesan Sekarang
          </Button>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          className="rounded-full p-2 text-cocoa-700 md:hidden"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 w-full animate-in fade-in slide-in-from-top-5 bg-cream border-b border-cocoa-100 px-6 py-8 md:hidden">
          <nav className="flex flex-col gap-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-lg font-medium text-cocoa-900"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <Button
              href={getWhatsAppLink()}
              target="_blank"
              className="w-full"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Pesan Sekarang via WhatsApp
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
