import { useState, useRef } from "react";
import { ChevronLeft, ChevronRight, X, ZoomIn, Play, Pause } from "lucide-react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

interface MediaItem {
  type: "image" | "video";
  src: string;
  alt?: string;
  title?: string;
}

interface MediaGalleryProps {
  items: MediaItem[];
  title: string;
  subtitle?: string;
}

export const MediaGallery = ({ items, title, subtitle }: MediaGalleryProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 320;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setIsLightboxOpen(true);
  };

  const navigateLightbox = (direction: "prev" | "next") => {
    if (direction === "prev") {
      setLightboxIndex((prev) => (prev === 0 ? items.length - 1 : prev - 1));
    } else {
      setLightboxIndex((prev) => (prev === items.length - 1 ? 0 : prev + 1));
    }
  };

  const currentItem = items[lightboxIndex];

  return (
    <div className="relative">
      {/* Scroll Buttons */}
      <button
        onClick={() => scroll("left")}
        className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-surface-elevated/90 backdrop-blur-sm rounded-full shadow-lg flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors -ml-4 md:ml-0"
        aria-label="Предыдущий"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <button
        onClick={() => scroll("right")}
        className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-surface-elevated/90 backdrop-blur-sm rounded-full shadow-lg flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors -mr-4 md:mr-0"
        aria-label="Следующий"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Scrollable Container */}
      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto scrollbar-hide scroll-smooth px-2 py-4"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {items.map((item, index) => (
          <div
            key={index}
            className="flex-shrink-0 w-[300px] md:w-[350px] group cursor-pointer"
            onClick={() => openLightbox(index)}
          >
            <div className="relative rounded-lg overflow-hidden shadow-lg bg-muted aspect-[4/3]">
              {item.type === "image" ? (
                <>
                  <img
                    src={item.src}
                    alt={item.alt || `Фото ${index + 1}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                    <ZoomIn className="w-10 h-10 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </>
              ) : (
                <>
                  <video
                    src={item.src}
                    className="w-full h-full object-cover"
                    preload="metadata"
                    muted
                  />
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center">
                      <Play className="w-8 h-8 text-steel-dark ml-1" />
                    </div>
                  </div>
                </>
              )}
            </div>
            {item.title && (
              <div className="mt-3 text-center">
                <h3 className="font-medium text-steel-dark">{item.title}</h3>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Indicators */}
      <div className="flex justify-center gap-2 mt-4">
        {items.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              setCurrentIndex(index);
              scrollRef.current?.children[index]?.scrollIntoView({
                behavior: "smooth",
                block: "nearest",
                inline: "center",
              });
            }}
            className={cn(
              "w-2 h-2 rounded-full transition-colors",
              index === currentIndex ? "bg-primary" : "bg-border"
            )}
            aria-label={`Перейти к ${index + 1}`}
          />
        ))}
      </div>

      {/* Lightbox Dialog */}
      <Dialog open={isLightboxOpen} onOpenChange={setIsLightboxOpen}>
        <DialogContent className="max-w-[95vw] max-h-[95vh] p-0 bg-black/95 border-none">
          <button
            onClick={() => setIsLightboxOpen(false)}
            className="absolute top-4 right-4 z-50 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
          >
            <X className="w-6 h-6 text-white" />
          </button>

          {/* Navigation Arrows */}
          <button
            onClick={() => navigateLightbox("prev")}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-50 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
          >
            <ChevronLeft className="w-8 h-8 text-white" />
          </button>

          <button
            onClick={() => navigateLightbox("next")}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-50 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
          >
            <ChevronRight className="w-8 h-8 text-white" />
          </button>

          {/* Content */}
          <div className="flex items-center justify-center w-full h-[85vh]">
            {currentItem?.type === "image" ? (
              <img
                src={currentItem.src}
                alt={currentItem.alt || "Фото"}
                className="max-w-full max-h-full object-contain"
              />
            ) : (
              <video
                src={currentItem?.src}
                controls
                autoPlay
                className="max-w-full max-h-full"
              >
                Ваш браузер не поддерживает видео.
              </video>
            )}
          </div>

          {/* Counter */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/80 text-sm">
            {lightboxIndex + 1} / {items.length}
          </div>

          {/* Title */}
          {currentItem?.title && (
            <div className="absolute bottom-12 left-1/2 -translate-x-1/2 text-white text-lg font-medium">
              {currentItem.title}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};
