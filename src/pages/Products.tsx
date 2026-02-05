import { Layout } from "@/components/layout/Layout";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CTASection } from "@/components/home/CTASection";
import { PipeCalculator } from "@/components/products/PipeCalculator";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { MediaGallery } from "@/components/products/MediaGallery";
import { Circle, FileText, CheckCircle, Paintbrush } from "lucide-react";
import pipePhoto1 from "@/assets/pipe-photo-1.jpeg";
import pipePhoto2 from "@/assets/pipe-photo-2.jpeg";
import pipePhoto3 from "@/assets/pipe-photo-3.jpeg";

const productData = [
  {
    diameter: 630,
    wallThicknesses: [8, 9, 10],
    steelGrades: ["Ст3сп5"],
    length: "10–12 м",
    weight: {
      8: "122,7",
      9: "137,8",
      10: "152,9",
    },
  },
  {
    diameter: 720,
    wallThicknesses: [8, 9, 10],
    steelGrades: ["Ст3сп5"],
    length: "10–12 м",
    weight: {
      8: "140,5",
      9: "157,9",
      10: "175,1",
    },
  },
];

const specifications = [
  "Тип: прямошовные электросварные",
  "Способ производства: продольная сварка",
  "Стандарты: ГОСТ 10704, ГОСТ 10706",
  "Марка стали: Ст3сп5",
  "Сертификат происхождения: СТ KZ",
  "Покрытие: косбаслак (антикоррозийное)",
];

const applications = [
  "Магистральные трубопроводы",
  "Нефтегазовая инфраструктура",
  "Промышленное строительство",
  "Опорные конструкции",
  "Обсадные колонны",
  "Водоснабжение и канализация",
];

const photoGalleryItems = [
  { type: "image" as const, src: pipePhoto1, alt: "Труба стальная на производстве", title: "Стальные трубы Ø630 мм" },
  { type: "image" as const, src: pipePhoto2, alt: "Окрашенная труба на складе", title: "Покраска труб на складе" },
  { type: "image" as const, src: pipePhoto3, alt: "Трубы с покрытием косбаслак", title: "Трубы с покрытием косбаслак" },
];

const videoGalleryItems = [
  { type: "video" as const, src: "/videos/pipe-video-1.mp4", title: "Производство труб" },
  { type: "video" as const, src: "/videos/pipe-video-2.mp4", title: "Обзор трубы" },
  { type: "video" as const, src: "/videos/pipe-video-3.mp4", title: "Готовая продукция" },
  { type: "video" as const, src: "/videos/pipe-video-4.mp4", title: "Склад продукции" },
];

