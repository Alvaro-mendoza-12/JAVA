"use client";

import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle, CheckCircle2, Cpu, Play, RotateCcw, Sparkles, Terminal } from "lucide-react";
import { useMemo, useState } from "react";
import { practiceExercises } from "@/data/course";
import type { JavaAnalysis } from "@/lib/javaAnalyzer";

const MonacoEditor = dynamic(() => import("@monaco-editor/react").then((mod) => mod.default), {
  ssr: false,
  loading: () => (
    <div className="flex h-[360px] items-center justify-center border border-white/10 bg-black/30 text-sm text-zinc-300">
      Cargando editor...
    </div>
  ),
});

type RunResponse = {
  mode: string;
  analysis: JavaAnalysis;
  stdout: string;
  stderr: string;
  exitCode?: number | null;
  statusDescription?: string;
  time?: string;
  memory?: number;
};

type CodeLabProps = {
  onReward: (xp: number, reason: string) => void;
};

export function CodeLab({ onReward }: CodeLabProps) {
  const [exerciseId, setExerciseId] = useState(practiceExercises[0].id);
  const exercise = useMemo(
    () => practiceExercises.find((item) => item.id === exerciseId) ?? practiceExercises[0],
    [exerciseId],
  );
  const [code, setCode] = useState(exercise.starterCode);
  const [input, setInput] = useState(practiceExercises[0].defaultInput ?? "18");
  const [result, setResult] = useState<RunResponse | null>(null);
  const [isRunning, setIsRunning] = useState(false);

  function loadExercise(nextId: string) {
    const next = practiceExercises.find((item) => item.id === nextId) ?? practiceExercises[0];
    setExerciseId(next.id);
    setCode(next.starterCode);
    setInput(next.defaultInput ?? "");
    setResult(null);
  }

  async function runCode() {
    setIsRunning(true);
    try {
      const response = await fetch("/api/java/run", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, input, exerciseId }),
      });
      const data = (await response.json()) as RunResponse;
      setResult(data);
      if (data.analysis.status !== "error") {
        onReward(Math.min(45, exercise.xp), `Practica en editor: ${exercise.title}`);
      }
    } finally {
      setIsRunning(false);
    }
  }

  return (
    <section className="grid gap-4 lg:grid-cols-[320px_1fr]">
      <aside className="border border-white/10 bg-zinc-950/70 p-4 shadow-2xl shadow-black/20 backdrop-blur">
        <div className="mb-4 flex items-center gap-2">
          <Terminal className="h-5 w-5 text-cyan-300" />
          <h2 className="text-lg font-semibold text-white">Editor Java</h2>
        </div>

        <label className="text-xs font-semibold uppercase text-zinc-400" htmlFor="exercise-select">
          Ejercicio activo
        </label>
        <select
          id="exercise-select"
          value={exerciseId}
          onChange={(event) => loadExercise(event.target.value)}
          className="mt-2 w-full border border-white/10 bg-black/40 p-3 text-sm text-white outline-none transition focus:border-cyan-300"
        >
          {practiceExercises.map((item) => (
            <option key={item.id} value={item.id}>
              {item.title}
            </option>
          ))}
        </select>

        <div className="mt-5 space-y-3 text-sm text-zinc-300">
          <p className="text-white">{exercise.statement}</p>
          <div className="border border-white/10 bg-white/[0.03] p-3">
            <p className="mb-1 text-xs font-semibold uppercase text-zinc-500">Salida esperada</p>
            <p>{exercise.expectedOutput}</p>
          </div>
          <div className="border border-cyan-300/20 bg-cyan-300/10 p-3">
            <div className="mb-1 flex items-center gap-2 text-xs font-semibold uppercase text-cyan-100">
              <Cpu className="h-4 w-4" />
              Ejecucion real
            </div>
            <p className="text-xs leading-5 text-zinc-300">
              Usa Judge0 si `JUDGE0_API_URL` esta configurado; si no, usa JDK local con `ENABLE_LOCAL_JAVA_RUNNER=true`; si nada esta activo, conserva una simulacion pedagogica.
            </p>
          </div>
          <div>
            <label className="text-xs font-semibold uppercase text-zinc-400" htmlFor="stdin">
              Entrada simulada
            </label>
            <textarea
              id="stdin"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              className="mt-2 h-24 w-full resize-none border border-white/10 bg-black/40 p-3 font-mono text-sm text-zinc-100 outline-none transition focus:border-cyan-300"
            />
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={runCode}
            disabled={isRunning}
            className="inline-flex items-center justify-center gap-2 border border-cyan-300/40 bg-cyan-300 px-3 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-cyan-200 disabled:cursor-wait disabled:opacity-70"
            title="Ejecutar"
          >
            <Play className="h-4 w-4" />
            {isRunning ? "Probando" : "Ejecutar"}
          </button>
          <button
            type="button"
            onClick={() => {
              setCode(exercise.starterCode);
              setResult(null);
            }}
            className="inline-flex items-center justify-center gap-2 border border-white/10 bg-white/[0.04] px-3 py-3 text-sm font-semibold text-white transition hover:border-white/30 hover:bg-white/[0.08]"
            title="Reiniciar codigo"
          >
            <RotateCcw className="h-4 w-4" />
            Reiniciar
          </button>
        </div>
      </aside>

      <div className="min-w-0 border border-white/10 bg-black/40 shadow-2xl shadow-black/25">
        <div className="flex items-center justify-between border-b border-white/10 bg-zinc-950 px-4 py-3">
          <div>
            <p className="text-sm font-semibold text-white">Main.java</p>
            <p className="text-xs text-zinc-500">Monaco Editor, consola, compilacion y analisis educativo</p>
          </div>
          <div className="hidden items-center gap-2 text-xs text-zinc-400 sm:flex">
            <span className="h-2 w-2 bg-emerald-300" />
            {result?.mode ?? "Java runner"}
          </div>
        </div>

        <MonacoEditor
          height="420px"
          defaultLanguage="java"
          theme="vs-dark"
          value={code}
          onChange={(value) => setCode(value ?? "")}
          options={{
            minimap: { enabled: false },
            fontSize: 14,
            fontLigatures: true,
            smoothScrolling: true,
            scrollBeyondLastLine: false,
            automaticLayout: true,
            quickSuggestions: true,
            suggestOnTriggerCharacters: true,
            padding: { top: 16, bottom: 16 },
          }}
        />

        <AnimatePresence mode="wait">
          {result && (
            <motion.div
              key={result.analysis.summary}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="grid gap-3 border-t border-white/10 bg-zinc-950/80 p-4 lg:grid-cols-2"
            >
              <div className="border border-white/10 bg-black/30 p-4">
                <div className="mb-3 flex items-center gap-2">
                  {result.analysis.status === "error" ? (
                    <AlertTriangle className="h-5 w-5 text-amber-300" />
                  ) : (
                    <CheckCircle2 className="h-5 w-5 text-emerald-300" />
                  )}
                  <h3 className="font-semibold text-white">Diagnostico humano</h3>
                </div>
                <p className="text-sm text-zinc-300">{result.analysis.summary}</p>
                <div className="mt-3 space-y-2">
                  {result.analysis.issues.slice(0, 4).map((issue) => (
                    <div key={`${issue.title}-${issue.line ?? "global"}`} className="border-l-2 border-amber-300 bg-amber-300/10 p-3">
                      <p className="text-sm font-semibold text-amber-100">
                        {issue.line ? `Linea ${issue.line}: ` : ""}
                        {issue.title}
                      </p>
                      <p className="mt-1 text-xs text-zinc-300">{issue.fix}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border border-white/10 bg-black/30 p-4">
                <div className="mb-3 flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-lime-300" />
                  <h3 className="font-semibold text-white">Salida y sugerencias</h3>
                </div>
                <div className="mb-3 grid gap-2 text-xs text-zinc-400 sm:grid-cols-3">
                  <span className="border border-white/10 bg-white/[0.03] p-2">Modo: {result.mode}</span>
                  <span className="border border-white/10 bg-white/[0.03] p-2">Estado: {result.statusDescription ?? result.exitCode ?? "analizado"}</span>
                  <span className="border border-white/10 bg-white/[0.03] p-2">Tiempo: {result.time ?? "n/a"}</span>
                </div>
                <pre className="min-h-20 overflow-auto border border-white/10 bg-black p-3 font-mono text-xs text-lime-200">
                  {result.stderr || result.stdout || "Sin salida todavia"}
                </pre>
                {exercise.expectedStdout && result.stdout.trim() && (
                  <div className={`mt-3 border p-3 text-sm ${
                    normalize(result.stdout) === normalize(exercise.expectedStdout)
                      ? "border-lime-300/40 bg-lime-300/10 text-lime-100"
                      : "border-amber-300/40 bg-amber-300/10 text-amber-100"
                  }`}>
                    {normalize(result.stdout) === normalize(exercise.expectedStdout)
                      ? "La salida coincide con el caso de prueba principal."
                      : "La salida no coincide exactamente con el caso principal. Revisa espacios, saltos de linea y logica."}
                  </div>
                )}
                <ul className="mt-3 space-y-2 text-sm text-zinc-300">
                  {result.analysis.suggestions.slice(0, 3).map((suggestion) => (
                    <li key={suggestion} className="flex gap-2">
                      <span className="mt-2 h-1.5 w-1.5 bg-cyan-300" />
                      <span>{suggestion}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

function normalize(value: string) {
  return value.trim().replace(/\r\n/g, "\n").replace(/[ \t]+$/gm, "");
}
