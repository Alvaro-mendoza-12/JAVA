import { practiceExercises } from "@/data/course";
import { analyzeJavaCode } from "@/lib/javaAnalyzer";

type TutorRequest = {
  message?: string;
  code?: string;
  exerciseId?: string;
  revealSolution?: boolean;
};

export async function POST(request: Request) {
  const body = (await request.json()) as TutorRequest;
  const exercise = practiceExercises.find((item) => item.id === body.exerciseId);
  const message = (body.message ?? "").toLowerCase();
  const analysis = analyzeJavaCode(body.code ?? "", body.exerciseId);
  const wantsSolution =
    body.revealSolution || /solucion|respuesta|codigo completo|dame el codigo/.test(message);

  if (!exercise) {
    return Response.json({
      answer:
        "Vamos paso a paso. Primero dime el enunciado o selecciona un ejercicio. Yo te ayudo a separar entrada, proceso, decision y salida antes de escribir codigo.",
      hints: [
        "Identifica que datos entran.",
        "Escribe la salida exacta esperada.",
        "Elige si necesitas condicion, bucle, metodo o arreglo.",
      ],
      nextQuestion: "Que parte del enunciado te bloquea ahora mismo?",
    });
  }

  if (wantsSolution) {
    return Response.json({
      answer:
        "Te puedo mostrar la solucion, pero primero mira el mapa mental: si entiendes estas piezas, el codigo deja de sentirse como magia.",
      hints: exercise.thinking,
      nextQuestion:
        "Antes de copiar la solucion, puedes decirme cual seria la entrada y cual seria la salida?",
      guardedSolution: exercise.solution,
    });
  }

  const firstIssue = analysis.issues[0];
  const answer = firstIssue
    ? `Detecte un punto importante: ${firstIssue.title}. ${firstIssue.explanation} No lo corrijas al azar: ${firstIssue.fix}`
    : `Tu idea va bien para "${exercise.title}". Ahora valida la logica con una prueba de escritorio antes de seguir escribiendo mas codigo.`;

  return Response.json({
    answer,
    hints: [
      exercise.thinking[0],
      exercise.thinking[1],
      firstIssue?.fix ?? exercise.steps[0],
    ].filter(Boolean),
    nextQuestion: buildNextQuestion(message, exercise.structures),
    analysis,
  });
}

function buildNextQuestion(message: string, structures: string[]) {
  if (/no entiendo|bloque|perdid|confund/.test(message)) {
    return "Escribeme el enunciado con tus palabras en una sola frase. De ahi sacamos las cuatro cajas.";
  }

  if (/if|condicion/.test(message)) {
    return "Formula la condicion como pregunta de si/no. Que debe ser verdadero para entrar al bloque?";
  }

  if (/for|while|bucle|repet/.test(message)) {
    return "Que cambia en cada vuelta y que condicion indica que ya debes parar?";
  }

  return `Que estructura crees que domina aqui: ${structures.join(", ")}? Explica tu eleccion en una frase.`;
}

