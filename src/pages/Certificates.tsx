import { Layout } from "@/components/layout/Layout";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CTASection } from "@/components/home/CTASection";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { CertificateCard } from "@/components/ui/CertificateCard";
import { Shield, FileCheck, Award, CheckCircle } from "lucide-react";

const certificates = [
  {
    icon: Shield,
    title: "Сертификат СТ KZ",
    description:
      "Сертификат о происхождении товара подтверждает, что продукция произведена на территории Республики Казахстан. Обеспечивает преференции при участии в государственных и квазигосударственных закупках.",
    benefits: [
      "Преимущество в тендерах",
      "Соответствие требованиям локального контента",
      "Поддержка отечественного производителя",
    ],
  },
  {
    icon: FileCheck,
    title: "Технические условия",
    description:
      "Производство осуществляется в соответствии с техническими условиями, регламентирующими требования к качеству, размерам и характеристикам продукции.",
    benefits: [
      "Контроль геометрических параметров",
      "Проверка механических свойств",
      "Испытания сварного соединения",
    ],
  },
  {
    icon: Award,
    title: "Система контроля качества",
    description:
      "Многоуровневая система контроля качества на всех этапах производства: от входного контроля сырья до испытаний готовой продукции.",
    benefits: [
      "Входной контроль материалов",
      "Операционный контроль",
      "Приёмочный контроль",
    ],
  },
];

const downloadableDocuments = [
  {
    title: "Стандарт организации МКС 23.040.10",
    description: "Технические условия СТ ТОО 150640006931-001-2020 на трубы стальные диаметром 630 мм, изготовленные из труб диаметром 720 мм (восстановленные). Срок действия: 24.12.2021 – 01.12.2025",
    previewImage: "/images/cert-tu-preview.png",
    downloadHref: "/documents/MKC_23.040.10.pdf",
  },
  {
    title: "Сертификат соответствия",
    description: "Государственная система технического регулирования Республики Казахстан. Сертификат № KZ.7100841.01.01.33462 на трубы стальные электросварные прямошовные. Действителен до 14.04.2026",
    previewImage: "/images/cert-conformity-preview.png",
    downloadHref: "/documents/certificate-conformity.pdf",
  },
  {
    title: "Приложение к сертификату соответствия",
    description: "Перечень конкретной продукции, на которую распространяется действие сертификата: трубы диаметром 720×8-10 мм и 630×8-12 мм с обозначением СТ ТОО 150640006931-001-2020",
    previewImage: "/images/cert-appendix-preview.png",
    downloadHref: "/documents/certificate-conformity.pdf",
  },
];

const qualitySteps = [
  {
    step: "01",
    title: "Входной контроль",
    description: "Проверка листового металла на соответствие сертификатам качества",
  },
  {
    step: "02",
    title: "Производственный контроль",
    description: "Мониторинг параметров сварки и формовки в процессе производства",
  },
  {
    step: "03",
    title: "Неразрушающий контроль",
    description: "Ультразвуковой контроль сварного шва на всей длине трубы",
  },
  {
    step: "04",
    title: "Гидроиспытания",
    description: "Проверка труб на герметичность под давлением",
  },
  {
    step: "05",
    title: "Выходной контроль",
    description: "Проверка геометрии, маркировки, комплектности документов",
  },
];

const Certificates = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="section-padding bg-surface-sunken">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="max-w-3xl">
              <div className="line-accent mb-6" />
              <h1 className="text-4xl md:text-5xl font-bold text-steel-dark mb-6">
                Сертификаты и качество
              </h1>
              <p className="text-xl text-muted-foreground">
                Документальное подтверждение качества продукции и Казахстанского 
                происхождения. Соответствие требованиям для участия в тендерах.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Downloadable Documents with Previews */}
      <section className="section-padding bg-surface-elevated">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <SectionHeading
              title="Документы для скачивания"
              subtitle="Сертификаты и технические условия с предварительным просмотром"
            />
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {downloadableDocuments.map((doc, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <CertificateCard
                  title={doc.title}
                  description={doc.description}
                  previewImage={doc.previewImage}
                  downloadHref={doc.downloadHref}
                />
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Certificates */}
      <section className="section-padding bg-surface-sunken">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <SectionHeading
              title="Документация"
              subtitle="Сертификаты и разрешительные документы"
            />
          </AnimatedSection>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {certificates.map((cert, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <div className="card-steel h-full">
                  <div className="w-14 h-14 mb-6 rounded-lg gradient-steel flex items-center justify-center">
                    <cert.icon className="w-7 h-7 text-primary-foreground" />
                  </div>
                  <h3 className="text-xl font-semibold text-steel-dark mb-3">
                    {cert.title}
                  </h3>
                  <p className="text-muted-foreground mb-6">{cert.description}</p>
                  <ul className="space-y-2">
                    {cert.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm">
                        <CheckCircle className="w-4 h-4 text-primary shrink-0" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Quality Control Process */}
      <section className="section-padding bg-surface-elevated">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <SectionHeading
              title="Этапы контроля качества"
              subtitle="Многоуровневая система проверки на всех этапах производства"
            />
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {qualitySteps.map((step, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <div className="relative h-full">
                  <div className="bg-surface-sunken border border-border rounded-lg p-6 h-full">
                    <div className="text-3xl font-bold text-primary/20 mb-4 font-mono">
                      {step.step}
                    </div>
                    <h3 className="font-semibold text-steel-dark mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {step.description}
                    </p>
                  </div>
                  {index < qualitySteps.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 bg-border" />
                  )}
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* For Tenders */}
      <section className="section-padding bg-surface-sunken">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="max-w-3xl">
              <SectionHeading
                title="Для тендеров и закупок"
                subtitle="Комплект документов для участия в государственных закупках"
              />

              <div className="card-steel">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-steel-dark mb-3">
                      Предоставляемые документы
                    </h4>
                    <ul className="space-y-2 text-muted-foreground">
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-primary shrink-0" />
                        Сертификат СТ KZ
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-primary shrink-0" />
                        Сертификаты качества на продукцию
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-primary shrink-0" />
                        Паспорта качества на партию
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-primary shrink-0" />
                        Технические условия
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-steel-dark mb-3">
                      Преимущества в закупках
                    </h4>
                    <ul className="space-y-2 text-muted-foreground">
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-primary shrink-0" />
                        Условная скидка по СТ KZ
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-primary shrink-0" />
                        Соответствие требованиям ЛК
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-primary shrink-0" />
                        Плательщик НДС
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-primary shrink-0" />
                        Оперативное предоставление документов
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <CTASection />
    </Layout>
  );
};

export default Certificates;
