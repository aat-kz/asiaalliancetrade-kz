import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { SmartPhoneLink } from "@/components/ui/SmartPhoneLink";
import logoAat from "@/assets/logo-aat.png";

const navigation = [
  { name: "Главная", href: "/" },
  { name: "О компании", href: "/about" },
  { name: "Продукция", href: "/products" },
  { name: "Сертификаты", href: "/certificates" },
  { name: "Отзывы", href: "/reviews" },
  { name: "Контакты", href: "/contacts" },
];

export const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (href: string) => location.pathname === href;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-surface-elevated/95 backdrop-blur-sm border-b border-border">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <img 
              src={logoAat} 
              alt="АзияАльянсТрейд логотип" 
              className="w-12 h-12 md:w-14 md:h-14 object-contain"
            />
            <div className="flex flex-col">
              <span className="font-bold text-xl tracking-tight">
                <span className="text-brand-light">Азия</span>
                <span className="text-brand-dark">АльянсТрейд</span>
              </span>
              <span className="text-[10px] text-muted-foreground -mt-0.5 tracking-wide">Качественное Казахстанское производство</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex lg:items-center lg:gap-1">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                  isActive(item.href)
                    ? "text-primary bg-accent"
                    : "text-muted-foreground hover:text-foreground hover:bg-accent/50"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Phone + CTA */}
          <div className="hidden lg:flex lg:items-center lg:gap-4">
            <SmartPhoneLink 
              phoneNumber="+7 701 777-36-18"
              className="text-sm font-medium text-muted-foreground"
              iconClassName="w-4 h-4"
            />
            <Link 
              to="/contacts" 
              className="btn-industrial text-sm py-2 cursor-pointer relative z-10"
            >
              Запросить КП
            </Link>
          </div>

          {/* Mobile menu button */}
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                className="lg:hidden p-2 text-muted-foreground hover:text-foreground"
              >
                <Menu className="w-6 h-6" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[350px]">
              <SheetHeader>
                <SheetTitle className="text-left flex items-center gap-3">
                  <img 
                    src={logoAat} 
                    alt="АзияАльянсТрейд логотип" 
                    className="w-10 h-10 object-contain"
                  />
                  <span className="font-bold text-xl tracking-tight">
                    <span className="text-brand-light">Азия</span>
                    <span className="text-brand-dark">АльянсТрейд</span>
                  </span>
                </SheetTitle>
              </SheetHeader>
              
              <div className="flex flex-col gap-1 mt-6">
                {navigation.map((item, index) => (
                  <Link
                    key={item.name}
                    to={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`px-4 py-3 text-sm font-medium rounded-md transition-all duration-200 transform hover:translate-x-1 ${
                      isActive(item.href)
                        ? "text-primary bg-accent"
                        : "text-muted-foreground hover:text-foreground hover:bg-accent/50"
                    }`}
                    style={{
                      animation: mobileMenuOpen ? `slideInRight 0.3s ease-out ${index * 0.05}s both` : undefined,
                    }}
                  >
                    {item.name}
                  </Link>
                ))}
                
                <div className="mt-6 pt-6 border-t border-border">
                  <div className="flex flex-col gap-3 px-4 py-2 text-sm font-medium text-muted-foreground">
                    <SmartPhoneLink 
                      phoneNumber="+7 701 777-36-18"
                      iconClassName="w-4 h-4"
                    />
                    <SmartPhoneLink 
                      phoneNumber="+7 776 777-36-18"
                      iconClassName="w-4 h-4"
                    />
                  </div>
                  <Link
                    to="/contacts"
                    onClick={() => setMobileMenuOpen(false)}
                    className="btn-industrial w-full mt-4 text-sm"
                  >
                    Запросить КП
                  </Link>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
};
