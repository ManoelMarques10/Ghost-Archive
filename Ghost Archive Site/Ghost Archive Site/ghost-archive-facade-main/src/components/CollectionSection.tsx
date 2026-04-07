import productSilentHill from "@/assets/product-silent-hill.png";
import productLamp from "@/assets/product-lamp.png";
import productBjork from "@/assets/product-bjork.png";

const products = [
  { image: productSilentHill, name: "Silent Hill", price: "R$ 99,99", tag: "Edição Limitada" },
  { image: productBjork, name: "Bjork Alt", price: "R$ 99,99", tag: "Edição Limitada" },
  { image: productLamp, name: "Lamp 幻想", price: "R$ 99,99", tag: "Edição Limitada" },
];

const CollectionSection = () => {
  return (
    <section className="py-32 md:py-48 px-6 md:px-16 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20 md:mb-32">
          <p className="font-sans-body text-xs tracking-[0.4em] uppercase text-muted-foreground mb-4">
            Ghost Archive
          </p>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-serif-display font-light italic text-foreground">
            First Appearance
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 lg:gap-12">
          {products.map((product, index) => (
            <div
              key={product.name}
              className="group cursor-pointer animate-fade-up"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="relative overflow-hidden mb-8 bg-secondary/30 backdrop-blur-sm ring-1 ring-white/5 group-hover:ring-white/10 transition-all duration-500">
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  width={768}
                  height={1024}
                  className="w-full aspect-[3/4] object-cover transition-all duration-1000 group-hover:scale-110 group-hover:rotate-1"
                />
                
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-background/40 opacity-0 group-hover:opacity-100 transition-opacity duration-700 flex items-center justify-center backdrop-grayscale-[0.5]">
                  <span className="font-sans-body text-[10px] tracking-[0.5em] uppercase border border-white/20 px-6 py-3 bg-background/20 backdrop-blur-md">
                    Ver Detalhes
                  </span>
                </div>
                
                {/* Tag Badge */}
                <div className="absolute top-4 left-4">
                  <span className="font-sans-body text-[8px] tracking-[0.3em] uppercase bg-background/50 backdrop-blur-sm border border-white/10 px-3 py-1 text-muted-foreground">
                    {product.tag}
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <div className="flex items-baseline justify-between border-b border-white/5 pb-4">
                  <h3 className="font-serif-display text-2xl md:text-3xl font-light text-foreground group-hover:italic transition-all duration-500">
                    {product.name}
                  </h3>
                  <span className="font-sans-body text-sm text-muted-foreground tracking-wider group-hover:text-foreground transition-colors duration-500">
                    {product.price}
                  </span>
                </div>
                <p className="font-sans-body text-[9px] tracking-[0.2em] uppercase text-muted-foreground/60">
                  First Appearance — 100% Cotton Relic
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CollectionSection;
