// Dataset completo para la aplicación "Series Numéricas Profe Naomi"

export interface MathBlock {
  description: string;
  math: string;
}

export interface Theorem {
  name: string;
  math: string;
  explanation: string;
  badge: string;
}

export interface Subsection {
  title: string;
  text: string;
  theorems: Theorem[];
}

export interface Section {
  id: string;
  title: string;
  content: string;
  mathBlocks: MathBlock[];
  subsections: Subsection[];
}

// 1. Conceptos de Convergencia y Divergencia
export const convergenceConcepts = {
  title: "Convergencia y Divergencia",
  intro: "En el infinito, una serie numérica puede comportarse de dos maneras fundamentales. Entender la diferencia entre ambas es la base del análisis matemático de series:",
  concepts: [
    {
      title: "Convergencia",
      formula: "\\lim_{N \\to \\infty} S_N = S \\quad (S \\in \\mathbb{R})",
      description: "Decimos que una serie converge cuando la suma acumulada de sus infinitos términos (la sucesión de sumas parciales $S_N$) se va acercando cada vez más a un número real finito específico $S$. Este número $S$ se conoce como la suma de la serie.",
      gradient: "from-emerald-500/20 to-teal-500/10 border-emerald-500/30",
      accent: "text-emerald-400"
    },
    {
      title: "Divergencia",
      formula: "\\lim_{N \\to \\infty} S_N = \\pm\\infty \\quad \\text{o no existe}",
      description: "Decimos que una serie diverge cuando la suma acumulada no tiende a un número finito estable. Esto ocurre si las sumas parciales crecen sin límite hacia el infinito, decrecen hacia el menos infinito, o bien oscilan indefinidamente sin estabilizarse.",
      gradient: "from-rose-500/20 to-amber-500/10 border-rose-500/30",
      accent: "text-rose-400"
    }
  ]
};

