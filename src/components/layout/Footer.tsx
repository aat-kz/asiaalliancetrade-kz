import { Link } from "react-router-dom";
import { Mail, MapPin } from "lucide-react";
import { SmartPhoneLink } from "@/components/ui/SmartPhoneLink";
import logoAat from "@/assets/logo-aat.png";

export const Footer = () => {
  return (
    <footer className="bg-graphite text-primary-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-4">
              <img 
                src={logoAat} 
                alt="АзияАльянсТрейд логотип" 
                className="w-12 h-12 object-contain"
              />
              <div className="flex flex-col">
                <span className="font-bold text-xl tracking-tight">
                  <span className="text-sky-400">Азия</span>
                  <span className="text-primary-foreground">АльянсТрейд</span>
                </span>
                <span className="text-[10px] text-primary-foreground/60 -mt-0.5 tracking-wide">Качественное Казахстанское производство</span>
              </div>
            </Link>
            <p className="text-sm text-primary-foreground/70 mb-4">
              ТОО «АзияАльянсТрейд» — производство стальных труб в Казахстане
            </p>
            <div className="flex items-center gap-2">
              <span className="badge-cert bg-primary-foreground/10 text-primary-foreground/90">
                СТ KZ
              </span>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-semibold mb-4">Навигация</h3>
            <ul className="space-y-2">
              {[
                { name: "Главная", href: "/" },
                { name: "О компании", href: "/about" },
                { name: "Продукция", href: "/products" },
                { name: "Сертификаты", href: "/certificates" },
                { name: "Отзывы", href: "/reviews" },
                { name: "Контакты", href: "/contacts" },
              ].map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.href}
                    className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="font-semibold mb-4">Продукция</h3>
            <ul className="space-y-2 text-sm text-primary-foreground/70">
              <li>Трубы Ø630 мм</li>
              <li>Трубы Ø720 мм</li>
              <li>Марки стали: Ст3сп5</li>
            </ul>
          </div>

          {/* Contacts */}
          <div>
            <h3 className="font-semibold mb-4">Контакты</h3>
            <ul className="space-y-3">
              <li className="flex flex-col gap-1">
                <SmartPhoneLink
                  phoneNumber="+7 701 777-36-18"
                  className="text-sm text-primary-foreground/70 hover:text-primary-foreground"
                  iconClassName="w-4 h-4 shrink-0"
                />
                <SmartPhoneLink
                  phoneNumber="+7 776 777-36-18"
                  className="text-sm text-primary-foreground/70 hover:text-primary-foreground"
                  iconClassName="w-4 h-4 shrink-0"
                />
              </li>
              <li>
                <a
                  href="mailto:aziaalyanstreid@bk.ru"
                  className="flex items-center gap-2 text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                >
                  <Mail className="w-4 h-4 shrink-0" />
                  aziaalyanstreid@bk.ru
                </a>
              </li>
              <li>
                <div className="flex items-start gap-2 text-sm text-primary-foreground/70">
                  <MapPin className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>РК, 140003, г. Павлодар, ул. Достоевского, 1</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-primary-foreground/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-sm text-primary-foreground/50">
              © {new Date().getFullYear()} ТОО «АзияАльянсТрейд». Все права защищены.
            </div>
            <div className="text-sm text-primary-foreground/50">
              БИН 150 640 006 931
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
