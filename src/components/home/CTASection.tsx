import { Link } from "react-router-dom";
import { ArrowRight, Phone } from "lucide-react";
import { AnimatedSection } from "../ui/AnimatedSection";

export const CTASection = () => {
  return (
    <section className="section-padding gradient-steel">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <AnimatedSection>
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
            Готовы обсудить Ваш проект?
          </h2>
          <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto mb-8">
            Отправьте запрос на коммерческое предложение или свяжитесь с нами напрямую. 
            Ответим в течение рабочего дня.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contacts"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 
                         bg-primary-foreground text-primary font-medium rounded-md
                         hover:bg-primary-foreground/90 transition-colors"
            >
              Запросить КП
              <ArrowRight className="w-5 h-5" />
            </Link>
            <a
              href="tel:+77017773618"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 
                         border-2 border-primary-foreground/30 text-primary-foreground font-medium rounded-md
                         hover:bg-primary-foreground/10 transition-colors"
            >
              <Phone className="w-5 h-5" />
              +7 701 777-36-18
            </a>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};
