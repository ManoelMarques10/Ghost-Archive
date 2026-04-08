import logoClean from "@/assets/logo-clean.png";
import { cn } from "@/lib/utils";
import { useState } from "react";

const products = [
  { 
    id: 1, 
    name: "Em Breve", 
    price: "---", 
    tag: "Em Breve",
    description: "Este item estará disponível em breve no nosso arquivo. Fique atento às atualizações.",
    images: [logoClean],
    colors: []
  },
  { 
    id: 2, 
    name: "Em Breve", 
    price: "---", 
    tag: "Em Breve",
    description: "Este item estará disponível em breve no nosso arquivo. Fique atento às atualizações.",
    images: [logoClean],
    colors: []
  },
  { 
    id: 3, 
    name: "Em Breve", 
    price: "---", 
    tag: "Em Breve",
    description: "Este item estará disponível em breve no nosso arquivo. Fique atento às atualizações.",
    images: [logoClean],
    colors: []
  },
];

const CollectionSection = () => {
  const [activeImageIndices, setActiveImageIndices] = useState<Record<number, number>>({
    1: 0,
    2: 0,
    3: 0
  });

  const nextImage = (productId: number, totalImages: number) => {
    setActiveImageIndices(prev => ({
      ...prev,
      [productId]: (prev[productId] + 1) % totalImages
    }));
  };

  const prevImage = (productId: number, totalImages: number) => {
    setActiveImageIndices(prev => ({
      ...prev,
      [productId]: (prev[productId] - 1 + totalImages) % totalImages
    }));
  };

  const selectColor = (productId: number, index: number) => {
    setActiveImageIndices(prev => ({
      ...prev,
      [productId]: index
    }));
  };

  return (
    <section className="py-32 md:py-48 px-6 md:px-16 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20 md:mb-32">
          <p className="font-sans-body text-xs tracking-[0.4em] uppercase text-muted-foreground mb-4">
            Ghost Archive
          </p>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-serif-display font-light text-foreground">
            First Appearance
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 lg:gap-12">
          {products.map((product, index) => {
            const activeImgIndex = activeImageIndices[product.id];
            const hasMultipleImages = product.images.length > 1;

            return (
              <div
                key={product.id}
                className="group cursor-pointer animate-fade-up border border-white/0 hover:border-white/5 p-4 transition-all duration-500"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="relative overflow-hidden mb-8 bg-secondary/10 backdrop-blur-sm ring-1 ring-white/5 group-hover:ring-white/10 transition-all duration-500 flex flex-col items-center justify-center gap-6 group/card h-[400px] md:h-[500px]">
                  <div className="absolute inset-0 bg-noise opacity-0 group-hover:opacity-10 transition-opacity" />
                  {product.name !== "Em Breve" && (
                    <img
                      src={product.images[activeImgIndex]}
                      alt={product.name}
                      loading="lazy"
                      decoding="async"
                      className={cn(
                        "w-full h-full object-contain transition-all duration-700 ease-in-out",
                        "scale-100 p-2",
                        "brightness-[1.1] contrast-[1.1] drop-shadow-[0_20px_50px_rgba(0,0,0,0.4)]"
                      )}
                    />
                  )}

                  {product.name === "Em Breve" && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none gap-4">
                      <span className="font-cybersigilism text-6xl md:text-8xl text-foreground/20 group-hover:text-foreground/40 transition-colors duration-700 tracking-[0.2em]">
                        GA
                      </span>
                      <span className="font-cybersigilism text-xl md:text-2xl font-light text-foreground/10 group-hover:text-foreground/20 transition-colors duration-700 tracking-[0.2em]">
                        Em Breve
                      </span>
                    </div>
                  )}
                  
                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-background/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700 flex items-center justify-center backdrop-grayscale-[0.5] z-10 pointer-events-none">
                    <span className="font-sans-body text-[10px] tracking-[0.5em] uppercase border border-white/20 px-6 py-3 bg-background/40 backdrop-blur-md">
                      Ver Detalhes
                    </span>
                  </div>
                  
                  {/* Tag Badge */}
                  <div className="absolute top-4 left-4 z-20">
                    <span className="font-sans-body text-[8px] tracking-[0.3em] uppercase bg-background/60 backdrop-blur-sm border border-white/10 px-3 py-1 text-muted-foreground">
                      {product.tag}
                    </span>
                  </div>

                  {/* Color Swatches */}
                  {product.colors.length > 0 && (
                    <div className="absolute bottom-6 flex gap-3 z-20">
                      {product.colors.map((color, i) => (
                        <button
                          key={i}
                          onClick={(e) => { e.stopPropagation(); selectColor(product.id, i); }}
                          className={cn(
                            "w-4 h-4 rounded-full border transition-all duration-300 transform hover:scale-125",
                            i === activeImgIndex ? "border-foreground scale-110 shadow-[0_0_10px_rgba(255,255,255,0.3)]" : "border-white/20"
                          )}
                          style={{ backgroundColor: color }}
                          aria-label={`Selecionar cor ${i + 1}`}
                        />
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex flex-col gap-3">
                  <div className="flex items-baseline justify-between border-b border-white/5 pb-4">
                    <h3 className="font-serif-display text-2xl md:text-3xl font-light text-foreground transition-all duration-500">
                      {product.name}
                    </h3>
                    <span className="font-sans-body text-sm text-muted-foreground tracking-wider group-hover:text-foreground transition-colors duration-500">
                      {product.price}
                    </span>
                  </div>
                  <p className="font-sans-body text-[11px] leading-relaxed tracking-wide text-muted-foreground/70 max-w-[90%]">
                    {product.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CollectionSection;
