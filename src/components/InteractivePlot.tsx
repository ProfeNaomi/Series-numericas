import { useState, useMemo } from "react";
import { taylorFunctions, TaylorFunction } from "../data";
import { MathExpression } from "./Math";
import { Sliders, Sparkles, AlertCircle, Info, RefreshCw, ZoomIn, ZoomOut } from "lucide-react";

export function InteractivePlot() {
  const [activeFuncId, setActiveFuncId] = useState<string>("seno");
  const [terms, setTerms] = useState<number>(3); // N = número de términos/aproximaciones
  const [zoom, setZoom] = useState<number>(1.0);

  const activeFunc = useMemo(() => {
    return taylorFunctions.find((f) => f.id === activeFuncId) || taylorFunctions[0];
  }, [activeFuncId]);

  // Dimensiones del canvas SVG
  const width = 600;
  const height = 400;

  // Rango de coordenadas matemáticas por defecto
  const xMin = -6.5 / zoom;
  const xMax = 6.5 / zoom;
  const yMin = -4.0 / zoom;
  const yMax = 4.0 / zoom;

  // Mapear coordenadas de matemáticas a pantalla SVG
  const mapX = (x: number) => {
    return ((x - xMin) / (xMax - xMin)) * width;
  };

  const mapY = (y: number) => {
    return height - ((y - yMin) / (yMax - yMin)) * height;
  };

  // Generar la curva de la función original
  const originalPath = useMemo(() => {
    let d = "";
    const steps = 300;
    let isDrawing = false;

    for (let i = 0; i <= steps; i++) {
      const pct = i / steps;
      const x = xMin + pct * (xMax - xMin);

      // Criterios especiales por dominio de función
      if (activeFunc.id === "logaritmo" && x <= -0.99) continue;
      if (activeFunc.id === "geometrica" && Math.abs(x - 1) < 0.05) {
        // Rompemos el trazo en la asíntota de x = 1
        isDrawing = false;
        continue;
      }

      try {
        const y = activeFunc.evalActual(x);

        if (!isNaN(y) && isFinite(y) && y >= yMin * 2 && y <= yMax * 2) {
          const px = mapX(x);
          const py = mapY(y);

          if (!isDrawing) {
            d += ` M ${px} ${py}`;
            isDrawing = true;
          } else {
            d += ` L ${px} ${py}`;
          }
        } else {
          isDrawing = false;
        }
      } catch (err) {
        isDrawing = false;
      }
    }
    return d;
  }, [activeFunc, xMin, xMax, zoom]);

  // Generar la curva de la serie de Taylor aproximada
  const taylorPath = useMemo(() => {
    let d = "";
    const steps = 300;
    let isDrawing = false;

    for (let i = 0; i <= steps; i++) {
      const pct = i / steps;
      const x = xMin + pct * (xMax - xMin);

      // Criterios especiales de dominio para evitar overflow matemático
      if (activeFunc.id === "logaritmo" && x <= -0.99) continue;
      if (activeFunc.id === "geometrica" && Math.abs(x - 1) < 0.05) {
        isDrawing = false;
        continue;
      }

      try {
        const y = activeFunc.evalTaylor(x, terms);

        if (!isNaN(y) && isFinite(y) && y >= yMin * 3 && y <= yMax * 3) {
          const px = mapX(x);
          const py = mapY(y);

          if (!isDrawing) {
            d += ` M ${px} ${py}`;
            isDrawing = true;
          } else {
            d += ` L ${px} ${py}`;
          }
        } else {
          isDrawing = false;
        }
      } catch (err) {
        isDrawing = false;
      }
    }
    return d;
  }, [activeFunc, terms, xMin, xMax, zoom]);

  // Generar la cuadrícula (grid) y marcas de eje
  const gridLines = useMemo(() => {
    const lines = [];
    
    // Líneas verticales (X)
    const xStep = 1;
    const startX = Math.ceil(xMin / xStep) * xStep;
    for (let x = startX; x <= xMax; x += xStep) {
      if (Math.abs(x) < 0.01) continue; // No dibujar sobre el eje Y
      const px = mapX(x);
      lines.push(
        <line
          key={`vx-${x}`}
          x1={px}
          y1={0}
          x2={px}
          y2={height}
          className="stroke-slate-800/60 stroke-[0.5]"
          strokeDasharray="2,4"
        />
      );
    }

    // Líneas horizontales (Y)
    const yStep = 1;
    const startY = Math.ceil(yMin / yStep) * yStep;
    for (let y = startY; y <= yMax; y += yStep) {
      if (Math.abs(y) < 0.01) continue; // No dibujar sobre el eje X
      const py = mapY(y);
      lines.push(
        <line
          key={`hy-${y}`}
          x1={0}
          y1={py}
          x2={width}
          y2={py}
          className="stroke-slate-800/60 stroke-[0.5]"
          strokeDasharray="2,4"
        />
      );
    }

    return lines;
  }, [xMin, xMax, yMin, yMax, zoom]);

  // Ejes principales y etiquetas
  const originX = mapX(0);
  const originY = mapY(0);

  // Generador de la fórmula LaTeX en tiempo real
  const dynamicLaTeX = useMemo(() => {
    const N = terms;
    switch (activeFunc.id) {
      case "seno":
        let s = "P_{" + (2 * N - 1) + "}(x) = ";
        const sTerms = [];
        for (let n = 0; n < N; n++) {
          const power = 2 * n + 1;
          const coeff = n % 2 === 0 ? "+" : "-";
          let termStr = "";
          if (power === 1) termStr = "x";
          else termStr = `\\frac{x^{${power}}}{${power}!}`;
          
          if (n === 0) {
            sTerms.push(termStr);
          } else {
            sTerms.push(`${coeff} ${termStr}`);
          }
        }
        return s + sTerms.join(" ");

      case "coseno":
        let c = "P_{" + (2 * N - 2) + "}(x) = ";
        const cTerms = [];
        for (let n = 0; n < N; n++) {
          const power = 2 * n;
          const coeff = n % 2 === 0 ? "+" : "-";
          let termStr = "";
          if (power === 0) termStr = "1";
          else termStr = `\\frac{x^{${power}}}{${power}!}`;

          if (n === 0) {
            cTerms.push(termStr);
          } else {
            cTerms.push(`${coeff} ${termStr}`);
          }
        }
        return c + cTerms.join(" ");

      case "exponencial":
        let e = "P_{" + (N - 1) + "}(x) = ";
        const eTerms = [];
        for (let n = 0; n < N; n++) {
          let termStr = "";
          if (n === 0) termStr = "1";
          else if (n === 1) termStr = "x";
          else termStr = `\\frac{x^{${n}}}{${n}!}`;
          eTerms.push(termStr);
        }
        return e + eTerms.join(" + ");

      case "logaritmo":
        let l = "P_{" + N + "}(x) = ";
        const lTerms = [];
        for (let n = 1; n <= N; n++) {
          const coeff = n % 2 === 1 ? "+" : "-";
          let termStr = "";
          if (n === 1) termStr = "x";
          else termStr = `\\frac{x^{${n}}}{${n}}`;

          if (n === 1) {
            lTerms.push(termStr);
          } else {
            lTerms.push(`${coeff} ${termStr}`);
          }
        }
        return l + lTerms.join(" ");

      case "sinh":
        let sh = "P_{" + (2 * N - 1) + "}(x) = ";
        const shTerms = [];
        for (let n = 0; n < N; n++) {
          const power = 2 * n + 1;
          let termStr = "";
          if (power === 1) termStr = "x";
          else termStr = `\\frac{x^{${power}}}{${power}!}`;
          shTerms.push(termStr);
        }
        return sh + shTerms.join(" + ");

      case "cosh":
        let ch = "P_{" + (2 * N - 2) + "}(x) = ";
        const chTerms = [];
        for (let n = 0; n < N; n++) {
          const power = 2 * n;
          let termStr = "";
          if (power === 0) termStr = "1";
          else termStr = `\\frac{x^{${power}}}{${power}!}`;
          chTerms.push(termStr);
        }
        return ch + chTerms.join(" + ");

      case "arctan":
        let at = "P_{" + (2 * N - 1) + "}(x) = ";
        const atTerms = [];
        for (let n = 0; n < N; n++) {
          const power = 2 * n + 1;
          const coeff = n % 2 === 0 ? "+" : "-";
          let termStr = "";
          if (power === 1) termStr = "x";
          else termStr = `\\frac{x^{${power}}}{${power}}`;

          if (n === 0) {
            atTerms.push(termStr);
          } else {
            atTerms.push(`${coeff} ${termStr}`);
          }
        }
        return at + atTerms.join(" ");

      case "geometrica":
        let g = "P_{" + (N - 1) + "}(x) = ";
        const gTerms = [];
        for (let n = 0; n < N; n++) {
          let termStr = "";
          if (n === 0) termStr = "1";
          else if (n === 1) termStr = "x";
          else termStr = `x^{${n}}`;
          gTerms.push(termStr);
        }
        return g + gTerms.join(" + ");

      default:
        return activeFunc.seriesLaTeX;
    }
  }, [activeFunc, terms]);

  return (
    <div className="bg-slate-900/60 backdrop-blur-xl border border-slate-800/80 rounded-3xl p-6 md:p-8 shadow-2xl">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Menu controls and settings */}
        <div className="lg:col-span-4 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center space-x-2 text-cyan-400 font-bold text-xs uppercase tracking-widest">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span>Simulación Interactiva</span>
            </div>
            <h3 className="text-2xl font-extrabold tracking-tight text-white">
              Aproximación de Taylor
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Elige una función y observa cómo sumar infinitos términos polinómicos recrea la curva matemática exacta.
            </p>
          </div>

          {/* Function Selector Buttons */}
          <div className="space-y-2">
            <label className="text-slate-400 text-xs font-bold uppercase tracking-wider block mb-1">
              Función a Representar
            </label>
            <div className="grid grid-cols-2 gap-2">
              {taylorFunctions.map((func) => (
                <button
                  key={func.id}
                  onClick={() => setActiveFuncId(func.id)}
                  className={`px-3 py-2 rounded-xl text-xs font-bold border transition-all duration-200 text-left ${
                    activeFuncId === func.id
                      ? "bg-cyan-500/10 border-cyan-500 text-cyan-400 shadow-sm shadow-cyan-500/5"
                      : "bg-slate-950/20 border-slate-800 text-slate-400 hover:bg-slate-800/40 hover:text-white"
                  }`}
                >
                  {func.name}
                </button>
              ))}
            </div>
          </div>

          {/* Stepper / Slider for Terms */}
          <div className="bg-slate-950/40 border border-slate-800/60 p-4 rounded-2xl space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-slate-300 text-xs font-bold uppercase tracking-wider flex items-center space-x-2">
                <Sliders className="w-3.5 h-3.5 text-cyan-400" />
                <span>Términos (N)</span>
              </span>
              <span className="bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 text-xs font-extrabold px-3 py-1 rounded-full shadow-inner">
                {terms} {terms === 1 ? "Término" : "Términos"}
              </span>
            </div>

            <div className="flex items-center space-x-4">
              <button
                onClick={() => setTerms((t) => Math.max(1, t - 1))}
                className="w-10 h-10 shrink-0 bg-slate-800 border border-slate-700 hover:bg-slate-700 active:scale-95 text-white font-extrabold rounded-xl transition-all flex items-center justify-center cursor-pointer"
              >
                -
              </button>
              <input
                type="range"
                min="1"
                max="10"
                value={terms}
                onChange={(e) => setTerms(parseInt(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
              />
              <button
                onClick={() => setTerms((t) => Math.min(10, t + 1))}
                className="w-10 h-10 shrink-0 bg-slate-800 border border-slate-700 hover:bg-slate-700 active:scale-95 text-white font-extrabold rounded-xl transition-all flex items-center justify-center cursor-pointer"
              >
                +
              </button>
            </div>
            
            <div className="text-[11px] text-slate-500 flex items-start space-x-1.5 leading-relaxed pt-1">
              <AlertCircle className="w-3 h-3 text-cyan-500 shrink-0 mt-0.5" />
              <span>
                N representa el número de términos del desarrollo de potencias de Maclaurin sumados para construir la aproximación.
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Visualization and Math panel */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Plotting board */}
          <div className="bg-slate-950 border border-slate-800/80 rounded-2xl overflow-hidden relative group">
            
            {/* Legend inside the graph */}
            <div className="absolute top-4 left-4 bg-slate-900/80 border border-slate-800/60 p-3 rounded-xl flex flex-col space-y-2 backdrop-blur-md text-xs font-semibold shadow-md pointer-events-none z-10">
              <div className="flex items-center space-x-2">
                <span className="w-4 h-1.5 bg-emerald-400 rounded-full" />
                <span className="text-slate-300">Función Real:</span>
                <span className="text-emerald-400 font-bold font-mono text-[11px]">
                  <MathExpression math={activeFunc.mathFormula} />
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="w-4 h-1.5 bg-cyan-400 border-t border-cyan-500 border-dashed rounded-full" />
                <span className="text-slate-300">Polinomio T{terms}:</span>
                <span className="text-cyan-400 font-bold font-mono text-[11px]">
                  P_{activeFunc.id === "seno" || activeFunc.id === "sinh" || activeFunc.id === "arctan" ? 2 * terms - 1 : activeFunc.id === "coseno" || activeFunc.id === "cosh" ? 2 * terms - 2 : terms - 1}(x)
                </span>
              </div>
            </div>

            {/* Plot Controls (Zoom) */}
            <div className="absolute bottom-4 right-4 flex items-center space-x-1.5 bg-slate-900/80 border border-slate-800/60 p-1.5 rounded-xl backdrop-blur-md shadow-md z-10">
              <button
                onClick={() => setZoom((z) => Math.min(2.5, z + 0.25))}
                title="Acercar Zoom"
                className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 active:scale-95 text-slate-300 hover:text-white transition-all flex items-center justify-center cursor-pointer"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              <button
                onClick={() => setZoom((z) => Math.max(0.5, z - 0.25))}
                title="Alejar Zoom"
                className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 active:scale-95 text-slate-300 hover:text-white transition-all flex items-center justify-center cursor-pointer"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <button
                onClick={() => { setZoom(1.0); setTerms(3); }}
                title="Restablecer"
                className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 active:scale-95 text-slate-300 hover:text-white transition-all flex items-center justify-center cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* SVG Plotter */}
            <svg
              viewBox={`0 0 ${width} ${height}`}
              className="w-full h-auto max-h-[360px] md:max-h-[400px] overflow-hidden"
            >
              {/* Background grid */}
              {gridLines}

              {/* Coordinate axis */}
              {/* Eje X */}
              {originY >= 0 && originY <= height && (
                <line
                  x1={0}
                  y1={originY}
                  x2={width}
                  y2={originY}
                  className="stroke-slate-700 stroke-[1.5]"
                />
              )}
              {/* Eje Y */}
              {originX >= 0 && originX <= width && (
                <line
                  x1={originX}
                  y1={0}
                  x2={originX}
                  y2={height}
                  className="stroke-slate-700 stroke-[1.5]"
                />
              )}

              {/* Ticks y etiquetas del eje X */}
              {originY >= 0 && originY <= height && (
                <>
                  {/* Etiqueta x = 0 */}
                  <text
                    x={originX - 12}
                    y={originY + 16}
                    className="fill-slate-500 font-semibold font-mono text-[10px]"
                  >
                    0
                  </text>
                  
                  {/* Marca Pi */}
                  {mapX(Math.PI) < width && (
                    <>
                      <line x1={mapX(Math.PI)} y1={originY - 3} x2={mapX(Math.PI)} y2={originY + 3} className="stroke-slate-600 stroke-[1.5]" />
                      <text x={mapX(Math.PI) - 8} y={originY + 16} className="fill-slate-400 font-semibold font-mono text-[9px]">π</text>
                    </>
                  )}
                  {/* Marca -Pi */}
                  {mapX(-Math.PI) > 0 && (
                    <>
                      <line x1={mapX(-Math.PI)} y1={originY - 3} x2={mapX(-Math.PI)} y2={originY + 3} className="stroke-slate-600 stroke-[1.5]" />
                      <text x={mapX(-Math.PI) - 10} y={originY + 16} className="fill-slate-400 font-semibold font-mono text-[9px]">-π</text>
                    </>
                  )}
                  {/* Marca 2Pi */}
                  {mapX(2 * Math.PI) < width && (
                    <>
                      <line x1={mapX(2 * Math.PI)} y1={originY - 3} x2={mapX(2 * Math.PI)} y2={originY + 3} className="stroke-slate-600 stroke-[1.5]" />
                      <text x={mapX(2 * Math.PI) - 12} y={originY + 16} className="fill-slate-400 font-semibold font-mono text-[9px]">2π</text>
                    </>
                  )}
                  {/* Marca -2Pi */}
                  {mapX(-2 * Math.PI) > 0 && (
                    <>
                      <line x1={mapX(-2 * Math.PI)} y1={originY - 3} x2={mapX(-2 * Math.PI)} y2={originY + 3} className="stroke-slate-600 stroke-[1.5]" />
                      <text x={mapX(-2 * Math.PI) - 14} y={originY + 16} className="fill-slate-400 font-semibold font-mono text-[9px]">-2π</text>
                    </>
                  )}
                </>
              )}

              {/* Ticks y etiquetas del eje Y */}
              {originX >= 0 && originX <= width && (
                <>
                  {/* Marca y = 1 */}
                  {mapY(1) > 0 && (
                    <>
                      <line x1={originX - 3} y1={mapY(1)} x2={originX + 3} y2={mapY(1)} className="stroke-slate-600 stroke-[1.5]" />
                      <text x={originX + 8} y={mapY(1) + 4} className="fill-slate-400 font-semibold font-mono text-[9px]">1</text>
                    </>
                  )}
                  {/* Marca y = -1 */}
                  {mapY(-1) < height && (
                    <>
                      <line x1={originX - 3} y1={mapY(-1)} x2={originX + 3} y2={mapY(-1)} className="stroke-slate-600 stroke-[1.5]" />
                      <text x={originX + 8} y={mapY(-1) + 4} className="fill-slate-400 font-semibold font-mono text-[9px]">-1</text>
                    </>
                  )}
                  {/* Marca y = 2 */}
                  {mapY(2) > 0 && (
                    <>
                      <line x1={originX - 3} y1={mapY(2)} x2={originX + 3} y2={mapY(2)} className="stroke-slate-600 stroke-[1.5]" />
                      <text x={originX + 8} y={mapY(2) + 4} className="fill-slate-400 font-semibold font-mono text-[9px]">2</text>
                    </>
                  )}
                  {/* Marca y = -2 */}
                  {mapY(-2) < height && (
                    <>
                      <line x1={originX - 3} y1={mapY(-2)} x2={originX + 3} y2={mapY(-2)} className="stroke-slate-600 stroke-[1.5]" />
                      <text x={originX + 8} y={mapY(-2) + 4} className="fill-slate-400 font-semibold font-mono text-[9px]">-2</text>
                    </>
                  )}
                </>
              )}

              {/* CURVA DE FUNCIÓN ORIGINAL */}
              <path
                d={originalPath}
                fill="none"
                className="stroke-emerald-400 stroke-[3.5] drop-shadow-[0_0_8px_rgba(52,211,153,0.3)] transition-all duration-300"
              />

              {/* CURVA DEL POLINOMIO DE TAYLOR */}
              <path
                d={taylorPath}
                fill="none"
                className="stroke-cyan-400 stroke-[2.5] stroke-dasharray-[5,5] drop-shadow-[0_0_8px_rgba(34,211,238,0.3)] transition-all duration-300"
              />
            </svg>
          </div>

          {/* Mathematical details and LaTeX display */}
          <div className="bg-slate-950/40 border border-slate-800/80 p-5 rounded-2xl space-y-4">
            
            {/* Dynamic LaTeX Formula Card */}
            <div>
              <span className="text-slate-400 text-xs font-bold uppercase tracking-wider block mb-2">
                Fórmula de Aproximación en Tiempo Real
              </span>
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex items-center justify-center overflow-x-auto overflow-y-hidden shadow-inner text-cyan-400">
                <MathExpression math={dynamicLaTeX} block={true} className="text-lg md:text-xl font-bold" />
              </div>
            </div>

            {/* Educational Info box */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 pt-2">
              <div className="md:col-span-5 bg-slate-900/50 border border-slate-800 rounded-xl p-4 space-y-1">
                <span className="text-slate-400 text-[10px] font-bold uppercase tracking-wider flex items-center space-x-1.5">
                  <Info className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Región de Convergencia</span>
                </span>
                <div className="text-sm font-extrabold text-white font-mono py-1">
                  <MathExpression math={activeFunc.convergenceInterval} />
                </div>
              </div>
              
              <div className="md:col-span-7 bg-slate-900/50 border border-slate-800 rounded-xl p-4">
                <span className="text-slate-400 text-[10px] font-bold uppercase tracking-wider block mb-1">
                  Descripción Teórica
                </span>
                <p className="text-xs text-slate-300 leading-relaxed font-medium">
                  {activeFunc.explanation}
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
