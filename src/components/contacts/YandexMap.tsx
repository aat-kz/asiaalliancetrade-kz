import { useEffect, useRef } from "react";

declare global {
  interface Window {
    ymaps: any;
  }
}

interface Location {
  title: string;
  description: string;
  coordinates: [number, number];
}

// Координаты для Павлодара:
// Офис: ул. Достоевского, 1 - центральная часть города
// Производство: ул. Малайсары батыр, ст-е 85 - промышленная зона
const locations: Location[] = [
  {
    title: "Офис АзияАльянсТрейд",
    description: "РК, 140003, г. Павлодар, ул. Достоевского, 1<br/>Тел: +7 701 777-36-18, +7 776 777-36-18",
    coordinates: [52.273164, 76.936401], // ул. Достоевского, центр Павлодара
  },
  {
    title: "Производство и склад",
    description: "РК, 140001, г. Павлодар, ул. Малайсары батыр, ст-е 85<br/>Тел: +7 701 777-36-18, +7 776 777-36-18",
    coordinates: [52.294082, 77.060701], // ул. Малайсары батыр, промзона
  },
];

export const YandexMap = () => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);

  useEffect(() => {
    const existingScript = document.querySelector(
      'script[src*="api-maps.yandex.ru"]'
    );

    const initMap = () => {
      if (!mapRef.current || mapInstanceRef.current) return;

      window.ymaps.ready(() => {
        // Центр Павлодара
        const map = new window.ymaps.Map(mapRef.current, {
          center: [52.285714, 76.940504],
          zoom: 13,
          controls: ["zoomControl", "fullscreenControl", "geolocationControl"],
        });

        mapInstanceRef.current = map;

        // Добавляем метки
        locations.forEach((location, index) => {
          const placemark = new window.ymaps.Placemark(
            location.coordinates,
            {
              balloonContentHeader: `<strong style="font-size: 14px;">${location.title}</strong>`,
              balloonContentBody: `<div style="padding: 5px 0;">${location.description}</div>`,
              hintContent: location.title,
            },
            {
              preset: index === 0 
                ? "islands#blueCircleDotIconWithCaption"
                : "islands#redIndustryIcon",
              iconCaptionMaxWidth: '200',
            }
          );
          map.geoObjects.add(placemark);
        });

        // Подстраиваем масштаб под обе метки
        map.setBounds(map.geoObjects.getBounds(), {
          checkZoomRange: true,
          zoomMargin: 60,
        });
      });
    };

    if (existingScript) {
      if (window.ymaps) {
        initMap();
      } else {
        existingScript.addEventListener("load", initMap);
      }
    } else {
      const script = document.createElement("script");
      script.src = "https://api-maps.yandex.ru/2.1/?lang=ru_RU";
      script.async = true;
      script.onload = initMap;
      document.head.appendChild(script);
    }

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.destroy();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  return (
    <div className="relative w-full h-full min-h-[400px]">
      <div ref={mapRef} className="absolute inset-0" />
      
      {/* Легенда */}
      <div className="absolute bottom-4 left-4 bg-surface-elevated/95 backdrop-blur-sm rounded-lg shadow-lg p-4 z-10 max-w-xs">
        <div className="text-sm font-semibold text-steel-dark mb-3">Наши адреса:</div>
        <div className="space-y-3 text-sm">
          <div className="flex items-start gap-2">
            <div className="w-3 h-3 rounded-full bg-blue-500 mt-1 shrink-0" />
            <div>
              <div className="font-medium text-steel-dark">Офис</div>
              <div className="text-muted-foreground text-xs">ул. Достоевского, 1</div>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500 mt-1 shrink-0" />
            <div>
              <div className="font-medium text-steel-dark">Производство и склад</div>
              <div className="text-muted-foreground text-xs">ул. Малайсары батыр, ст-е 85</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