const Products = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="section-padding bg-surface-sunken">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="max-w-3xl">
              <div className="line-accent mb-6" />
              <h1 className="text-4xl md:text-5xl font-bold text-steel-dark mb-6">
                Продукция
              </h1>
              <p className="text-xl text-muted-foreground">
                Электросварные прямошовные трубы большого диаметра для промышленного 
                применения. Производство в Казахстане с полным комплектом документации.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Product Cards */}
      <section className="section-padding bg-surface-elevated">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <SectionHeading
              title="Номенклатура"
              subtitle="Трубы диаметром 630–720 мм с толщиной стенки 8–10 мм"
            />
          </AnimatedSection>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {productData.map((product, index) => (
              <AnimatedSection key={product.diameter} delay={index * 0.1}>
                <div className="card-steel h-full">
                  {/* Visual */}
                  <div className="flex items-center justify-center py-8 mb-6 border-b border-border">
                    <div className="relative">
                      <Circle className="w-32 h-32 text-border stroke-[6]" />
                      <div className="absolute inset-0 flex items-center justify-center flex-col">
                        <span className="text-3xl font-bold text-steel-dark">
                          Ø{product.diameter}
                        </span>
                        <span className="text-sm text-muted-foreground">мм</span>
                      </div>
                    </div>
                  </div>

                  {/* Specs */}
                  <div className="space-y-4">
                    <div>
                      <div className="text-sm text-muted-foreground mb-2">
                        Толщина стенки
                      </div>
                      <div className="flex gap-2">
                        {product.wallThicknesses.map((thickness) => (
                          <span
                            key={thickness}
                            className="px-3 py-1 bg-accent rounded font-mono text-sm"
                          >
                            {thickness} мм
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <div className="text-sm text-muted-foreground mb-2">
                        Марки стали
                      </div>
                      <div className="flex gap-2">
                        {product.steelGrades.map((grade) => (
                          <span
                            key={grade}
                            className="px-3 py-1 bg-accent rounded font-mono text-sm"
                          >
                            {grade}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <div className="text-sm text-muted-foreground mb-2">
                        Длина трубы
                      </div>
                      <span className="font-mono">{product.length}</span>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>

          {/* Coating Info */}
          <AnimatedSection delay={0.2}>
            <div className="card-steel bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 shrink-0 rounded-lg bg-primary/20 flex items-center justify-center">
                  <Paintbrush className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-steel-dark mb-2">
                    Покрытие «Косбаслак»
                  </h3>
                  <p className="text-muted-foreground">
                    Предлагаем антикоррозийное покрытие «Косбаслак» для стальных труб. 
                    Данное покрытие обеспечивает надёжную защиту от коррозии, увеличивает 
                    срок службы труб и соответствует требованиям промышленной эксплуатации. 
                    Покрытие наносится в заводских условиях с контролем качества.
                  </p>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Photo Gallery */}
      <section className="section-padding bg-surface-sunken">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <SectionHeading
              title="Фотогалерея"
              subtitle="Наша продукция на производстве"
            />
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <MediaGallery 
              items={photoGalleryItems} 
              title="Фотогалерея"
            />
          </AnimatedSection>
        </div>
      </section>

      {/* Video Gallery */}
      <section className="section-padding bg-surface-elevated">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <SectionHeading
              title="Видео производства"
              subtitle="Процесс изготовления и готовая продукция"
            />
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <MediaGallery 
              items={videoGalleryItems} 
              title="Видео производства"
            />
          </AnimatedSection>
        </div>
      </section>

      {/* Detailed Table */}
      <section className="section-padding bg-surface-sunken">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <SectionHeading
              title="Технические характеристики"
              subtitle="Сводная таблица параметров"
            />
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <div className="overflow-x-auto">
              <table className="table-industrial bg-surface-elevated rounded-lg overflow-hidden">
                <thead>
                  <tr>
                    <th>Диаметр, мм</th>
                    <th>Толщина стенки, мм</th>
                    <th>Марка стали</th>
                    <th>Масса 1 м.п., кг</th>
                    <th>Длина, м</th>
                  </tr>
                </thead>
                <tbody>
                  {productData.map((product) =>
                    product.wallThicknesses.map((thickness, idx) => (
                      <tr key={`${product.diameter}-${thickness}`}>
                        {idx === 0 && (
                          <td
                            rowSpan={product.wallThicknesses.length}
                            className="font-mono font-semibold"
                          >
                            {product.diameter}
                          </td>
                        )}
                        <td className="font-mono">{thickness}</td>
                        <td className="font-mono">
                          {product.steelGrades.join(", ")}
                        </td>
                        <td className="font-mono">
                          {product.weight[thickness as keyof typeof product.weight]}
                        </td>
                        {idx === 0 && (
                          <td rowSpan={product.wallThicknesses.length}>
                            {product.length}
                          </td>
                        )}
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Калькулятор */}
      <section className="section-padding bg-surface-elevated">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <SectionHeading
              title="Калькулятор веса труб"
              subtitle="Рассчитайте массу и параметры труб онлайн"
            />
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <div className="max-w-3xl mx-auto">
              <PipeCalculator />
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Specifications & Applications */}
      <section className="section-padding bg-surface-sunken">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Specifications */}
            <AnimatedSection>
              <div className="flex items-center gap-3 mb-6">
                <FileText className="w-6 h-6 text-primary" />
                <h2 className="text-2xl font-bold text-steel-dark">
                  Технические условия
                </h2>
              </div>
              <ul className="space-y-3">
                {specifications.map((spec, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">{spec}</span>
                  </li>
                ))}
              </ul>
            </AnimatedSection>

            {/* Applications */}
            <AnimatedSection delay={0.1}>
              <div className="flex items-center gap-3 mb-6">
                <Circle className="w-6 h-6 text-primary" />
                <h2 className="text-2xl font-bold text-steel-dark">
                  Области применения
                </h2>
              </div>
              <ul className="space-y-3">
                {applications.map((app, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">{app}</span>
                  </li>
                ))}
              </ul>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <CTASection />
    </Layout>
  );
};

export default Products;