// 2. Estructura de las Tres Columnas Principales
export const columnsData = {
  column1: {
    title: "1. Series Numéricas e Infinitas",
    subtitle: "Suma infinita de términos y criterios para evaluar su convergencia.",
    description: "Una serie numérica clásica es la suma de los términos de una sucesión. Para verificar si converge o diverge disponemos de teoremas matemáticos rigurosos:",
    theorems: [
      {
        name: "Criterio de Divergencia (Término Enésimo)",
        math: "\\lim_{n \\to \\infty} a_n \\neq 0 \\implies \\sum a_n \\text{ diverge}",
        explanation: "Si el término general $a_n$ de la serie no tiende a $0$ en el infinito, entonces la serie diverge de forma garantizada. Si tiende a $0$, la serie *podría* converger (se requiere otro criterio).",
        badge: "Fundamento"
      },
      {
        name: "Criterio de la Razón (d'Alembert)",
        math: "L = \\lim_{n \\to \\infty} \\left| \\frac{a_{n+1}}{a_n} \\right|",
        explanation: "Si $L < 1$ la serie converge absolutamente. Si $L > 1$ diverge. Si $L = 1$, el criterio no es concluyente.",
        badge: "Razón"
      },
      {
        name: "Criterio de la Raíz (Cauchy)",
        math: "L = \\lim_{n \\to \\infty} \\sqrt[n]{|a_n|}",
        explanation: "Muy útil cuando los términos tienen potencias enésimas. Si $L < 1$ converge absolutamente, si $L > 1$ diverge, y si $L = 1$ no es concluyente.",
        badge: "Raíz"
      },
      {
        name: "Criterio de la Integral",
        math: "\\int_{1}^{\\infty} f(x) \\, dx",
        explanation: "Si $f(n) = a_n$ es positiva, continua y decreciente en $[1, \\infty)$, entonces la serie y la integral impropia convergen o divergen juntas.",
        badge: "Integral"
      },
      {
        name: "Criterio de Leibniz (Series Alternantes)",
        math: "\\sum (-1)^n b_n \\quad (b_n > 0)",
        explanation: "Converge si $b_n$ es monótona decreciente ($b_{n+1} \\le b_n$) y además $\\lim_{n \\to \\infty} b_n = 0$.",
        badge: "Alternante"
      },
      {
        name: "Criterio de Comparación en el Límite",
        math: "L = \\lim_{n \\to \\infty} \\frac{a_n}{c_n}",
        explanation: "Si tenemos dos series positivas $\\sum a_n$ y $\\sum c_n$ y $0 < L < \\infty$, ambas series convergen o divergen juntas.",
        badge: "Comparación"
      }
    ]
  },
  column2: {
    title: "2. Series de Potencias",
    subtitle: "Aproximaciones polinomiales con variables infinitas.",
    description: "Una serie de potencias es una serie donde cada término posee una variable de potencia. Se comportan como polinomios infinitos y expanden funciones matemáticas en torno a un centro $a$:",
    mathBlocks: [
      {
        description: "Forma general centrada en un punto $a$:",
        math: "\\sum_{n=0}^{\\infty} c_n (x - a)^n = c_0 + c_1(x-a) + c_2(x-a)^2 + \\dots"
      }
    ],
    theorems: [
      {
        name: "Radio de Convergencia $R$",
        math: "R = \\lim_{n \\to \\infty} \\left| \\frac{c_n}{c_{n+1}} \\right| \\quad \\text{o} \\quad R = \\frac{1}{\\lim_{n \\to \\infty} \\sqrt[n]{|c_n|}}",
        explanation: "Define el tamaño del intervalo donde la serie converge. Si $|x - a| < R$ converge absolutamente, y si $|x - a| > R$ diverge.",
        badge: "Radio R"
      },
      {
        name: "Teorema de Taylor",
        math: "f(x) = \\sum_{n=0}^{\\infty} \\frac{f^{(n)}(a)}{n!} (x - a)^n",
        explanation: "Permite representar cualquier función suave como una serie de potencias calculando sus derivadas sucesivas en el centro $a$.",
        badge: "Taylor"
      },
      {
        name: "Serie de Maclaurin (Centro $a=0$)",
        math: "f(x) = \\sum_{n=0}^{\\infty} \\frac{f^{(n)}(0)}{n!} x^n",
        explanation: "Caso particular de la serie de Taylor cuando el punto de expansión es el origen. Es la base de las aproximaciones de cálculo comunes.",
        badge: "Maclaurin"
      }
    ]
  },
  column3: {
    title: "3. Series de Fourier",
    subtitle: "Descomposición y análisis armónico periódico.",
    description: "A diferencia de las series de Taylor que usan potencias de $x$, las series de Fourier representan funciones periódicas mediante sumas infinitas de funciones armónicas senoidales y cosenoidales:",
    mathBlocks: [
      {
        description: "Desarrollo trigonométrico clásico para periodo $2L$:",
        math: "f(x) = \\frac{a_0}{2} + \\sum_{n=1}^{\\infty} \\left( a_n \\cos\\left(\\frac{n\\pi x}{L}\\right) + b_n \\sin\\left(\\frac{n\\pi x}{L}\\right) \\right)"
      }
    ],
    theorems: [
      {
        name: "Coeficiente Promedio (a0)",
        math: "a_0 = \\frac{1}{L} \\int_{-L}^{L} f(x) \\, dx",
        explanation: "Representa el componente DC o valor promedio de la función periódica sobre un intervalo completo.",
        badge: "Valor Medio"
      },
      {
        name: "Coeficientes del Coseno (an)",
        math: "a_n = \\frac{1}{L} \\int_{-L}^{L} f(x) \\cos\\left(\\frac{n\\pi x}{L}\\right) dx",
        explanation: "Miden la similitud de la señal con las frecuencias de coseno (representa la simetría par).",
        badge: "Frecuencia Par"
      },
      {
        name: "Coeficientes del Seno (bn)",
        math: "b_n = \\frac{1}{L} \\int_{-L}^{L} f(x) \\sin\\left(\\frac{n\\pi x}{L}\\right) dx",
        explanation: "Miden la amplitud de las componentes de seno presentes en la señal (representa la simetría impar).",
        badge: "Frecuencia Impar"
      }
    ]
  }
};

