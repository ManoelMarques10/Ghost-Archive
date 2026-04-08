import { useEffect } from "react";
import logoName from "@/assets/logo-name.png";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrolled = window.scrollY;
          const element = document.getElementById("hero-bg");
          if (element) {
            element.style.transform = `translate3d(0, ${scrolled * 0.4}px, 0)`;
          }
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div
        id="hero-bg"
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-110"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="absolute inset-0 bg-background/80 backdrop-blur-[1px]" />
        <div className="absolute inset-0 bg-noise" />
      </div>

      <div className="relative z-10 flex flex-col items-center gap-16 px-6 text-center">
        <div className="flex flex-col items-center animate-fade-in drop-shadow-[0_0_30px_rgba(255,255,255,0.05)]">
          <h1 className="text-7xl md:text-9xl lg:text-[12rem] font-light text-foreground tracking-[0.2em] leading-none font-cybersigilism hover:scale-[1.02] transition-transform duration-1000 hover:text-glow">
            GHOST
          </h1>
          <h1 className="text-7xl md:text-9xl lg:text-[12rem] font-light text-foreground tracking-[0.2em] leading-none font-cybersigilism -mt-6 md:-mt-10 hover:scale-[1.02] transition-transform duration-1000 delay-75 hover:text-glow">
            ARCHIVE
          </h1>
        </div>
        
        <div className="flex flex-col items-center gap-8">
          <p className="font-sans-body text-xs md:text-sm tracking-[0.6em] uppercase text-muted-foreground/80 animate-fade-up animation-delay-400">
            Onde a memória se torna tecido
          </p>
          <div className="w-px h-24 bg-gradient-to-b from-transparent via-muted-foreground/50 to-transparent animate-fade-up animation-delay-600" />
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-40 hover:opacity-100 transition-opacity duration-500 animate-pulse">
        <span className="font-sans-body text-[8px] tracking-[0.4em] uppercase text-muted-foreground">Scroll</span>
        <div className="w-px h-8 bg-foreground/20" />
      </div>
    </section>
  );
};

export default HeroSection;
