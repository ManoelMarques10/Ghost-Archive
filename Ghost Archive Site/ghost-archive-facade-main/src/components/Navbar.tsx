
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import logoClean from "@/assets/logo-clean.png";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Início", href: "#hero" },
    { name: "Coleção", href: "#collection" },
    { name: "Visão", href: "#vision" },
    { name: "Instagram", href: "https://instagram.com", target: "_blank" },
    { name: "Shopee", href: "https://shopee.ph", target: "_blank" },
  ];

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 w-full z-50 transition-all duration-500 px-6 py-6 md:px-16 lg:px-24",
        scrolled ? "bg-background/80 backdrop-blur-md py-4 border-b border-white/5" : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <a 
          href="#hero" 
          className="font-serif-display text-2xl tracking-[0.1em] font-light hover:opacity-70 transition-opacity"
          style={{ fontFamily: "'Metal Mania', cursive" }}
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
