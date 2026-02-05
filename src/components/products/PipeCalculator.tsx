import { useState, useMemo } from "react";
import { Calculator, Weight, Ruler, Info, RotateCcw, Download } from "lucide-react";
import { jsPDF } from "jspdf";

interface CalculationResult {
  weightPerMeter: number;
  totalWeight: number;
  totalQuantity: number;
  outerSurfaceArea: number;
  innerSurfaceArea: number;
  crossSectionArea: number;
  innerDiameter: number;
  volume: number;
}

const presetPipes = [
  { diameter: 630, wallThickness: 8, label: "Ø630×8" },
  { diameter: 630, wallThickness: 9, label: "Ø630×9" },
  { diameter: 630, wallThickness: 10, label: "Ø630×10" },
  { diameter: 720, wallThickness: 8, label: "Ø720×8" },
  { diameter: 720, wallThickness: 9, label: "Ø720×9" },
  { diameter: 720, wallThickness: 10, label: "Ø720×10" },
  { diameter: 1020, wallThickness: 8, label: "Ø1020×8" },
  { diameter: 1020, wallThickness: 9, label: "Ø1020×9" },
  { diameter: 1020, wallThickness: 10, label: "Ø1020×10" },
];

// Плотность стали кг/м³
const STEEL_DENSITY = 7850;

