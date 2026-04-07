import logoClean from "@/assets/logo-clean.png";

const VisionSection = () => {
  return (
    <section className="py-32 md:py-64 px-6 md:px-16 lg:px-24 border-t border-white/5 bg-gradient-to-b from-background to-secondary/10">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-24 md:gap-32 items-center">
          <div className="animate-fade-in">
            <p className="font-sans-body text-[10px] tracking-[0.5em] uppercase text-muted-foreground/60 mb-6">
              Manifesto
            </p>
            <h2 className="text-5xl md:text-7xl font-serif-display font-light italic text-foreground mb-12 leading-tight">
              A Visão
            </h2>
            <div className="space-y-8 border-l border-white/5 pl-8 md:pl-12">
              <p className="font-sans-body text-sm md:text-base leading-relaxed text-muted-foreground/80 italic">
                "Ghost Archive existe no espaço entre o que foi e o que permanece."
              </p>
              <p className="font-sans-body text-sm md:text-base leading-relaxed text-muted-foreground/80">
                Cada peça é uma relíquia de emoção — roupas nascidas do peso silencioso 
                da memória, da nostalgia e da beleza encontrada na impermanência.
              </p>
              <p className="font-sans-body text-sm md:text-base leading-relaxed text-muted-foreground/80">
                Não seguimos estações. Seguimos sombras. Nossas coleções são 
                meditações sobre as coisas não ditas, os momentos que nos assombram 
                gentilmente.
              </p>
            </div>
          </div>

          <div className="flex items-center justify-center relative">
            <div className="absolute inset-0 bg-foreground/5 blur-[120px] rounded-full animate-pulse" />
            <h2 className="text-[10rem] md:text-[15rem] font-light text-foreground opacity-[0.03] [font-family:'Metal_Mania',cursive] rotate-[-12deg] select-none hover:opacity-10 transition-opacity duration-1000">
              GA
            </h2>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VisionSection;
