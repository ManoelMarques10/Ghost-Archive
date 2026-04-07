const Footer = () => {
  return (
    <footer className="py-24 px-6 md:px-16 lg:px-24 border-t border-white/5 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 md:gap-8 mb-24">
          <div className="md:col-span-2">
            <h3 className="font-serif-display text-4xl font-light tracking-[0.2em] mb-8 [font-family:'Metal_Mania',cursive]">
              GHOST ARCHIVE
            </h3>
            <p className="font-sans-body text-xs leading-relaxed text-muted-foreground max-w-sm tracking-widest uppercase opacity-60">
              Onde a memória se torna tecido. Peças atemporais nascidas da nostalgia e da impermanência.
            </p>
          </div>
          
          <div>
            <h4 className="font-sans-body text-[10px] tracking-[0.4em] uppercase text-foreground mb-8">Navegação</h4>
            <ul className="space-y-4">
              <li><a href="#hero" className="font-sans-body text-[10px] tracking-[0.3em] uppercase text-muted-foreground hover:text-foreground transition-colors">Início</a></li>
              <li><a href="#collection" className="font-sans-body text-[10px] tracking-[0.3em] uppercase text-muted-foreground hover:text-foreground transition-colors">Coleção</a></li>
              <li><a href="#vision" className="font-sans-body text-[10px] tracking-[0.3em] uppercase text-muted-foreground hover:text-foreground transition-colors">Visão</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-sans-body text-[10px] tracking-[0.4em] uppercase text-foreground mb-8">Social</h4>
            <ul className="space-y-4">
              <li><a href="#" className="font-sans-body text-[10px] tracking-[0.3em] uppercase text-muted-foreground hover:text-foreground transition-colors">Instagram</a></li>
              <li><a href="#" className="font-sans-body text-[10px] tracking-[0.3em] uppercase text-muted-foreground hover:text-foreground transition-colors">Shopee</a></li>
            </ul>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 pt-12 border-t border-white/5">
          <p className="font-sans-body text-[8px] tracking-[0.4em] uppercase text-muted-foreground/40">
            © 2026 Ghost Archive. Todos os direitos reservados.
          </p>
          <div className="flex gap-12">
            <span className="font-sans-body text-[8px] tracking-[0.4em] uppercase text-muted-foreground/40 hover:text-muted-foreground cursor-pointer transition-colors">Privacidade</span>
            <span className="font-sans-body text-[8px] tracking-[0.4em] uppercase text-muted-foreground/40 hover:text-muted-foreground cursor-pointer transition-colors">Termos</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