export const PipeCalculator = () => {
  const [diameter, setDiameter] = useState<number>(720);
  const [wallThickness, setWallThickness] = useState<number>(9);
  const [length, setLength] = useState<number>(11);
  const [quantity, setQuantity] = useState<number>(1);

  const results = useMemo<CalculationResult | null>(() => {
    if (!diameter || !wallThickness || !length || diameter <= 0 || wallThickness <= 0 || length <= 0) {
      return null;
    }

    if (wallThickness >= diameter / 2) {
      return null;
    }

    // Все расчёты в метрах
    const D = diameter / 1000; // Внешний диаметр в метрах
    const t = wallThickness / 1000; // Толщина стенки в метрах
    const d = D - 2 * t; // Внутренний диаметр в метрах
    const L = length; // Длина в метрах

    // Площадь поперечного сечения металла (м²)
    const crossSectionArea = (Math.PI / 4) * (D * D - d * d);

    // Масса 1 метра трубы (кг)
    const weightPerMeter = crossSectionArea * STEEL_DENSITY;

    // Общая масса одной трубы (кг)
    const totalWeight = weightPerMeter * L;

    // Площадь наружной поверхности (м²)
    const outerSurfaceArea = Math.PI * D * L;

    // Площадь внутренней поверхности (м²)
    const innerSurfaceArea = Math.PI * d * L;

    // Внутренний объём трубы (м³)
    const volume = (Math.PI / 4) * d * d * L;

    return {
      weightPerMeter: Math.round(weightPerMeter * 100) / 100,
      totalWeight: Math.round(totalWeight * 100) / 100,
      totalQuantity: Math.round(totalWeight * quantity * 100) / 100,
      outerSurfaceArea: Math.round(outerSurfaceArea * 1000) / 1000,
      innerSurfaceArea: Math.round(innerSurfaceArea * 1000) / 1000,
      crossSectionArea: Math.round(crossSectionArea * 10000 * 100) / 100, // в см²
      innerDiameter: Math.round((diameter - 2 * wallThickness) * 10) / 10,
      volume: Math.round(volume * 1000 * 100) / 100, // в литрах
    };
  }, [diameter, wallThickness, length, quantity]);

  const handlePresetClick = (preset: typeof presetPipes[0]) => {
    setDiameter(preset.diameter);
    setWallThickness(preset.wallThickness);
  };

  const handleReset = () => {
    setDiameter(720);
    setWallThickness(9);
    setLength(11);
    setQuantity(1);
  };

  const handleDownloadPDF = () => {
    if (!results) return;

    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    
    // Header
    doc.setFontSize(18);
    doc.setTextColor(33, 61, 99);
    doc.text("Расчёт параметров трубы", pageWidth / 2, 25, { align: "center" });
    
    doc.setFontSize(10);
    doc.setTextColor(100, 100, 100);
    doc.text("ТОО «АзияАльянсТрейд»", pageWidth / 2, 33, { align: "center" });
    
    // Line separator
    doc.setDrawColor(33, 111, 191);
    doc.setLineWidth(0.5);
    doc.line(20, 38, pageWidth - 20, 38);
    
    // Input parameters
    doc.setFontSize(12);
    doc.setTextColor(33, 61, 99);
    doc.text("Входные параметры:", 20, 50);
    
    doc.setFontSize(10);
    doc.setTextColor(60, 60, 60);
    doc.text(`Диаметр трубы: ${diameter} мм`, 25, 60);
    doc.text(`Толщина стенки: ${wallThickness} мм`, 25, 68);
    doc.text(`Длина трубы: ${length} м`, 25, 76);
    doc.text(`Количество труб: ${quantity} шт.`, 25, 84);
    
    // Results
    doc.setFontSize(12);
    doc.setTextColor(33, 61, 99);
    doc.text("Результаты расчёта:", 20, 100);
    
    doc.setFontSize(10);
    doc.setTextColor(60, 60, 60);
    const resultsData = [
      [`Масса 1 м.п.:`, `${results.weightPerMeter} кг`],
      [`Масса одной трубы:`, `${results.totalWeight} кг`],
      [`Общая масса (${quantity} шт.):`, results.totalQuantity >= 1000 
        ? `${(results.totalQuantity / 1000).toFixed(2)} т`
        : `${results.totalQuantity} кг`],
      [`Внутренний диаметр:`, `${results.innerDiameter} мм`],
      [`Площадь сечения:`, `${results.crossSectionArea} см²`],
      [`Наружная площадь:`, `${results.outerSurfaceArea} м²`],
      [`Внутренний объём:`, `${results.volume} л`],
    ];
    
    let yPos = 110;
    resultsData.forEach(([label, value]) => {
      doc.text(label, 25, yPos);
      doc.text(value, 100, yPos);
      yPos += 10;
    });
    
    // Formula
    doc.setFontSize(9);
    doc.setTextColor(120, 120, 120);
    doc.text("Формула расчёта: M = π × (D² − d²) / 4 × ρ, где ρ = 7850 кг/м³", 20, yPos + 15);
    
    // Footer
    doc.setFontSize(8);
    doc.text(`Дата расчёта: ${new Date().toLocaleDateString("ru-RU")}`, 20, 280);
    doc.text("aziaalyanstreid@bk.ru | +7 701 777-36-18", pageWidth - 20, 280, { align: "right" });
    
    doc.save(`Расчёт_трубы_${diameter}x${wallThickness}.pdf`);
  };

  return (
    <div className="card-steel">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
            <Calculator className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-steel-dark">Калькулятор труб</h3>
            <p className="text-sm text-muted-foreground">Расчёт веса и параметров</p>
          </div>
        </div>
        <button
          onClick={handleReset}
          className="p-2 text-muted-foreground hover:text-steel-dark hover:bg-accent rounded-md transition-colors"
          title="Сбросить"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>

      {/* Быстрый выбор */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-steel-dark mb-2">
          Быстрый выбор (наша продукция)
        </label>
        <div className="flex flex-wrap gap-2">
          {presetPipes.map((preset) => (
            <button
              key={preset.label}
              onClick={() => handlePresetClick(preset)}
              className={`px-3 py-1.5 text-sm font-mono rounded-md border transition-colors ${
                diameter === preset.diameter && wallThickness === preset.wallThickness
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-accent border-border hover:border-primary/50"
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* Поля ввода */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        <div>
          <label className="block text-sm font-medium text-steel-dark mb-2">
            Диаметр, мм
          </label>
          <input
            type="number"
            value={diameter || ""}
            onChange={(e) => setDiameter(Number(e.target.value))}
            min={1}
            className="w-full px-3 py-2 border border-border rounded-md bg-surface-elevated
                     focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary
                     font-mono text-center transition-colors"
            placeholder="720"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-steel-dark mb-2">
            Стенка, мм
          </label>
          <input
            type="number"
            value={wallThickness || ""}
            onChange={(e) => setWallThickness(Number(e.target.value))}
            min={1}
            className="w-full px-3 py-2 border border-border rounded-md bg-surface-elevated
                     focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary
                     font-mono text-center transition-colors"
            placeholder="9"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-steel-dark mb-2">
            Длина, м
          </label>
          <input
            type="number"
            value={length || ""}
            onChange={(e) => setLength(Number(e.target.value))}
            min={0.1}
            step={0.1}
            className="w-full px-3 py-2 border border-border rounded-md bg-surface-elevated
                     focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary
                     font-mono text-center transition-colors"
            placeholder="11"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-steel-dark mb-2">
            Количество
          </label>
          <input
            type="number"
            value={quantity || ""}
            onChange={(e) => setQuantity(Number(e.target.value))}
            min={1}
            className="w-full px-3 py-2 border border-border rounded-md bg-surface-elevated
                     focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary
                     font-mono text-center transition-colors"
            placeholder="1"
          />
        </div>
      </div>

      {/* Результаты */}
      {results ? (
        <div className="space-y-4">
          {/* Основные показатели */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-primary/5 border border-primary/20 rounded-lg p-4 text-center">
              <Weight className="w-5 h-5 text-primary mx-auto mb-2" />
              <div className="text-2xl font-bold text-steel-dark font-mono">
                {results.weightPerMeter}
              </div>
              <div className="text-sm text-muted-foreground">кг / м.п.</div>
            </div>
            <div className="bg-primary/5 border border-primary/20 rounded-lg p-4 text-center">
              <Ruler className="w-5 h-5 text-primary mx-auto mb-2" />
              <div className="text-2xl font-bold text-steel-dark font-mono">
                {results.totalWeight}
              </div>
              <div className="text-sm text-muted-foreground">кг / труба</div>
            </div>
            <div className="bg-accent border border-border rounded-lg p-4 text-center">
              <Calculator className="w-5 h-5 text-primary mx-auto mb-2" />
              <div className="text-2xl font-bold text-steel-dark font-mono">
                {results.totalQuantity >= 1000 
                  ? `${(results.totalQuantity / 1000).toFixed(2)} т`
                  : `${results.totalQuantity} кг`
                }
              </div>
              <div className="text-sm text-muted-foreground">
                общий вес ({quantity} шт.)
              </div>
            </div>
          </div>

          {/* Дополнительные параметры */}
          <div className="border-t border-border pt-4">
            <div className="flex items-center gap-2 mb-3">
              <Info className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm font-medium text-steel-dark">
                Дополнительные параметры
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
              <div className="bg-muted/50 rounded-md p-3">
                <div className="text-muted-foreground mb-1">Внутренний Ø</div>
                <div className="font-mono font-medium">{results.innerDiameter} мм</div>
              </div>
              <div className="bg-muted/50 rounded-md p-3">
                <div className="text-muted-foreground mb-1">Площадь сечения</div>
                <div className="font-mono font-medium">{results.crossSectionArea} см²</div>
              </div>
              <div className="bg-muted/50 rounded-md p-3">
                <div className="text-muted-foreground mb-1">Наружная площадь</div>
                <div className="font-mono font-medium">{results.outerSurfaceArea} м²</div>
              </div>
              <div className="bg-muted/50 rounded-md p-3">
                <div className="text-muted-foreground mb-1">Внутренний объём</div>
                <div className="font-mono font-medium">{results.volume} л</div>
              </div>
            </div>
          </div>

          {/* Формула и кнопка скачивания */}
          <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
            <div className="text-xs text-muted-foreground bg-muted/30 rounded-md p-3 flex-1">
              <strong>Формула расчёта:</strong> M = π × (D² − d²) / 4 × ρ, где D — внешний диаметр, 
              d — внутренний диаметр, ρ = 7850 кг/м³ (плотность стали)
            </div>
            <button
              onClick={handleDownloadPDF}
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors text-sm font-medium shrink-0"
            >
              <Download className="w-4 h-4" />
              Скачать PDF
            </button>
          </div>
        </div>
      ) : (
        <div className="text-center py-8 text-muted-foreground">
          <Calculator className="w-12 h-12 mx-auto mb-3 opacity-30" />
          <p>Введите параметры трубы для расчёта</p>
          {wallThickness >= diameter / 2 && diameter > 0 && wallThickness > 0 && (
            <p className="text-red-500 text-sm mt-2">
              Ошибка: толщина стенки не может быть больше половины диаметра
            </p>
          )}
        </div>
      )}
    </div>
  );
};
