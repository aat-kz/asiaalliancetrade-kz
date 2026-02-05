import { Layout } from "@/components/layout/Layout";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CTASection } from "@/components/home/CTASection";
import { Star, Quote, ExternalLink } from "lucide-react";

const reviews = [
  {
    text: "Приятно иметь дело. Ответственный подход к срокам и качеству. Работаем уже несколько лет.",
    author: "Снабженец, строительная компания",
    rating: 5,
  },
  {
    text: "Документация всегда в порядке, сертификаты предоставляют сразу. Для тендеров это важно.",
    author: "Специалист по закупкам",
    rating: 5,
  },
  {
    text: "Качество труб соответствует заявленным характеристикам. Геометрия в норме, сварной шов без замечаний.",
    author: "Инженер, проектный институт",
    rating: 4,
  },
];

const stats = [
  { value: "4,5", label: "Рейтинг на Яндекс Картах" },
  { value: "10+", label: "Лет работы с клиентами" },
  { value: "B2B", label: "Ориентация на бизнес" },
];

const Reviews = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="section-padding bg-surface-sunken">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="line-accent mb-6" />
            <h1 className="text-4xl md:text-5xl font-bold text-steel-dark mb-6">
              Отзывы и репутация
            </h1>
            <p className="text-xl text-muted-foreground">
              Работаем на доверие. Наша репутация строится на соблюдении 
              обязательств и долгосрочных отношениях с партнёрами.
            </p>
          </div>
        </div>
      </section>

      {/* Rating Stats */}
      <section className="section-padding bg-surface-elevated">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {stats.map((stat, index) => (
              <div key={index} className="stat-card border border-border rounded-lg bg-surface-elevated">
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Yandex Link */}
          <div className="text-center mb-12">
            <a
              href="https://yandex.kz/maps"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-primary hover:underline"
            >
              Смотреть отзывы на Яндекс Картах
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="section-padding bg-surface-sunken">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Что говорят клиенты"
            subtitle="Реальные отзывы от специалистов отрасли"
            centered
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {reviews.map((review, index) => (
              <div key={index} className="card-steel relative">
                <Quote className="w-10 h-10 text-accent absolute top-6 right-6" />
                
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < review.rating
                          ? "text-amber-500 fill-amber-500"
                          : "text-border"
                      }`}
                    />
                  ))}
                </div>

                <p className="text-muted-foreground mb-6 relative z-10">
                  "{review.text}"
                </p>

                <div className="text-sm font-medium text-steel-dark">
                  {review.author}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Message */}
      <section className="section-padding bg-surface-elevated">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-steel-dark mb-6">
              Репутация важнее рекламы
            </h2>
            <p className="text-lg text-muted-foreground mb-4">
              Мы не используем громких маркетинговых заявлений. Наш подход — 
              делать свою работу качественно и в срок. Это формирует доверие, 
              которое приводит к повторным обращениям и рекомендациям.
            </p>
            <p className="text-muted-foreground">
              Более 80% наших заказов — от постоянных клиентов или по рекомендациям.
            </p>
          </div>
        </div>
      </section>

      <CTASection />
    </Layout>
  );
};

export default Reviews;
