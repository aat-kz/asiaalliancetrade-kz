import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Mail, MapPin, Send, Building2, CreditCard } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { YandexMap } from "@/components/contacts/YandexMap";
import { SmartPhoneLink } from "@/components/ui/SmartPhoneLink";
import { supabase } from "@/integrations/supabase/client";

const phoneNumbers = [
  { value: "+7 701 777-36-18" },
  { value: "+7 776 777-36-18" },
];

const Contacts = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    company: "",
    name: "",
    phone: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const { data, error } = await supabase.functions.invoke("send-quote-request", {
        body: {
          company: formData.company,
          name: formData.name,
          phone: formData.phone,
          email: formData.email || undefined,
          message: formData.message || undefined,
        },
      });

      if (error) {
        throw new Error(error.message);
      }

      if (!data.success) {
        throw new Error(data.error || "Ошибка при отправке заявки");
      }

      toast({
        title: "Заявка отправлена",
        description: "Мы свяжемся с Вами в ближайшее время.",
      });

      setFormData({
        company: "",
        name: "",
        phone: "",
        email: "",
        message: "",
      });
    } catch (error: any) {
      console.error("Error submitting form:", error);
      toast({
        title: "Ошибка",
        description: error.message || "Не удалось отправить заявку. Попробуйте позже.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Layout>
      {/* Hero */}
      <section className="section-padding bg-surface-sunken">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="line-accent mb-6" />
            <h1 className="text-4xl md:text-5xl font-bold text-steel-dark mb-6">
              Контакты
            </h1>
            <p className="text-xl text-muted-foreground">
              Товарищество с ограниченной ответственностью «АзияАльянсТрейд»
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info + Form */}
      <section className="section-padding bg-surface-elevated">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div>
              <SectionHeading
                title="Реквизиты"
                subtitle="Контактная информация для связи"
              />

              <div className="space-y-6 mb-10">
                {/* Phone Numbers */}
                <div className="flex gap-4">
                  <div className="w-12 h-12 shrink-0 rounded-lg bg-accent flex items-center justify-center">
                    <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">Тел/факс</div>
                    <div className="space-y-1">
                      {phoneNumbers.map((phone, index) => (
                        <SmartPhoneLink
                          key={index}
                          phoneNumber={phone.value}
                          className="block font-medium text-steel-dark"
                          showIcon={false}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Email */}
                <div className="flex gap-4">
                  <div className="w-12 h-12 shrink-0 rounded-lg bg-accent flex items-center justify-center">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">E-mail</div>
                    <a
                      href="mailto:aziaalyanstreid@bk.ru"
                      className="font-medium text-steel-dark hover:text-primary transition-colors"
                    >
                      aziaalyanstreid@bk.ru
                    </a>
                  </div>
                </div>

                {/* Address */}
                <div className="flex gap-4">
                  <div className="w-12 h-12 shrink-0 rounded-lg bg-accent flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">Адрес</div>
                    <div className="font-medium text-steel-dark">
                      РК, 140003, г. Павлодар, ул. Достоевского, 1
                    </div>
                  </div>
                </div>

                {/* Director */}
                <div className="flex gap-4">
                  <div className="w-12 h-12 shrink-0 rounded-lg bg-accent flex items-center justify-center">
                    <Building2 className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">Директор</div>
                    <div className="font-medium text-steel-dark">
                      Бондаренко Алексей Александрович
                    </div>
                  </div>
                </div>
              </div>

              {/* Company Info */}
              <div className="card-steel">
                <h3 className="font-semibold text-steel-dark mb-4 flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-primary" />
                  Банковские реквизиты
                </h3>
                <dl className="space-y-3 text-sm">
                  <div className="flex flex-col gap-1">
                    <dt className="text-muted-foreground">Наименование:</dt>
                    <dd className="font-medium">ТОО «АзияАльянсТрейд»</dd>
                  </div>
                  <div className="flex flex-col gap-1">
                    <dt className="text-muted-foreground">БИН:</dt>
                    <dd className="font-mono">150 640 006 931</dd>
                  </div>
                  <div className="border-t border-border pt-3 mt-3">
                    <div className="text-muted-foreground mb-2">Счёт в тенге (KZT):</div>
                    <div className="space-y-1">
                      <div className="flex gap-2">
                        <span className="text-muted-foreground">ИИК:</span>
                        <span className="font-mono">KZ 746 01A 241 000 315 401</span>
                      </div>
                      <div className="flex gap-2">
                        <span className="text-muted-foreground">Банк:</span>
                        <span>АО «Народный Банк Казахстана»</span>
                      </div>
                      <div className="flex gap-2">
                        <span className="text-muted-foreground">БИК:</span>
                        <span className="font-mono">HSBKKZKX</span>
                      </div>
                    </div>
                  </div>
                  <div className="border-t border-border pt-3 mt-3">
                    <div className="text-muted-foreground mb-2">Счёт в рублях (RUB):</div>
                    <div className="space-y-1">
                      <div className="flex gap-2">
                        <span className="text-muted-foreground">ИИК:</span>
                        <span className="font-mono">KZ 956 01A 241 000 315 411</span>
                      </div>
                      <div className="flex gap-2">
                        <span className="text-muted-foreground">Банк:</span>
                        <span>АО «Народный Банк Казахстана»</span>
                      </div>
                      <div className="flex gap-2">
                        <span className="text-muted-foreground">БИК:</span>
                        <span className="font-mono">HSBKKZKX</span>
                      </div>
                    </div>
                  </div>
                </dl>
              </div>
            </div>

            {/* Form */}
            <div>
              <SectionHeading
                title="Запросить КП"
                subtitle="Заполните форму, и мы подготовим коммерческое предложение"
              />

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label
                    htmlFor="company"
                    className="block text-sm font-medium text-steel-dark mb-2"
                  >
                    Организация *
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    required
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-border rounded-md bg-surface-elevated
                             focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary
                             transition-colors"
                    placeholder="ТОО, АО, ИП..."
                  />
                </div>

                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-steel-dark mb-2"
                  >
                    Контактное лицо *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-border rounded-md bg-surface-elevated
                             focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary
                             transition-colors"
                    placeholder="ФИО"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-medium text-steel-dark mb-2"
                    >
                      Телефон *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-border rounded-md bg-surface-elevated
                               focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary
                               transition-colors"
                      placeholder="+7 (___) ___-__-__"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-steel-dark mb-2"
                    >
                      E-mail
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-border rounded-md bg-surface-elevated
                               focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary
                               transition-colors"
                      placeholder="email@company.kz"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-steel-dark mb-2"
                  >
                    Сообщение
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-border rounded-md bg-surface-elevated
                             focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary
                             transition-colors resize-none"
                    placeholder="Укажите интересующую продукцию, объём, сроки..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-industrial w-full disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    "Отправка..."
                  ) : (
                    <>
                      Отправить заявку
                      <Send className="w-5 h-5" />
                    </>
                  )}
                </button>

                <p className="text-xs text-muted-foreground text-center">
                  Нажимая кнопку, вы соглашаетесь на обработку персональных данных
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Yandex Map */}
      <section className="h-[500px] bg-muted">
        <YandexMap />
      </section>
    </Layout>
  );
};

export default Contacts;
