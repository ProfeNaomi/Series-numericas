import { useState, useEffect, useMemo } from "react";
import { BookOpen, GraduationCap, ChevronRight, HelpCircle, Code, Play, Pause, RefreshCw, BarChart2, Star, Github } from "lucide-react";
import { columnsData, convergenceConcepts } from "./data";
import { MathExpression } from "./components/Math";
import { InteractivePlot } from "./components/InteractivePlot";
import { Quiz } from "./components/Quiz";

// Definición de sucesiones para la simulación interactiva inicial
interface SequenceItem {
  id: string;
  name: string;
  formula: string;
  limit: string;
  evaluator: (n: number) => number;
  isConvergent: boolean;
  desc: string;
}

const simulationSequences: SequenceItem[] = [
  {
    id: "conv-1",
    name: "Convergente: 1 / n",
    formula: "a_n = \\frac{1}{n}",
    limit: "L = 0",
    evaluator: (n) => 1 / n,
    isConvergent: true,
    desc: "A medida que n avanza, la distancia al límite se reduce a cero. Los puntos se agrupan en torno al eje horizontal."
  },
  {
    id: "conv-2",
    name: "Convergente: n / (n + 1)",
    formula: "a_n = \\frac{n}{n+1}",
    limit: "L = 1",
    evaluator: (n) => n / (n + 1),
    isConvergent: true,
    desc: "La sucesión escala progresivamente aproximándose a la cota superior horizontal y estableciéndose en 1."
  },
  {
    id: "div-1",
    name: "Divergente (Lineal): 0.15 * n",
    formula: "a_n = 0.15 \\cdot n",
    limit: "L = \\infty",
    evaluator: (n) => 0.15 * n,
    isConvergent: false,
    desc: "Los términos continúan aumentando linealmente sin límite superior, escapando hacia el infinito positivo."
  },
  {
    id: "div-2",
    name: "Divergente (Oscilante): (-1)^n * (1 - 1/n)",
    formula: "a_n = (-1)^n \\left(1 - \\frac{1}{n}\\right)",
    limit: "\\text{No existe}",
    evaluator: (n) => Math.pow(-1, n) * (1 - 1 / n),
    isConvergent: false,
    desc: "Los términos saltan alternadamente entre cotas positivas y negativas, oscilando indefinidamente sin estabilizarse."
  }
];