// 3. Funciones Soportadas en el Visualizador Interactivo de Taylor
export interface TaylorFunction {
  id: string;
  name: string;
  mathFormula: string;
  seriesLaTeX: string;
  convergenceInterval: string;
  explanation: string;
  // Métodos evaluadores
  evalActual: (x: number) => number;
  evalTaylor: (x: number, n: number) => number;
}

export const taylorFunctions: TaylorFunction[] = [
  {
    id: "seno",
    name: "Seno: sin(x)",
    mathFormula: "f(x) = \\sin(x)",
    seriesLaTeX: "\\sum_{n=0}^{N} \\frac{(-1)^n x^{2n+1}}{(2n+1)!}",
    convergenceInterval: "(-\\infty, \\infty) \\implies R = \\infty",
    explanation: "La serie contiene únicamente potencias impares y signos alternados debido a que el seno es una función impar. Converge en toda la recta real.",
    evalActual: (x) => Math.sin(x),
    evalTaylor: (x, N) => {
      let sum = 0;
      for (let n = 0; n < N; n++) {
        const power = 2 * n + 1;
        let fact = 1;
        for (let i = 1; i <= power; i++) fact *= i;
        const sign = n % 2 === 0 ? 1 : -1;
        sum += (sign * Math.pow(x, power)) / fact;
      }
      return sum;
    }
  },
  {
    id: "coseno",
    name: "Coseno: cos(x)",
    mathFormula: "f(x) = \\cos(x)",
    seriesLaTeX: "\\sum_{n=0}^{N} \\frac{(-1)^n x^{2n}}{(2n)!}",
    convergenceInterval: "(-\\infty, \\infty) \\implies R = \\infty",
    explanation: "Compuesta únicamente por potencias pares de $x$, ya que el coseno es una función par. Al igual que el seno, converge perfectamente en todo valor de $x$.",
    evalActual: (x) => Math.cos(x),
    evalTaylor: (x, N) => {
      let sum = 0;
      for (let n = 0; n < N; n++) {
        const power = 2 * n;
        let fact = 1;
        for (let i = 1; i <= power; i++) fact *= i;
        const sign = n % 2 === 0 ? 1 : -1;
        sum += (sign * Math.pow(x, power)) / fact;
      }
      return sum;
    }
  },
  {
    id: "exponencial",
    name: "Exponencial: e^x",
    mathFormula: "f(x) = e^x",
    seriesLaTeX: "\\sum_{n=0}^{N} \\frac{x^n}{n!}",
    convergenceInterval: "(-\\infty, \\infty) \\implies R = \\infty",
    explanation: "Es una de las expansiones más puras y veloces de convergencia. Representa el crecimiento exponencial acumulando sumas sucesivas de potencias divididas por su factorial.",
    evalActual: (x) => Math.exp(x),
    evalTaylor: (x, N) => {
      let sum = 0;
      for (let n = 0; n < N; n++) {
        let fact = 1;
        for (let i = 1; i <= n; i++) fact *= i;
        sum += Math.pow(x, n) / fact;
      }
      return sum;
    }
  },
  {
    id: "logaritmo",
    name: "Logaritmo: ln(1 + x)",
    mathFormula: "f(x) = \\ln(1 + x)",
    seriesLaTeX: "\\sum_{n=1}^{N} \\frac{(-1)^{n-1} x^n}{n}",
    convergenceInterval: "(-1, 1] \\implies R = 1",
    explanation: "Esta serie tiene un rango de convergencia restringido. Diverge violentamente fuera del intervalo $(-1, 1]$ porque el logaritmo natural se va al infinito conforme se acerca a $x = -1$.",
    evalActual: (x) => Math.log(1 + x),
    evalTaylor: (x, N) => {
      // Para evitar evaluar logaritmos fuera de dominio en el graficador
      let sum = 0;
      for (let n = 1; n <= N; n++) {
        const sign = n % 2 === 1 ? 1 : -1;
        sum += (sign * Math.pow(x, n)) / n;
      }
      return sum;
    }
  },
  {
    id: "sinh",
    name: "Seno Hiperbólico: sinh(x)",
    mathFormula: "f(x) = \\sinh(x)",
    seriesLaTeX: "\\sum_{n=0}^{N} \\frac{x^{2n+1}}{(2n+1)!}",
    convergenceInterval: "(-\\infty, \\infty) \\implies R = \\infty",
    explanation: "Similar a la serie del seno ordinario, pero con todos los signos positivos. Converge en todo el plano de números reales y representa la suma simétrica impar de la exponencial.",
    evalActual: (x) => Math.sinh(x),
    evalTaylor: (x, N) => {
      let sum = 0;
      for (let n = 0; n < N; n++) {
        const power = 2 * n + 1;
        let fact = 1;
        for (let i = 1; i <= power; i++) fact *= i;
        sum += Math.pow(x, power) / fact;
      }
      return sum;
    }
  },
  {
    id: "cosh",
    name: "Coseno Hiperbólico: cosh(x)",
    mathFormula: "f(x) = \\cosh(x)",
    seriesLaTeX: "\\sum_{n=0}^{N} \\frac{x^{2n}}{(2n)!}",
    convergenceInterval: "(-\\infty, \\infty) \\implies R = \\infty",
    explanation: "El análogo hiperbólico del coseno, formado por potencias pares exclusivamente con signos positivos. Describe la forma de una catenaria física.",
    evalActual: (x) => Math.cosh(x),
    evalTaylor: (x, N) => {
      let sum = 0;
      for (let n = 0; n < N; n++) {
        const power = 2 * n;
        let fact = 1;
        for (let i = 1; i <= power; i++) fact *= i;
        sum += Math.pow(x, power) / fact;
      }
      return sum;
    }
  },
  {
    id: "arctan",
    name: "Arcotangente: arctan(x)",
    mathFormula: "f(x) = \\arctan(x)",
    seriesLaTeX: "\\sum_{n=0}^{N} \\frac{(-1)^n x^{2n+1}}{2n+1}",
    convergenceInterval: "[-1, 1] \\implies R = 1",
    explanation: "Conocida como la serie de Gregory-Leibniz. Tiene potencias impares y signos alternados, con un radio de convergencia acotado a $1$.",
    evalActual: (x) => Math.atan(x),
    evalTaylor: (x, N) => {
      let sum = 0;
      for (let n = 0; n < N; n++) {
        const power = 2 * n + 1;
        const sign = n % 2 === 0 ? 1 : -1;
        sum += (sign * Math.pow(x, power)) / power;
      }
      return sum;
    }
  },
  {
    id: "geometrica",
    name: "Serie Geométrica: 1 / (1 - x)",
    mathFormula: "f(x) = \\frac{1}{1-x}",
    seriesLaTeX: "\\sum_{n=0}^{N} x^n",
    convergenceInterval: "(-1, 1) \\implies R = 1",
    explanation: "La serie de potencias más simple e instructiva de todas: una progresión geométrica pura. Converge perfectamente solo en el intervalo abierto $(-1, 1)$.",
    evalActual: (x) => 1 / (1 - x),
    evalTaylor: (x, N) => {
      let sum = 0;
      for (let n = 0; n < N; n++) {
        sum += Math.pow(x, n);
      }
      return sum;
    }
  }
];

