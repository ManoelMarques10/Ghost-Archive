
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import logoClean from "@/assets/logo-clean.png";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrolled(window.scrollY > 50);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Início", href: "#hero", label: "Ir para o início" },
    { name: "Coleção", href: "#collection", label: "Ver coleção" },
    { name: "Visão", href: "#vision", label: "Nossa visão" },
    { name: "Instagram", href: "https://instagram.com", target: "_blank", label: "Seguir no Instagram" },
    { name: "Shopee", href: "https://shopee.ph", target: "_blank", label: "Loja na Shopee" },
  ];

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 w-full z-50 transition-all duration-500 px-6 py-6 md:px-16 lg:px-24",
        scrolled ? "bg-background/80 backdrop-blur-md py-4 border-b border-white/5" : "bg-transparent"
      )}
      aria-label="Navegação principal"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <a 
          href="#hero" 
          className="font-cybersigilism text-2xl tracking-[0.1em] font-light hover:opacity-70 transition-opacity"
          aria-label="Ghost Archive Home"
        >
          GA
        </a>

        <div className="flex gap-8 md:gap-12">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              target={link.target}
              rel={link.target ? "noopener noreferrer" : undefined}
              className="font-sans-body text-[10px] tracking-[0.4em] uppercase text-muted-foreground hover:text-foreground transition-colors"
              aria-label={link.label}
            >
              {link.name}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
