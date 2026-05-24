"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Bot, Lightbulb, Send, ShieldQuestion, UserRound } from "lucide-react";
import { useState } from "react";
import { practiceExercises } from "@/data/course";

type TutorMessage = {
  role: "student" | "tutor";
  content: string;
  hints?: string[];
  guardedSolution?: string;
};

type TutorResponse = {
  answer: string;
  hints: string[];
  nextQuestion: string;
  guardedSolution?: string;
};

const starterMessages: TutorMessage[] = [
  {
    role: "tutor",
    content:
      "Soy tu tutor de logica Java. No voy directo a la respuesta: primero te ayudo a leer el problema, separar piezas y encontrar el siguiente paso.",
    hints: ["Entrada", "Proceso", "Decision o repeticion", "Salida"],
  },
];

export function TutorPanel() {
  const [exerciseId, setExerciseId] = useState(practiceExercises[0].id);
  const [code, setCode] = useState(practiceExercises[0].starterCode);
  const [message, setMessage] = useState("Me bloqueo al organizar la logica. Que hago primero?");
  const [messages, setMessages] = useState<TutorMessage[]>(starterMessages);
  const [loading, setLoading] = useState(false);

  async function sendMessage(revealSolution = false) {
    const trimmed = message.trim();
    if (!trimmed && !revealSolution) return;

    const studentMessage: TutorMessage = {
      role: "student",
      content: revealSolution ? "Necesito ver la solucion guiada." : trimmed,
    };
    setMessages((current) => [...current, studentMessage]);
    setMessage("");
    setLoading(true);

    try {
      const response = await fetch("/api/tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed, exerciseId, code, revealSolution }),
      });
      const data = (await response.json()) as TutorResponse;
      setMessages((current) => [
        ...current,
        {
          role: "tutor",
          content: `${data.answer}\n\nSiguiente pregunta: ${data.nextQuestion}`,
          hints: data.hints,
          guardedSolution: data.guardedSolution,
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function changeExercise(nextId: string) {
    const exercise = practiceExercises.find((item) => item.id === nextId) ?? practiceExercises[0];
    setExerciseId(exercise.id);
    setCode(exercise.starterCode);
  }

  return (
    <section className="grid gap-4 lg:grid-cols-[360px_1fr]">
      <aside className="border border-white/10 bg-zinc-950/70 p-4 backdrop-blur">
        <div className="mb-4 flex items-center gap-2">
          <Bot className="h-5 w-5 text-lime-300" />
          <h2 className="text-lg font-semibold text-white">Tutor IA educativo</h2>
        </div>
        <p className="text-sm leading-6 text-zinc-300">
          El tutor usa el ejercicio activo y tu codigo para darte pistas, explicar errores y pedirte razonar antes de revelar una solucion.
        </p>

        <label className="mt-5 block text-xs font-semibold uppercase text-zinc-400" htmlFor="tutor-exercise">
          Ejercicio
        </label>
        <select
          id="tutor-exercise"
          value={exerciseId}
          onChange={(event) => changeExercise(event.target.value)}
          className="mt-2 w-full border border-white/10 bg-black/40 p-3 text-sm text-white outline-none transition focus:border-lime-300"
        >
          {practiceExercises.map((exercise) => (
            <option key={exercise.id} value={exercise.id}>
              {exercise.title}
            </option>
          ))}
        </select>

        <label className="mt-5 block text-xs font-semibold uppercase text-zinc-400" htmlFor="tutor-code">
          Tu codigo o intento
        </label>
        <textarea
          id="tutor-code"
          value={code}
          onChange={(event) => setCode(event.target.value)}
          className="mt-2 h-64 w-full resize-none border border-white/10 bg-black/40 p-3 font-mono text-xs text-zinc-100 outline-none transition focus:border-lime-300"
        />

        <button
          type="button"
          onClick={() => sendMessage(true)}
          className="mt-4 inline-flex w-full items-center justify-center gap-2 border border-white/10 bg-white/[0.04] px-3 py-3 text-sm font-semibold text-white transition hover:border-amber-300/50 hover:bg-amber-300/10"
        >
          <ShieldQuestion className="h-4 w-4" />
          Ver solucion guiada
        </button>
      </aside>

      <div className="flex min-h-[640px] flex-col border border-white/10 bg-black/40">
        <div className="border-b border-white/10 bg-zinc-950 px-4 py-3">
          <p className="font-semibold text-white">Conversacion de aprendizaje</p>
          <p className="text-xs text-zinc-500">Pistas primero, solucion despues</p>
        </div>

        <div className="flex-1 space-y-3 overflow-auto p-4">
          <AnimatePresence initial={false}>
            {messages.map((item, index) => (
              <motion.article
                key={`${item.role}-${index}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`max-w-[900px] border p-4 ${
                  item.role === "student"
                    ? "ml-auto border-cyan-300/30 bg-cyan-300/10"
                    : "border-white/10 bg-zinc-950/80"
                }`}
              >
                <div className="mb-2 flex items-center gap-2">
                  {item.role === "student" ? (
                    <UserRound className="h-4 w-4 text-cyan-200" />
                  ) : (
                    <Bot className="h-4 w-4 text-lime-200" />
                  )}
                  <span className="text-xs font-semibold uppercase text-zinc-400">
                    {item.role === "student" ? "Estudiante" : "Mentor Java"}
                  </span>
                </div>
                <p className="whitespace-pre-line text-sm leading-6 text-zinc-100">{item.content}</p>
                {item.hints && (
                  <div className="mt-3 grid gap-2 sm:grid-cols-2">
                    {item.hints.map((hint) => (
                      <div key={hint} className="flex gap-2 border border-white/10 bg-white/[0.03] p-3 text-sm text-zinc-300">
                        <Lightbulb className="mt-0.5 h-4 w-4 flex-none text-amber-300" />
                        <span>{hint}</span>
                      </div>
                    ))}
                  </div>
                )}
                {item.guardedSolution && (
                  <pre className="mt-3 overflow-auto border border-lime-300/30 bg-black p-3 font-mono text-xs text-lime-100">
                    {item.guardedSolution}
                  </pre>
                )}
              </motion.article>
            ))}
          </AnimatePresence>
          {loading && <p className="text-sm text-zinc-400">El tutor esta analizando tu razonamiento...</p>}
        </div>

        <div className="border-t border-white/10 bg-zinc-950 p-3">
          <div className="flex flex-col gap-2 sm:flex-row">
            <textarea
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              className="min-h-16 flex-1 resize-none border border-white/10 bg-black/50 p-3 text-sm text-white outline-none transition focus:border-lime-300"
              placeholder="Escribe donde te bloqueaste..."
            />
            <button
              type="button"
              onClick={() => sendMessage(false)}
              disabled={loading}
              className="inline-flex min-w-36 items-center justify-center gap-2 border border-lime-300/40 bg-lime-300 px-4 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-lime-200 disabled:cursor-wait disabled:opacity-70"
            >
              <Send className="h-4 w-4" />
              Enviar
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

