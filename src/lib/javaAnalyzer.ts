import { practiceExercises } from "@/data/course";

export type JavaIssue = {
  type: "syntax" | "logic" | "style";
  title: string;
  explanation: string;
  fix: string;
  line?: number;
};

export type JavaAnalysis = {
  status: "success" | "warning" | "error";
  summary: string;
  issues: JavaIssue[];
  suggestions: string[];
  simulatedOutput: string;
};

const declarationPattern =
  /\b(?:int|double|float|long|boolean|String|char|Scanner)\s+([a-zA-Z_$][\w$]*)/g;

export function analyzeJavaCode(code: string, exerciseId?: string): JavaAnalysis {
  const issues: JavaIssue[] = [];
  const suggestions: string[] = [];
  const lines = code.split(/\r?\n/);
  const exercise = practiceExercises.find((item) => item.id === exerciseId);

  if (!code.trim()) {
    return {
      status: "error",
      summary: "El editor esta vacio. Primero escribe una estructura minima.",
      issues: [
        {
          type: "syntax",
          title: "No hay codigo para analizar",
          explanation:
            "Java necesita al menos una clase y un metodo main para iniciar el programa.",
          fix: "Empieza con public class Main y public static void main(String[] args).",
        },
      ],
      suggestions: ["Copia el codigo inicial del ejercicio y completa una parte a la vez."],
      simulatedOutput: "",
    };
  }

  if (!/class\s+Main\b/.test(code)) {
    issues.push({
      type: "syntax",
      title: "Falta la clase Main",
      explanation:
        "El entorno de practica espera una clase llamada Main para poder compilar o simular la ejecucion.",
      fix: "Envuelve tu solucion en public class Main { ... }.",
    });
  }

  if (!/public\s+static\s+void\s+main\s*\(\s*String\[\]\s+\w+\s*\)/.test(code)) {
    issues.push({
      type: "syntax",
      title: "Falta el metodo main",
      explanation:
        "main es el punto donde Java empieza a ejecutar el programa.",
      fix: "Agrega public static void main(String[] args) dentro de la clase Main.",
    });
  }

  const braceBalance = countChar(code, "{") - countChar(code, "}");
  if (braceBalance !== 0) {
    issues.push({
      type: "syntax",
      title: braceBalance > 0 ? "Falta cerrar una llave" : "Hay una llave de cierre extra",
      explanation:
        "Las llaves definen bloques. Si una queda abierta o sobra una de cierre, Java no sabe donde termina cada parte.",
      fix:
        braceBalance > 0
          ? "Revisa cada if, for, while, metodo y clase: cada { necesita su }."
          : "Busca una } que no corresponda a ningun bloque abierto.",
    });
  }

  lines.forEach((line, index) => {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("//")) return;
    if (shouldEndWithSemicolon(trimmed)) {
      issues.push({
        type: "syntax",
        title: "Posible punto y coma faltante",
        explanation:
          "Las instrucciones simples en Java terminan con punto y coma. Sin el ; el compilador une mal la siguiente linea.",
        fix: "Agrega ; al final de esta instruccion.",
        line: index + 1,
      });
    }

    if (/\bif\s*\([^)]*[^=!<>]=[^=][^)]*\)/.test(trimmed)) {
      issues.push({
        type: "logic",
        title: "Asignacion dentro de una condicion",
        explanation:
          "Dentro de un if normalmente comparas con ==, >=, <= o equals. Un solo = intenta asignar.",
        fix: "Si querias comparar igualdad numerica, usa ==. Para String usa .equals(...).",
        line: index + 1,
      });
    }

    if (/\b(?:int|double|float|long)\s+\w+\s*=\s*"[^"]*"/.test(trimmed)) {
      issues.push({
        type: "syntax",
        title: "Tipo incompatible",
        explanation:
          "Estas guardando texto entre comillas en una variable numerica.",
        fix: "Usa un numero sin comillas o cambia el tipo a String si realmente es texto.",
        line: index + 1,
      });
    }

    if (/\bString\s+\w+\s*=\s*\d+/.test(trimmed)) {
      issues.push({
        type: "syntax",
        title: "String sin comillas",
        explanation:
          "String guarda texto. Aunque el texto sea un numero, debe ir entre comillas.",
        fix: 'Escribe String valor = "123"; o cambia el tipo a int si vas a calcular.',
        line: index + 1,
      });
    }
  });

  if (/\bScanner\b/.test(code) && !/import\s+java\.util\.Scanner\s*;/.test(code)) {
    issues.push({
      type: "syntax",
      title: "Falta importar Scanner",
      explanation:
        "Scanner esta en java.util. Si no lo importas, Java no reconoce la clase.",
      fix: "Agrega import java.util.Scanner; al inicio del archivo.",
    });
  }

  if (/new\s+Scanner\s*\(\s*\)/.test(code)) {
    issues.push({
      type: "syntax",
      title: "Scanner sin System.in",
      explanation:
        "Para leer teclado, Scanner debe conectarse a System.in.",
      fix: "Cambia new Scanner() por new Scanner(System.in).",
    });
  }

  const declaredVariables = collectDeclaredVariables(code);
  const printlnVariables = collectPrintedVariables(code);
  printlnVariables.forEach((variable) => {
    if (!declaredVariables.has(variable) && !["true", "false"].includes(variable)) {
      issues.push({
        type: "syntax",
        title: `Variable '${variable}' no declarada`,
        explanation:
          "Java necesita saber de que tipo es una variable antes de usarla.",
        fix: `Declara ${variable} antes de imprimirla o revisa si escribiste mal el nombre.`,
      });
    }
  });

  if (exercise) {
    addExerciseSpecificFeedback(code, exercise.moduleId, issues, suggestions);
  }

  addStyleFeedback(code, issues, suggestions);

  const errorCount = issues.filter((issue) => issue.type === "syntax").length;
  const logicCount = issues.filter((issue) => issue.type === "logic").length;
  const status = errorCount > 0 ? "error" : logicCount > 0 || issues.length > 0 ? "warning" : "success";

  return {
    status,
    summary:
      status === "success"
        ? "Tu codigo no muestra errores tipicos en el analizador educativo. Ahora prueba casos limite."
        : status === "warning"
          ? "El codigo parece compilable, pero hay puntos de logica o estilo que conviene revisar."
          : "Hay errores que probablemente impedirian compilar. Corrige el primero y vuelve a intentar.",
    issues,
    suggestions: suggestions.length
      ? suggestions
      : [
          "Haz una prueba de escritorio con un dato pequeno.",
          "Verifica que cada entrada tenga una variable clara.",
          "Confirma que la salida se imprime despues de calcular todo.",
        ],
    simulatedOutput: simulateOutput(code, exercise?.expectedOutput),
  };
}

