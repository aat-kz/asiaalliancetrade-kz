import { useState, useEffect } from "react";
import { Phone, MessageCircle, Copy, X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";

interface SmartPhoneLinkProps {
  phoneNumber: string;
  displayText?: string;
  className?: string;
  iconClassName?: string;
  showIcon?: boolean;
}

export const SmartPhoneLink = ({
  phoneNumber,
  displayText,
  className = "",
  iconClassName = "w-4 h-4",
  showIcon = true,
}: SmartPhoneLinkProps) => {
  const [isMobile, setIsMobile] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { toast } = useToast();

  // Clean phone number for URLs
  const cleanPhone = phoneNumber.replace(/[\s\-\(\)]/g, "");
  const whatsappPhone = cleanPhone.replace("+", "");

  useEffect(() => {
    const checkMobile = () => {
      const userAgent = navigator.userAgent || navigator.vendor;
      const isMobileDevice =
        /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini/i.test(
          userAgent.toLowerCase()
        ) || window.matchMedia("(max-width: 768px)").matches;
      setIsMobile(isMobileDevice);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const handleClick = (e: React.MouseEvent) => {
    if (isMobile) {
      // On mobile, allow default tel: behavior
      return;
    }
    // On desktop, prevent default and show dialog
    e.preventDefault();
    setIsDialogOpen(true);
  };

  const handleWhatsAppCall = () => {
    window.open(`https://wa.me/${whatsappPhone}`, "_blank");
    setIsDialogOpen(false);
  };

  const handleWhatsAppMessage = () => {
    const message = encodeURIComponent(
      "Здравствуйте! Пишу с сайта АзияАльянсТрейд. Хотел бы узнать подробнее о вашей продукции."
    );
    window.open(`https://wa.me/${whatsappPhone}?text=${message}`, "_blank");
    setIsDialogOpen(false);
  };

  const handleCopyNumber = async () => {
    try {
      await navigator.clipboard.writeText(phoneNumber);
      toast({
        title: "Номер скопирован",
        description: phoneNumber,
      });
      setIsDialogOpen(false);
    } catch (err) {
      toast({
        title: "Ошибка",
        description: "Не удалось скопировать номер",
        variant: "destructive",
      });
    }
  };

  return (
    <>
      <a
        href={`tel:${cleanPhone}`}
        onClick={handleClick}
        className={`inline-flex items-center gap-2 hover:text-primary transition-colors cursor-pointer ${className}`}
      >
        {showIcon && <Phone className={iconClassName} />}
        {displayText || phoneNumber}
      </a>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-center text-xl">
              {phoneNumber}
            </DialogTitle>
          </DialogHeader>

          <div className="grid gap-3 py-4">
            <button
              onClick={handleWhatsAppCall}
              className="flex items-center gap-4 p-4 rounded-lg bg-[#25D366] hover:bg-[#20BD5A] text-white transition-colors"
            >
              <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                <Phone className="w-6 h-6" />
              </div>
              <div className="text-left">
                <div className="font-semibold">Позвонить в WhatsApp</div>
                <div className="text-sm opacity-80">
                  Голосовой звонок через WhatsApp
                </div>
              </div>
            </button>

            <button
              onClick={handleWhatsAppMessage}
              className="flex items-center gap-4 p-4 rounded-lg bg-[#25D366] hover:bg-[#20BD5A] text-white transition-colors"
            >
              <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                <MessageCircle className="w-6 h-6" />
              </div>
              <div className="text-left">
                <div className="font-semibold">Написать в WhatsApp</div>
                <div className="text-sm opacity-80">
                  Отправить сообщение
                </div>
              </div>
            </button>

            <button
              onClick={handleCopyNumber}
              className="flex items-center gap-4 p-4 rounded-lg bg-muted hover:bg-accent transition-colors"
            >
              <div className="w-12 h-12 rounded-full bg-background flex items-center justify-center">
                <Copy className="w-6 h-6 text-muted-foreground" />
              </div>
              <div className="text-left">
                <div className="font-semibold text-foreground">
                  Скопировать номер
                </div>
                <div className="text-sm text-muted-foreground">
                  Скопировать в буфер обмена
                </div>
              </div>
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};
