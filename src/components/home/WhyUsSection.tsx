import { Shield, FileCheck, Clock, Handshake } from "lucide-react";
import { SectionHeading } from "../ui/SectionHeading";
import { AnimatedSection } from "../ui/AnimatedSection";

const features = [
  {
    icon: Shield,
    title: "Сертификат СТ KZ",
    description:
      "Продукция Казахстанского происхождения. Преимущество в тендерах и закупках квазигоссектора.",
  },
  {
    icon: FileCheck,
    title: "Соответствие ГОСТ и ТУ",
    description:
      "Производство по техническим условиям с полным комплектом сопроводительной документации.",
  },
  {
    icon: Clock,
    title: "Соблюдение сроков",
    description:
      "Планируемые объёмы производства. Прогнозируемые сроки отгрузки. Уведомление о статусе заказа.",
  },
  {
    icon: Handshake,
    title: "Приятно иметь дело",
    description:
      "Рейтинг 4,5 на Яндекс Картах. Долгосрочные партнёрские отношения с заказчиками.",
  },
];

export const WhyUsSection = () => {
  return (
    <section className="section-padding bg-surface-sunken">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <SectionHeading
            title="Почему работают с нами"
            subtitle="Надёжность, предсказуемость и комфорт в работе — основа нашего подхода"
            centered
          />
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <AnimatedSection key={index} delay={index * 0.1}>
              <div className="bg-surface-elevated border border-border rounded-lg p-6 text-center hover:shadow-md transition-shadow h-full">
                <div className="w-14 h-14 mx-auto mb-4 rounded-lg bg-accent flex items-center justify-center">
                  <feature.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-semibold text-lg text-steel-dark mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};
