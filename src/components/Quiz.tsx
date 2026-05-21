import { useState } from "react";
import { quizQuestions, QuizQuestion } from "../data";
import { MathExpression } from "./Math";
import { CheckCircle2, XCircle, Award, RotateCcw, ArrowRight, HelpCircle, BookOpen } from "lucide-react";

export function Quiz() {
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [isValidated, setIsValidated] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [showResults, setShowResults] = useState<boolean>(false);
  const [history, setHistory] = useState<{ questionId: number; isCorrect: boolean; selected: number }[]>([]);

  const currentQuestion: QuizQuestion = quizQuestions[currentIdx];

  const handleSelectOption = (idx: number) => {
    if (isValidated) return;
    setSelectedOpt(idx);
  };

  const handleValidate = () => {
    if (selectedOpt === null || isValidated) return;

    const isCorrect = selectedOpt === currentQuestion.correctIndex;
    if (isCorrect) {
      setScore((prev) => prev + 1);
    }

    setHistory((prev) => [
      ...prev,
      {
        questionId: currentQuestion.id,
        isCorrect,
        selected: selectedOpt,
      },
    ]);

    setIsValidated(true);
  };

  const handleNext = () => {
    setSelectedOpt(null);
    setIsValidated(false);

    if (currentIdx + 1 < quizQuestions.length) {
      setCurrentIdx((prev) => prev + 1);
    } else {
      setShowResults(true);
    }
  };

  const handleReset = () => {
    setCurrentIdx(0);
    setSelectedOpt(null);
    setIsValidated(false);
    setScore(0);
    setShowResults(false);
    setHistory([]);
  };

  // Nivel y medallas
  const getBadgeDetails = () => {
    const ratio = score / quizQuestions.length;
    if (ratio === 1) {
      return {
        title: "Leyenda de las Series",
        desc: "¡Puntaje perfecto! Has demostrado un dominio absoluto de la convergencia, Taylor y Fourier.",
        color: "from-amber-400 via-orange-500 to-yellow-600 text-amber-200",
        shadow: "shadow-amber-500/25",
        icon: "👑"
      };
    } else if (ratio >= 0.7) {
      return {
        title: "Maestro Calculador",
        desc: "¡Excelente desempeño! Tienes conceptos matemáticos sumamente claros.",
        color: "from-cyan-400 to-indigo-600 text-cyan-200",
        shadow: "shadow-indigo-500/25",
        icon: "🌟"
      };
    } else if (ratio >= 0.4) {
      return {
        title: "Estudiante Avanzado",
        desc: "¡Buen esfuerzo! Vas por excelente camino, solo necesitas repasar algunos detalles.",
        color: "from-emerald-400 to-teal-600 text-emerald-200",
        shadow: "shadow-emerald-500/25",
        icon: "📖"
      };
    } else {
      return {
        title: "Aprendiz de Series",
        desc: "No te preocupes, el cálculo infinitesimal es un viaje. ¡Vuelve a intentarlo para mejorar!",
        color: "from-slate-500 to-slate-700 text-slate-200",
        shadow: "shadow-slate-500/25",
        icon: "✏️"
      };
    }
  };

  if (showResults) {
    const badge = getBadgeDetails();
    return (
      <div className="bg-slate-900/80 backdrop-blur-xl border border-slate-800 rounded-3xl p-8 md:p-12 text-center max-w-2xl mx-auto shadow-2xl relative overflow-hidden">
        {/* Glow effect */}
        <div className="absolute -top-24 -left-24 w-48 h-48 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-slate-800/80 border border-slate-700 text-5xl mb-6 shadow-inner animate-bounce">
          {badge.icon}
        </div>

        <h3 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-slate-400 mb-2 tracking-tight">
          ¡Quiz Completado!
        </h3>
        <p className="text-slate-400 text-lg mb-8">
          Resultados de tu práctica con la Profe Naomi
        </p>

        {/* Badge Card */}
        <div className={`p-6 rounded-2xl bg-gradient-to-br ${badge.color} border border-white/10 shadow-lg ${badge.shadow} max-w-md mx-auto mb-8 text-left transition-all duration-500 hover:scale-[1.02]`}>
          <div className="flex items-center space-x-3 mb-2">
            <Award className="w-6 h-6 animate-pulse" />
            <h4 className="font-extrabold text-xl tracking-wide uppercase">{badge.title}</h4>
          </div>
          <p className="text-sm opacity-90 leading-relaxed font-medium">{badge.desc}</p>
        </div>

        {/* Score Display */}
        <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto mb-10">
          <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-4">
            <span className="block text-slate-400 text-xs uppercase tracking-wider font-semibold">Puntaje</span>
            <span className="text-3xl font-bold text-cyan-400">{score} / {quizQuestions.length}</span>
          </div>
          <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-4">
            <span className="block text-slate-400 text-xs uppercase tracking-wider font-semibold">Efectividad</span>
            <span className="text-3xl font-bold text-emerald-400">
              {Math.round((score / quizQuestions.length) * 100)}%
            </span>
          </div>
        </div>

        <button
          onClick={handleReset}
          className="inline-flex items-center space-x-2 bg-gradient-to-r from-indigo-500 to-cyan-500 text-white font-semibold px-8 py-4 rounded-xl hover:from-indigo-600 hover:to-cyan-600 active:scale-95 transition-all shadow-lg shadow-indigo-500/20"
        >
          <RotateCcw className="w-5 h-5" />
          <span>Intentar de Nuevo</span>
        </button>
      </div>
    );
  }

  return (
    <div className="bg-slate-900/40 backdrop-blur-xl border border-slate-800 rounded-3xl p-6 md:p-10 shadow-2xl relative overflow-hidden max-w-4xl mx-auto">
      {/* Background radial accent */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Quiz Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-slate-800 pb-6 mb-8 gap-4">
        <div>
          <div className="flex items-center space-x-2 text-cyan-400 font-bold text-xs uppercase tracking-widest mb-1">
            <BookOpen className="w-4 h-4" />
            <span>Práctica Interactiva</span>
          </div>
          <h3 className="text-2xl font-extrabold tracking-tight text-white">
            Evalúa tus conocimientos de cálculo
          </h3>
        </div>
        <div className="shrink-0 flex items-center space-x-2 bg-slate-800/80 border border-slate-700 px-4 py-2 rounded-xl text-sm font-semibold text-slate-300">
          <HelpCircle className="w-4 h-4 text-cyan-400" />
          <span>Pregunta {currentIdx + 1} de {quizQuestions.length}</span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-slate-800 rounded-full h-2 mb-8 overflow-hidden">
        <div
          className="bg-gradient-to-r from-cyan-400 to-indigo-500 h-full rounded-full transition-all duration-300"
          style={{ width: `${((currentIdx) / quizQuestions.length) * 100}%` }}
        />
      </div>

      {/* Question panel */}
      <div className="mb-8">
        <h4 className="text-xl font-bold text-slate-100 leading-relaxed mb-6">
          <MathExpression math={currentQuestion.question} />
        </h4>

        {/* Options list */}
        <div className="grid gap-4">
          {currentQuestion.options.map((opt, oIdx) => {
            const isSelected = selectedOpt === oIdx;
            const isCorrect = currentQuestion.correctIndex === oIdx;

            let cardStyle = "border-slate-800 bg-slate-900/30 text-slate-300 hover:bg-slate-800/40 hover:border-slate-700 hover:text-white";
            if (isSelected) {
              cardStyle = "border-indigo-500 bg-indigo-500/10 text-white ring-1 ring-indigo-500/30";
            }
            if (isValidated) {
              if (isCorrect) {
                cardStyle = "border-emerald-500 bg-emerald-500/10 text-emerald-100 ring-1 ring-emerald-500/30";
              } else if (isSelected) {
                cardStyle = "border-rose-500 bg-rose-500/10 text-rose-100 ring-1 ring-rose-500/30";
              } else {
                cardStyle = "border-slate-800 bg-slate-950/20 text-slate-500 opacity-60";
              }
            }

            return (
              <button
                key={oIdx}
                disabled={isValidated}
                onClick={() => handleSelectOption(oIdx)}
                className={`w-full text-left p-5 rounded-2xl border transition-all duration-200 flex items-center justify-between font-medium cursor-pointer ${cardStyle}`}
              >
                <div className="flex items-center space-x-4 pr-4">
                  <span className={`w-8 h-8 shrink-0 rounded-lg flex items-center justify-center font-extrabold text-sm border ${
                    isSelected
                      ? "bg-indigo-500 border-indigo-400 text-white"
                      : isValidated && isCorrect
                      ? "bg-emerald-500 border-emerald-400 text-white"
                      : "bg-slate-800 border-slate-700 text-slate-400"
                  }`}>
                    {String.fromCharCode(65 + oIdx)}
                  </span>
                  <span className="text-base leading-relaxed">
                    <MathExpression math={opt} />
                  </span>
                </div>
                <div className="shrink-0">
                  {isValidated && isCorrect && <CheckCircle2 className="w-6 h-6 text-emerald-400" />}
                  {isValidated && isSelected && !isCorrect && <XCircle className="w-6 h-6 text-rose-400" />}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Actions and explanation */}
      <div className="space-y-6">
        {!isValidated ? (
          <div className="flex justify-end border-t border-slate-800/50 pt-6">
            <button
              onClick={handleValidate}
              disabled={selectedOpt === null}
              className={`px-8 py-4 rounded-xl font-bold transition-all shadow-md flex items-center space-x-2 ${
                selectedOpt !== null
                  ? "bg-gradient-to-r from-cyan-400 to-indigo-500 hover:from-cyan-500 hover:to-indigo-600 text-white cursor-pointer active:scale-95"
                  : "bg-slate-800 text-slate-500 border border-slate-700/50 cursor-not-allowed"
              }`}
            >
              <span>Validar Respuesta</span>
            </button>
          </div>
        ) : (
          <div className="border-t border-slate-800 pt-6 animate-fadeIn space-y-6">
            {/* Feedback alert */}
            <div className={`p-5 rounded-2xl border flex items-start space-x-4 ${
              selectedOpt === currentQuestion.correctIndex
                ? "bg-emerald-950/20 border-emerald-500/20 text-emerald-200"
                : "bg-rose-950/20 border-rose-500/20 text-rose-200"
            }`}>
              <div className="mt-1">
                {selectedOpt === currentQuestion.correctIndex ? (
                  <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0" />
                ) : (
                  <XCircle className="w-6 h-6 text-rose-400 shrink-0" />
                )}
              </div>
              <div>
                <h5 className="font-extrabold text-lg mb-1">
                  {selectedOpt === currentQuestion.correctIndex ? "¡Excelente! Respuesta Correcta" : "Respuesta Incorrecta"}
                </h5>
                <p className="text-sm opacity-90 leading-relaxed font-medium">
                  {selectedOpt === currentQuestion.correctIndex
                    ? "Has seleccionado la opción correcta. ¡Sigue así!"
                    : "No te desanimes. Revisa el análisis matemático de la Profe Naomi a continuación."}
                </p>
              </div>
            </div>

            {/* Explanation box */}
            <div className="bg-slate-950/40 border border-slate-800/80 rounded-2xl p-6">
              <h6 className="font-extrabold text-sm text-cyan-400 uppercase tracking-widest mb-3 flex items-center space-x-2">
                <span>📚 Explicación de la Profe Naomi</span>
              </h6>
              <div className="text-slate-300 leading-relaxed text-sm font-medium">
                <MathExpression math={currentQuestion.explanation} />
              </div>
            </div>

            {/* Navigation button */}
            <div className="flex justify-end pt-2">
              <button
                onClick={handleNext}
                className="px-8 py-4 rounded-xl font-bold bg-white text-slate-950 hover:bg-slate-200 active:scale-95 transition-all shadow-md flex items-center space-x-2 cursor-pointer"
              >
                <span>
                  {currentIdx + 1 === quizQuestions.length ? "Ver Resultados" : "Siguiente Pregunta"}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