function shouldEndWithSemicolon(line: string) {
  if (
    line.endsWith(";") ||
    line.endsWith("{") ||
    line.endsWith("}") ||
    line.endsWith(":") ||
    line.startsWith("case ") ||
    line.startsWith("default") ||
    /^else\b/.test(line) ||
    /^try\b/.test(line) ||
    /^catch\b/.test(line) ||
    /^finally\b/.test(line) ||
    /^\/\//.test(line)
  ) {
    return false;
  }

  return /^(?:int|double|float|long|boolean|String|char|Scanner)\b|^System\.out\.|^return\b|^\w+\s*(?:=|\+=|-=|\+\+|--)|^\w+\.\w+\(/.test(
    line,
  );
}

function countChar(value: string, char: string) {
  return value.split(char).length - 1;
}

function collectDeclaredVariables(code: string) {
  const variables = new Set<string>();
  for (const match of code.matchAll(declarationPattern)) {
    variables.add(match[1]);
  }
  return variables;
}

function collectPrintedVariables(code: string) {
  const variables = new Set<string>();
  const printPattern = /System\.out\.println\s*\(\s*([a-zA-Z_$][\w$]*)\s*\)/g;
  for (const match of code.matchAll(printPattern)) {
    variables.add(match[1]);
  }
  return variables;
}

function addExerciseSpecificFeedback(
  code: string,
  moduleId: string,
  issues: JavaIssue[],
  suggestions: string[],
) {
  if (moduleId === "condicionales" && !/\bif\s*\(/.test(code)) {
    issues.push({
      type: "logic",
      title: "El ejercicio parece necesitar una condicion",
      explanation:
        "El enunciado tiene dos o mas caminos posibles. Sin if, tu programa no decide.",
      fix: "Formula la pregunta principal del problema y conviertela en if (...).",
    });
  }

  if (moduleId === "bucles" && !/\b(for|while|do)\b/.test(code)) {
    issues.push({
      type: "logic",
      title: "El ejercicio parece necesitar repeticion",
      explanation:
        "Si el enunciado pide procesar varios datos, necesitas repetir una lectura o calculo.",
      fix: "Usa for si sabes cuantas vueltas hay; usa while si depende de una condicion.",
    });
  }

  if (moduleId === "arrays" && !/\[\]/.test(code)) {
    issues.push({
      type: "logic",
      title: "El ejercicio parece necesitar un arreglo",
      explanation:
        "Cuando guardas varios valores del mismo tipo para recorrerlos despues, un array es la estructura base.",
      fix: "Declara un arreglo, por ejemplo int[] numeros = new int[n];.",
    });
  }

  if (moduleId === "metodos" && !/static\s+(?:int|double|String|boolean|void)\s+\w+\s*\(/.test(code)) {
    suggestions.push("El enunciado pide modularizar: crea un metodo static fuera de main.");
  }

  if (moduleId === "strings" && !/\bString\b/.test(code)) {
    issues.push({
      type: "logic",
      title: "El ejercicio parece necesitar String",
      explanation:
        "El enunciado trabaja con texto. Conviene leer una linea o palabra y aplicar metodos como length, charAt, equals o split.",
      fix: "Declara un String y decide si necesitas normalizarlo con trim() o toLowerCase().",
    });
  }

  if (moduleId === "poo" && !/\bclass\s+\w+/.test(code.replace(/public\s+class\s+Main/, ""))) {
    issues.push({
      type: "logic",
      title: "El ejercicio parece pedir una clase propia",
      explanation:
        "En POO debes modelar una entidad del problema, no dejar toda la logica en main.",
      fix: "Crea una clase con atributos privados, constructor y metodos que representen comportamiento.",
    });
  }

  if (moduleId === "colecciones" && !/\b(ArrayList|HashMap|HashSet|Stack|Queue)\b/.test(code)) {
    issues.push({
      type: "logic",
      title: "El ejercicio parece necesitar una coleccion",
      explanation:
        "Cuando la cantidad cambia, buscas por clave o necesitas pila/cola, las colecciones son mas apropiadas que variables sueltas.",
      fix: "Elige ArrayList, HashMap, HashSet, Stack o Queue segun la pregunta del enunciado.",
    });
  }

  if (moduleId === "algoritmos" && !/\b(for|while|if|return)\b/.test(code)) {
    suggestions.push("Antes de codificar el algoritmo, escribe el patron: busqueda, ordenamiento, recursividad, frecuencia o dos punteros.");
  }

  if (moduleId === "java-avanzado" && !/\b(try|catch|throws|Stream|Files|Path|Optional|<\w+>)\b/.test(code)) {
    suggestions.push("Este reto avanzado probablemente usa excepciones, archivos, genericos, streams o una API de Java estandar.");
  }
}

function addStyleFeedback(code: string, issues: JavaIssue[], suggestions: string[]) {
  if (/\b(?:int|double|String)\s+[a-z]\b/.test(code)) {
    issues.push({
      type: "style",
      title: "Nombre de variable poco expresivo",
      explanation:
        "Variables como a, b o x funcionan, pero hacen mas dificil seguir la logica del ejercicio.",
      fix: "Usa nombres como edad, suma, nota, promedio o cantidad.",
    });
  }

  if (/while\s*\(\s*true\s*\)/.test(code) && !/\bbreak\s*;/.test(code)) {
    issues.push({
      type: "logic",
      title: "Posible bucle infinito",
      explanation:
        "while(true) necesita una salida clara. Sin break o cambio de condicion, el programa no termina.",
      fix: "Agrega una condicion de salida o usa while con una condicion real.",
    });
  }

  if (!/System\.out\.print/.test(code)) {
    suggestions.push("Agrega una salida visible con System.out.println para comprobar tu resultado.");
  }
}

function simulateOutput(code: string, fallback?: string) {
  const literalOutputs = [...code.matchAll(/System\.out\.println\s*\(\s*"([^"]*)"\s*\)/g)].map(
    (match) => match[1],
  );

  if (literalOutputs.length) {
    return literalOutputs.join("\n");
  }

  if (/System\.out\.println/.test(code)) {
    return fallback ?? "Salida simulada: el programa imprimiria el valor calculado.";
  }

  return fallback ?? "No se detecto una salida imprimible todavia.";
}
