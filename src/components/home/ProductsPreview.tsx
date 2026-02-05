import { Link } from "react-router-dom";
import { ArrowRight, Circle } from "lucide-react";
import { SectionHeading } from "../ui/SectionHeading";
import { AnimatedSection } from "../ui/AnimatedSection";

const products = [
  {
    diameter: "Ø630",
    unit: "мм",
    wallThickness: "8–10 мм",
    steelGrades: ["Ст3сп5"],
  },
  {
    diameter: "Ø720",
    unit: "мм",
    wallThickness: "8–10 мм",
    steelGrades: ["Ст3сп5"],
  },
];

export const ProductsPreview = () => {
  return (
    <section className="section-padding bg-surface-elevated">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <SectionHeading
            title="Продукция"
            subtitle="Электросварные прямошовные трубы большого диаметра для промышленного применения"
          />
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          {products.map((product, index) => (
            <AnimatedSection key={index} delay={index * 0.1}>
              <div className="card-steel group cursor-pointer h-full">
                <div className="flex items-center justify-center mb-6">
                  <div className="relative">
                    <Circle className="w-24 h-24 text-border stroke-[3]" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-2xl font-bold text-steel-dark">
                        {product.diameter}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between items-center py-2 border-b border-border">
                    <span className="text-sm text-muted-foreground">Диаметр</span>
                    <span className="font-mono font-medium text-steel-dark">
                      {product.diameter.replace("Ø", "")} мм
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-border">
                    <span className="text-sm text-muted-foreground">Стенка</span>
                    <span className="font-mono font-medium text-steel-dark">
                      {product.wallThickness}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="text-sm text-muted-foreground">Марки стали</span>
                    <div className="flex gap-2">
                      {product.steelGrades.map((grade) => (
                        <span
                          key={grade}
                          className="px-2 py-0.5 text-xs font-mono bg-accent rounded"
                        >
                          {grade}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={0.3}>
          <div className="text-center">
            <Link
              to="/products"
              className="btn-industrial-outline inline-flex items-center"
            >
              Подробный каталог
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};
