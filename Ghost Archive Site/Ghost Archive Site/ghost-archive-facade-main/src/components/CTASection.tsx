const CTASection = () => {
  return (
    <section className="py-48 md:py-64 px-6 text-center border-t border-white/5 relative overflow-hidden">
      <div className="absolute inset-0 bg-primary/[0.02] -skew-y-6 translate-y-24" />
      
      <div className="max-w-3xl mx-auto relative z-10">
        <p className="font-sans-body text-[10px] tracking-[0.6em] uppercase text-muted-foreground/60 mb-8">
          Archive Access
        </p>
        <h2 className="text-5xl md:text-8xl font-serif-display font-light italic text-foreground mb-16 leading-tight">
          Onde a alma encontra <br /> seu fragmento.
        </h2>
        
        <div className="flex flex-col md:flex-row items-center justify-center gap-6">
          <a
            href="https://shopee.ph"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center justify-center border border-foreground/20 px-16 py-5 overflow-hidden transition-all duration-500 hover:border-foreground"
          >
            <div className="absolute inset-0 bg-foreground translate-y-[101%] group-hover:translate-y-0 transition-transform duration-500" />
            <span className="relative z-10 font-sans-body text-[10px] tracking-[0.4em] uppercase text-foreground group-hover:text-background transition-colors duration-500">
              Comprar na Shopee
            </span>
          </a>
          
          <button className="font-sans-body text-[10px] tracking-[0.4em] uppercase text-muted-foreground hover:text-foreground transition-colors py-4 px-8">
            Ver Lookbook
          </button>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
