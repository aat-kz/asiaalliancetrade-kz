import { Layout } from "@/components/layout/Layout";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CTASection } from "@/components/home/CTASection";
import { MapPin, Calendar, Users, Target } from "lucide-react";

const milestones = [
  { year: "2015", text: "Основание компании ТОО «АзияАльянсТрейд»" },
  { year: "2017", text: "Запуск производственной линии электросварных труб" },
  { year: "2019", text: "Получение сертификата СТ KZ" },
  { year: "2022", text: "Расширение номенклатуры труб" },
  { year: "2024", text: "Модернизация контроля качества" },
];

const principles = [
  {
    icon: Target,
    title: "Качество без компромиссов",
    description:
      "Каждая партия проходит контроль на соответствие ТУ. Документация в полном комплекте.",
  },
  {
    icon: Calendar,
    title: "Соблюдение сроков",
    description:
      "Фиксируем сроки в договоре и соблюдаем их. Уведомляем о статусе производства.",
  },
  {
    icon: Users,
    title: "Диалог с заказчиком",
    description:
      "Обсуждаем технические требования, подбираем оптимальное решение, отвечаем на вопросы.",
  },
];

const About = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="section-padding bg-surface-sunken">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="line-accent mb-6" />
            <h1 className="text-4xl md:text-5xl font-bold text-steel-dark mb-6">
              О компании
            </h1>
            <p className="text-xl text-muted-foreground mb-6">
              ТОО «АзияАльянсТрейд» — казахстанский производитель стальных 
              электросварных труб большого диаметра. Работаем с 2015 года, 
              обеспечивая промышленный сектор качественной трубной продукцией.
            </p>
            <div className="flex items-center gap-2 text-muted-foreground">
              <MapPin className="w-5 h-5 text-primary" />
              <span>Производство: г. Павлодар, Казахстан</span>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding bg-surface-elevated">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="История развития"
            subtitle="Ключевые этапы становления компании"
          />

          <div className="relative max-w-2xl">
            {/* Line */}
            <div className="absolute left-4 top-0 bottom-0 w-px bg-border" />

            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <div key={index} className="relative pl-12">
                  <div className="absolute left-0 w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-primary-foreground" />
                  </div>
                  <div className="font-mono text-sm text-primary font-semibold mb-1">
                    {milestone.year}
                  </div>
                  <div className="text-steel-dark">{milestone.text}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="section-padding bg-surface-sunken">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Принципы работы"
            subtitle="Наш подход к партнёрским отношениям"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {principles.map((principle, index) => (
              <div key={index} className="card-steel">
                <div className="w-12 h-12 mb-4 rounded-lg bg-accent flex items-center justify-center">
                  <principle.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg text-steel-dark mb-2">
                  {principle.title}
                </h3>
                <p className="text-muted-foreground">{principle.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* B2B Focus */}
      <section className="section-padding bg-surface-elevated">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <SectionHeading
              title="Для кого мы работаем"
              subtitle="Ориентация на промышленный сектор"
            />

            <div className="space-y-4 text-muted-foreground">
              <p>
                Наша продукция предназначена для промышленных предприятий, 
                строительных организаций, нефтегазового сектора и инфраструктурных 
                проектов. Мы понимаем требования B2B-рынка и работаем в соответствии 
                с ними.
              </p>
              <p>
                Поставляем продукцию по договорам, обеспечиваем полный комплект 
                документации, работаем с тендерами и закупками квазигоссектора. 
                Сертификат СТ KZ подтверждает казахстанское происхождение продукции.
              </p>
              <p>
                Приглашаем к сотрудничеству снабженцев, инженеров, проектировщиков 
                и специалистов по закупкам. Готовы обсудить ваши задачи и предложить 
                оптимальное решение.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </Layout>
  );
};

export default About;