export default function App() {
  // Sucesión activa en el simulador
  const [activeSeqId, setActiveSeqId] = useState<string>("conv-1");
  const [visibleTerms, setVisibleTerms] = useState<number>(8);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const activeSeq = useMemo(() => {
    return simulationSequences.find((s) => s.id === activeSeqId) || simulationSequences[0];
  }, [activeSeqId]);

  // Simulación secuencial (reproducción automática)
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setVisibleTerms((prev) => {
          if (prev >= 20) {
            return 1; // Reinicia al llegar a 20
          }
          return prev + 1;
        });
      }, 500);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  // Dimensiones del gráfico de sucesiones
  const simW = 500;
  const simH = 200;
  const margin = 30;

  const mapSimX = (n: number) => {
    return margin + ((n - 1) / 19) * (simW - 2 * margin);
  };

  const mapSimY = (val: number) => {
    // Escala estática en Y de -1.5 a 1.5
    const minVal = -1.3;
    const maxVal = 1.3;
    return simH - margin - ((val - minVal) / (maxVal - minVal)) * (simH - 2 * margin);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
      
      {/* 1. CABECERA PREMIUM (HERO SECTION) */}
      <header className="relative py-16 px-6 md:px-12 border-b border-slate-900 overflow-hidden bg-gradient-to-b from-slate-950 via-indigo-950/20 to-slate-950">
        {/* Glowing background shapes */}
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/4 right-1/4 w-[350px] h-[350px] bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 relative z-10">
          <div className="space-y-4 text-center md:text-left">
            <div className="inline-flex items-center space-x-2 bg-indigo-500/10 border border-indigo-500/20 px-3.5 py-1.5 rounded-full text-xs font-bold text-indigo-300">
              <GraduationCap className="w-4 h-4" />
              <span>Plataforma Académica</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-indigo-300">
              Series Numéricas
            </h1>
            <p className="text-xl md:text-2xl font-extrabold text-cyan-400 tracking-tight flex items-center justify-center md:justify-start gap-2">
              <span>Profe Naomi</span>
              <span className="text-slate-600">|</span>
              <span className="text-slate-300 text-sm md:text-base font-semibold">Cálculo e Infinitos</span>
            </p>
            <p className="max-w-2xl text-sm md:text-base text-slate-400 font-medium leading-relaxed">
              Explora visualmente el fascinante mundo de las sumas infinitas. Entiende los teoremas de convergencia, visualiza polinomios de Taylor en tiempo real y ponte a prueba con nuestro quiz interactivo.
            </p>
          </div>

          {/* Glowing Stats Badge */}
          <div className="bg-slate-900/80 backdrop-blur-xl border border-slate-800 p-6 rounded-2xl flex items-center space-x-4 shadow-xl shrink-0 hover:border-slate-700/80 transition-colors">
            <div className="w-12 h-12 bg-cyan-500/10 border border-cyan-500/30 rounded-xl flex items-center justify-center text-cyan-400">
              <Star className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <span className="block text-slate-400 text-[10px] uppercase font-bold tracking-wider">Módulos Activos</span>
              <span className="text-lg font-black text-white">3 Columnas + Laboratorio</span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 md:px-8 py-16 space-y-24">

        {/* 2. CONCEPTOS DE CONVERGENCIA Y SIMULADOR DE SUCESIONES */}
        <section className="bg-slate-900/30 border border-slate-900 rounded-3xl p-6 md:p-10 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            
            {/* Left side: Definitions */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <h2 className="text-3xl font-extrabold text-white tracking-tight">
                  {convergenceConcepts.title}
                </h2>
                <p className="text-slate-400 text-sm leading-relaxed font-medium">
                  {convergenceConcepts.intro}
                </p>
              </div>

              {/* Convergence vs Divergence Cards */}
              <div className="space-y-4">
                {convergenceConcepts.concepts.map((c, idx) => (
                  <div
                    key={idx}
                    className={`p-5 rounded-2xl border bg-gradient-to-br ${c.gradient} transition-all duration-300 hover:scale-[1.01]`}
                  >
                    <div className="flex justify-between items-center mb-2">
                      <h4 className={`font-extrabold text-lg ${c.accent}`}>{c.title}</h4>
                      <span className="bg-slate-950/60 border border-slate-800/80 text-[11px] font-mono px-3 py-1 rounded-lg text-slate-300 font-bold">
                        <MathExpression math={c.formula} />
                      </span>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed font-medium">
                      <MathExpression math={c.description} />
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right side: Sucesiones Simulator */}
            <div className="lg:col-span-7 bg-slate-950/80 border border-slate-900 p-6 rounded-2xl flex flex-col justify-between space-y-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-slate-800/50 pb-4 gap-4">
                <div>
                  <span className="text-cyan-400 text-xs font-bold uppercase tracking-widest block mb-1">
                    Visualizador Analítico
                  </span>
                  <h4 className="text-lg font-bold text-white">Simulador de Sucesiones</h4>
                </div>
                {/* Selector */}
                <select
                  value={activeSeqId}
                  onChange={(e) => {
                    setActiveSeqId(e.target.value);
                    setVisibleTerms(8);
                    setIsPlaying(false);
                  }}
                  className="bg-slate-900 border border-slate-800 px-3 py-2 rounded-xl text-xs font-bold text-slate-300 outline-none focus:border-cyan-500 cursor-pointer"
                >
                  {simulationSequences.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Plot area */}
              <div className="bg-slate-950 border border-slate-900/60 rounded-xl overflow-hidden relative">
                
                {/* Visual grid inside plotter */}
                <svg viewBox={`0 0 ${simW} ${simH}`} className="w-full h-auto max-h-[220px]">
                  {/* Grid Lines */}
                  <line x1={margin} y1={mapSimY(0)} x2={simW - margin} y2={mapSimY(0)} className="stroke-slate-800 stroke-[1.5]" />
                  <line x1={margin} y1={mapSimY(1)} x2={simW - margin} y2={mapSimY(1)} className="stroke-slate-900/60 stroke-[0.8] stroke-dasharray-[2,4]" />
                  <line x1={margin} y1={mapSimY(-1)} x2={simW - margin} y2={mapSimY(-1)} className="stroke-slate-900/60 stroke-[0.8] stroke-dasharray-[2,4]" />

                  {/* Horizontal grid lines labels */}
                  <text x={margin - 18} y={mapSimY(0) + 4} className="fill-slate-500 text-[9px] font-bold">0</text>
                  <text x={margin - 18} y={mapSimY(1) + 4} className="fill-slate-600 text-[9px] font-bold">1</text>
                  <text x={margin - 22} y={mapSimY(-1) + 4} className="fill-slate-600 text-[9px] font-bold">-1</text>

                  {/* Limit horizontal line (if convergent) */}
                  {activeSeq.isConvergent && (
                    <line
                      x1={margin}
                      y1={mapSimY(activeSeq.id === "conv-1" ? 0 : 1)}
                      x2={simW - margin}
                      y2={mapSimY(activeSeq.id === "conv-1" ? 0 : 1)}
                      className="stroke-cyan-500/40 stroke-[1.5] stroke-dasharray-[4,4] drop-shadow-[0_0_4px_rgba(6,182,212,0.2)] animate-pulse"
                    />
                  )}

                  {/* Connecting trace path */}
                  {visibleTerms > 1 && (
                    <path
                      d={Array.from({ length: visibleTerms }, (_, i) => i + 1)
                        .map((n) => `${n === 1 ? "M" : "L"} ${mapSimX(n)} ${mapSimY(activeSeq.evaluator(n))}`)
                        .join(" ")}
                      fill="none"
                      className="stroke-slate-800 stroke-[1] stroke-dasharray-[2,3]"
                    />
                  )}

                  {/* Plotted Dots */}
                  {Array.from({ length: visibleTerms }, (_, i) => i + 1).map((n) => {
                    const val = activeSeq.evaluator(n);
                    const px = mapSimX(n);
                    const py = mapSimY(val);
                    return (
                      <g key={n} className="group/dot cursor-pointer">
                        <circle
                          cx={px}
                          cy={py}
                          r={5}
                          className={`${
                            activeSeq.isConvergent
                              ? "fill-emerald-400 stroke-emerald-500/40 hover:fill-emerald-300"
                              : "fill-rose-400 stroke-rose-500/40 hover:fill-rose-300"
                          } stroke-[4] transition-all`}
                        />
                        <text
                          x={px - 8}
                          y={py - 10}
                          className="fill-slate-400 text-[8px] font-mono opacity-0 group-hover/dot:opacity-100 transition-opacity bg-slate-900"
                        >
                          {val.toFixed(2)}
                        </text>
                      </g>
                    );
                  })}
                </svg>

                {/* Legend / Information card */}
                <div className="absolute top-2 right-2 bg-slate-900/90 border border-slate-800 px-3 py-1.5 rounded-lg backdrop-blur-sm text-[10px] font-bold text-slate-400 flex items-center space-x-2">
                  <span className="text-white">Límite de Sucesión:</span>
                  <span className="text-cyan-400 font-mono">
                    <MathExpression math={activeSeq.limit} />
                  </span>
                </div>
              </div>

              {/* Simulation Interactive Controls */}
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-900/40 p-4 border border-slate-900 rounded-xl">
                  {/* Player button */}
                  <div className="flex items-center space-x-2.5">
                    <button
                      onClick={() => setIsPlaying(!isPlaying)}
                      className={`w-9 h-9 rounded-lg flex items-center justify-center transition-all cursor-pointer ${
                        isPlaying ? "bg-amber-500/10 border border-amber-500/30 text-amber-400" : "bg-cyan-500/10 border border-cyan-500/30 text-cyan-400"
                      }`}
                    >
                      {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-cyan-400/20" />}
                    </button>
                    
                    <button
                      onClick={() => { setVisibleTerms(1); setIsPlaying(false); }}
                      className="w-9 h-9 bg-slate-800 border border-slate-700 rounded-lg flex items-center justify-center text-slate-300 hover:text-white transition-all cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                    </button>

                    <div className="text-[11px] font-bold text-slate-400">
                      Términos graficados: <span className="text-white font-mono">{visibleTerms} / 20</span>
                    </div>
                  </div>

                  {/* Slider */}
                  <input
                    type="range"
                    min="1"
                    max="20"
                    value={visibleTerms}
                    onChange={(e) => {
                      setVisibleTerms(parseInt(e.target.value));
                      setIsPlaying(false);
                    }}
                    className="w-full sm:w-48 h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                  />
                </div>

                {/* LaTeX Formula & Description */}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                  <div className="sm:col-span-4 bg-slate-900/20 border border-slate-900 rounded-xl p-4 flex flex-col justify-center items-center">
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-2">Término General</span>
                    <span className="text-base text-white font-bold bg-slate-900 border border-slate-800 px-4 py-2 rounded-lg">
                      <MathExpression math={activeSeq.formula} />
                    </span>
                  </div>
                  <div className="sm:col-span-8 bg-slate-900/20 border border-slate-900 rounded-xl p-4 flex items-center">
                    <p className="text-xs text-slate-300 leading-relaxed font-medium">
                      {activeSeq.desc}
                    </p>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </section>

        {/* 3. TRES COLUMNAS PRINCIPALES (GRID SYSTEM) */}
        <section className="space-y-10">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center space-x-2 text-indigo-400 font-bold text-xs uppercase tracking-widest">
              <BarChart2 className="w-4 h-4" />
              <span>Contenidos Académicos</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
              Análisis Estructural de Series
            </h2>
            <p className="text-slate-400 text-sm md:text-base font-medium">
              Compara de un vistazo las tres grandes ramificaciones del análisis matemático de sucesiones infinitas.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* COLUMNA 1: SERIES NUMÉRICAS */}
            <div className="bg-slate-900/40 backdrop-blur-md border border-slate-900 rounded-3xl p-6 flex flex-col justify-between hover:border-slate-800/80 transition-colors">
              <div>
                <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
                  <div>
                    <h3 className="text-xl font-bold text-white tracking-tight">
                      {columnsData.column1.title}
                    </h3>
                    <p className="text-[11px] text-cyan-400/90 font-semibold tracking-wide">
                      {columnsData.column1.subtitle}
                    </p>
                  </div>
                  <span className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400 text-xs font-bold">
                    Σ
                  </span>
                </div>

                <p className="text-xs text-slate-400 leading-relaxed font-medium mb-6">
                  {columnsData.column1.description}
                </p>

                {/* Theorems list */}
                <div className="space-y-4">
                  {columnsData.column1.theorems.map((t, idx) => (
                    <div key={idx} className="bg-slate-950/60 border border-slate-900 rounded-2xl p-4 hover:bg-slate-900 hover:border-slate-800 transition-colors">
                      <div className="flex justify-between items-start gap-2 mb-2">
                        <h5 className="font-extrabold text-xs text-white leading-relaxed">{t.name}</h5>
                        <span className="bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 text-[9px] font-bold px-2 py-0.5 rounded-full shrink-0">
                          {t.badge}
                        </span>
                      </div>
                      <div className="bg-slate-950 rounded-lg p-2.5 border border-slate-900 flex items-center justify-center my-2 text-xs overflow-x-auto text-cyan-400">
                        <MathExpression math={t.math} block={true} />
                      </div>
                      <p className="text-[11px] text-slate-400 leading-relaxed font-medium">
                        <MathExpression math={t.explanation} />
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* COLUMNA 2: SERIES DE POTENCIAS */}
            <div className="bg-slate-900/40 backdrop-blur-md border border-slate-900 rounded-3xl p-6 flex flex-col justify-between hover:border-slate-800/80 transition-colors">
              <div>
                <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
                  <div>
                    <h3 className="text-xl font-bold text-white tracking-tight">
                      {columnsData.column2.title}
                    </h3>
                    <p className="text-[11px] text-cyan-400/90 font-semibold tracking-wide">
                      {columnsData.column2.subtitle}
                    </p>
                  </div>
                  <span className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400 text-xs font-bold">
                    xⁿ
                  </span>
                </div>

                <p className="text-xs text-slate-400 leading-relaxed font-medium mb-6">
                  {columnsData.column2.description}
                </p>

                {/* Math base box */}
                <div className="bg-slate-950/60 border border-slate-900 rounded-2xl p-4 mb-6">
                  <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block mb-2">Forma Algebraica General</span>
                  <div className="bg-slate-950 rounded-lg p-3 border border-slate-900 flex items-center justify-center text-xs overflow-x-auto text-indigo-400">
                    <MathExpression math={columnsData.column2.mathBlocks[0].math} block={true} />
                  </div>
                </div>

                {/* Theorems list */}
                <div className="space-y-4">
                  {columnsData.column2.theorems.map((t, idx) => (
                    <div key={idx} className="bg-slate-950/60 border border-slate-900 rounded-2xl p-4 hover:bg-slate-900 hover:border-slate-800 transition-colors">
                      <div className="flex justify-between items-start gap-2 mb-2">
                        <h5 className="font-extrabold text-xs text-white leading-relaxed">{t.name}</h5>
                        <span className="bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-[9px] font-bold px-2 py-0.5 rounded-full shrink-0">
                          {t.badge}
                        </span>
                      </div>
                      <div className="bg-slate-950 rounded-lg p-2.5 border border-slate-900 flex items-center justify-center my-2 text-xs overflow-x-auto text-cyan-400">
                        <MathExpression math={t.math} block={true} />
                      </div>
                      <p className="text-[11px] text-slate-400 leading-relaxed font-medium">
                        <MathExpression math={t.explanation} />
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* COLUMNA 3: SERIES DE FOURIER */}
            <div className="bg-slate-900/40 backdrop-blur-md border border-slate-900 rounded-3xl p-6 flex flex-col justify-between hover:border-slate-800/80 transition-colors">
              <div>
                <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
                  <div>
                    <h3 className="text-xl font-bold text-white tracking-tight">
                      {columnsData.column3.title}
                    </h3>
                    <p className="text-[11px] text-cyan-400/90 font-semibold tracking-wide">
                      {columnsData.column3.subtitle}
                    </p>
                  </div>
                  <span className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400 text-xs font-bold">
                    sin
                  </span>
                </div>

                <p className="text-xs text-slate-400 leading-relaxed font-medium mb-6">
                  {columnsData.column3.description}
                </p>

                {/* Math base box */}
                <div className="bg-slate-950/60 border border-slate-900 rounded-2xl p-4 mb-6">
                  <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block mb-2">Representación Trigonométrica</span>
                  <div className="bg-slate-950 rounded-lg p-3 border border-slate-900 flex items-center justify-center text-xs overflow-x-auto text-indigo-400">
                    <MathExpression math={columnsData.column3.mathBlocks[0].math} block={true} />
                  </div>
                </div>

                {/* Theorems list */}
                <div className="space-y-4">
                  {columnsData.column3.theorems.map((t, idx) => (
                    <div key={idx} className="bg-slate-950/60 border border-slate-900 rounded-2xl p-4 hover:bg-slate-900 hover:border-slate-800 transition-colors">
                      <div className="flex justify-between items-start gap-2 mb-2">
                        <h5 className="font-extrabold text-xs text-white leading-relaxed">{t.name}</h5>
                        <span className="bg-violet-500/10 text-violet-400 border border-violet-500/20 text-[9px] font-bold px-2 py-0.5 rounded-full shrink-0">
                          {t.badge}
                        </span>
                      </div>
                      <div className="bg-slate-950 rounded-lg p-2.5 border border-slate-900 flex items-center justify-center my-2 text-xs overflow-x-auto text-cyan-400">
                        <MathExpression math={t.math} block={true} />
                      </div>
                      <p className="text-[11px] text-slate-400 leading-relaxed font-medium">
                        <MathExpression math={t.explanation} />
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* 4. VISUALIZADOR INTERACTIVO DE TAYLOR (TAYLOR SERIES PLOTTER) */}
        <section id="taylor-visualizer" className="space-y-8 scroll-mt-24">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-cyan-400 text-xs font-bold uppercase tracking-widest block">Módulo Experimental</span>
            <h2 className="text-3xl font-extrabold tracking-tight text-white">
              Laboratorio de Aproximación Visual
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed font-medium">
              Manipula interactivamente el número de términos del Polinomio de Taylor para constatar cómo converge una función analítica a su curva real.
            </p>
          </div>
          
          <InteractivePlot />
        </section>

        {/* 5. SECCIÓN DE EXAMEN INTERACTIVO (QUIZ BOARD) */}
        <section id="quiz-practice" className="space-y-8 scroll-mt-24">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-indigo-400 text-xs font-bold uppercase tracking-widest block">Módulo Evaluativo</span>
            <h2 className="text-3xl font-extrabold tracking-tight text-white">
              Desafía tus Competencias
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed font-medium">
              Completa el quiz estructurado por la Profe Naomi para verificar tu asimilación de criterios y desarrollos de series.
            </p>
          </div>

          <Quiz />
        </section>

      </main>

      {/* 6. CORDIAL FOOTER */}
      <footer className="border-t border-slate-900 bg-slate-950 py-12 px-6 mt-16">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center space-x-3 text-slate-400 font-semibold text-sm">
            <GraduationCap className="w-5 h-5 text-indigo-400" />
            <span>Series Numéricas Profe Naomi - 2026</span>
          </div>
          <div className="flex items-center space-x-6 text-xs text-slate-500 font-medium">
            <span className="flex items-center space-x-1.5 hover:text-slate-300 transition-colors">
              <Code className="w-3.5 h-3.5" />
              <span>React 19 & Tailwind v4</span>
            </span>
            <a
              href="https://github.com/ProfeNaomi/Series-numericas.git"
              target="_blank"
              rel="noreferrer"
              className="flex items-center space-x-1.5 hover:text-slate-300 transition-colors cursor-pointer"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub Repo</span>
            </a>
          </div>
        </div>
      </footer>

    </div>
  );
}