// 4. Preguntas para el Quiz de Práctica
export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: "¿Cuál es el radio de convergencia ($R$) de la serie de la función exponencial $e^x = \\sum_{n=0}^{\\infty} \\frac{x^n}{n!} $?",
    options: [
      "R = 1",
      "R = 0",
      "R = \\infty (infinito)",
      "R = 2"
    ],
    correctIndex: 2,
    explanation: "Al aplicar el Criterio de la Razón a la serie $e^x$, obtenemos $L = \\lim_{n \\to \\infty} |x| / (n+1) = 0$ para cualquier número real $x$. Como el límite es siempre menor a 1, la serie converge absolutamente en toda la recta real. Por ende, el radio de convergencia es infinito ($R = \\infty$)."
  },
  {
    id: 2,
    question: "Si una serie numérica infinita $\\sum_{n=1}^{\\infty} a_n$ es convergente, ¿qué condición se debe cumplir obligatoriamente en el límite de su término general?",
    options: [
      "\\lim_{n \\to \\infty} a_n = 1",
      "\\lim_{n \\to \\infty} a_n = 0",
      "\\lim_{n \\to \\infty} a_n = \\infty",
      "El límite puede tomar cualquier valor real."
    ],
    correctIndex: 1,
    explanation: "Por el Criterio de Divergencia del Término Enésimo, una condición absolutamente necesaria (pero no suficiente) para que una serie converge es que su término individual tienda a cero conforme $n$ se aproxima al infinito, es decir, $\\lim_{n \\to \\infty} a_n = 0$. Si este límite es distinto de cero o no existe, la serie diverge."
  },
  {
    id: 3,
    question: "¿Para qué rango de valores de su razón común $r$ converge la serie geométrica infinita $\\sum_{n=0}^{\\infty} r^n$?",
    options: [
      "|r| < 1",
      "|r| <= 1",
      "r > 1",
      "Converge para todo valor de r."
    ],
    correctIndex: 0,
    explanation: "Una serie geométrica de razón $r$ converge a la suma exacta de $\\frac{1}{1-r}$ si y solo si el valor absoluto de la razón es estrictamente menor que 1 ($|r| < 1$). Si $|r| \\ge 1$, los términos no decrecen a cero, y la serie diverge al infinito o entra en oscilación indefinida."
  },
  {
    id: 4,
    question: "¿Qué condiciones debe cumplir una serie alternante de la forma $\\sum_{n=1}^{\\infty} (-1)^n b_n$ (con $b_n > 0$) para converger según el Criterio de Leibniz?",
    options: [
      "Que los términos b_n sean crecientes y su límite sea cero.",
      "Que b_n sea constante para todo n.",
      "Que los términos b_n sean decrecientes (b_{n+1} <= b_n) y que \\lim_{n \\to \\infty} b_n = 0.",
      "Solo requiere que b_n > 0."
    ],
    correctIndex: 2,
    explanation: "El Criterio de Leibniz garantiza la convergencia de una serie alternante si se cumplen dos condiciones simples: primero, que la sucesión de términos positivos $b_n$ sea monótonamente decreciente ($b_{n+1} \\le b_n$) para todo $n$ a partir de cierto punto, y segundo, que el límite del término enésimo sea cero ($\\lim_{n \\to \\infty} b_n = 0$)."
  },
  {
    id: 5,
    question: "¿A qué función matemática corresponde la famosa expansión de Maclaurin: $ 1 - \\frac{x^2}{2!} + \\frac{x^4}{4!} - \\frac{x^6}{6!} + \\dots $?",
    options: [
      "Seno: \\sin(x)",
      "Coseno: \\cos(x)",
      "Seno Hiperbólico: \\sinh(x)",
      "Logaritmo: \\ln(1 + x)"
    ],
    correctIndex: 1,
    explanation: "La función cosenoidal es una función par, lo cual determina que su desarrollo en series de potencias centrado en cero contenga únicamente potencias pares de $x$, acompañadas de signos que alternan periódicamente. La expresión es $\\cos(x) = \\sum_{n=0}^{\\infty} \\frac{(-1)^n x^{2n}}{(2n)!}$."
  }
];
