"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  Award,
  BarChart3,
  BookOpen,
  Brain,
  CheckCircle2,
  ChevronRight,
  Code2,
  Flame,
  GraduationCap,
  Lightbulb,
  ListChecks,
  Lock,
  Medal,
  Moon,
  PlayCircle,
  Rocket,
  Route,
  Sparkles,
  Star,
  Trophy,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useEffect, useState } from "react";
import { CodeLab } from "@/components/CodeLab";
import { TutorPanel } from "@/components/TutorPanel";
import {
  achievements,
  courseModules,
  leaderboard,
  practiceExercises,
  thinkingFramework,
  type CourseModule,
  type Lesson,
  type PracticeExercise,
} from "@/data/course";

type View = "dashboard" | "curso" | "practica" | "editor" | "tutor" | "programador";

type Progress = {
  xp: number;
  streak: number;
  completedLessons: string[];
  completedExercises: string[];
  sound: boolean;
  recentRewards: string[];
};

const defaultProgress: Progress = {
  xp: 120,
  streak: 3,
  completedLessons: [],
  completedExercises: [],
  sound: false,
  recentRewards: ["Ruta inicial desbloqueada", "Racha de practica iniciada"],
};

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: BarChart3 },
  { id: "curso", label: "Curso", icon: BookOpen },
  { id: "practica", label: "Practica", icon: ListChecks },
  { id: "editor", label: "Editor", icon: Code2 },
  { id: "tutor", label: "Tutor IA", icon: Sparkles },
  { id: "programador", label: "Pensamiento", icon: Brain },
] satisfies { id: View; label: string; icon: typeof BarChart3 }[];

export function AcademyApp() {
  const [activeView, setActiveView] = useState<View>("dashboard");
  const [selectedModuleId, setSelectedModuleId] = useState(courseModules[0].id);
  const [progress, setProgress] = useState<Progress>(defaultProgress);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    document.documentElement.classList.add("dark");
    const timer = window.setTimeout(() => {
      const saved = window.localStorage.getItem("javamente-progress");
      if (saved) {
        setProgress({ ...defaultProgress, ...JSON.parse(saved) });
      }
      setHydrated(true);
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (hydrated) {
      window.localStorage.setItem("javamente-progress", JSON.stringify(progress));
    }
  }, [hydrated, progress]);

  const totalLessons = courseModules.reduce((total, module) => total + module.lessons.length, 0);
  const courseCompletion = Math.round((progress.completedLessons.length / totalLessons) * 100);
  const level = Math.max(1, Math.floor(progress.xp / 220) + 1);
  const levelProgress = progress.xp % 220;
  const selectedModule =
    courseModules.find((module) => module.id === selectedModuleId) ?? courseModules[0];

  function reward(xp: number, reason: string) {
    setProgress((current) => {
      const next: Progress = {
        ...current,
        xp: current.xp + xp,
        recentRewards: [`+${xp} XP - ${reason}`, ...current.recentRewards].slice(0, 4),
      };
      if (current.sound) playSoftSound();
      return next;
    });
  }

  function completeLesson(module: CourseModule, lesson: Lesson) {
    const lessonId = `${module.id}:${lesson.title}`;
    if (progress.completedLessons.includes(lessonId)) return;
    setProgress((current) => ({
      ...current,
      xp: current.xp + 35,
      completedLessons: [...current.completedLessons, lessonId],
      recentRewards: [`+35 XP - ${lesson.title}`, ...current.recentRewards].slice(0, 4),
    }));
    if (progress.sound) playSoftSound();
  }

  function completeExercise(exercise: PracticeExercise) {
    if (progress.completedExercises.includes(exercise.id)) return;
    setProgress((current) => ({
      ...current,
      xp: current.xp + exercise.xp,
      completedExercises: [...current.completedExercises, exercise.id],
      recentRewards: [`+${exercise.xp} XP - ${exercise.title}`, ...current.recentRewards].slice(0, 4),
    }));
    if (progress.sound) playSoftSound();
  }

  return (
    <div className="min-h-screen bg-[#080a0d] text-zinc-100">
      <div className="fixed inset-0 -z-10">
        <Image
          src="/visuals/academy-hero.svg"
          alt="Academia futurista de Java con estudiantes, circuitos y estaciones de codigo"
          fill
          priority
          unoptimized
          className="object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#080a0d_0%,rgba(8,10,13,0.78)_42%,rgba(8,10,13,0.9)_100%)]" />
        <div className="absolute inset-0 academy-grid opacity-40" />
      </div>

      <aside className="fixed left-0 top-0 z-30 hidden h-screen w-24 border-r border-white/10 bg-black/45 backdrop-blur-xl lg:block">
        <div className="flex h-full flex-col items-center gap-3 py-5">
          <button
            type="button"
            onClick={() => setActiveView("dashboard")}
            className="mb-2 flex h-12 w-12 items-center justify-center border border-lime-300/40 bg-lime-300 text-zinc-950"
            title="Dashboard"
          >
            <GraduationCap className="h-6 w-6" />
          </button>
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveView(item.id)}
                className={`flex h-12 w-12 items-center justify-center border text-zinc-300 transition ${
                  activeView === item.id
                    ? "border-cyan-300 bg-cyan-300/15 text-cyan-100"
                    : "border-white/10 bg-white/[0.03] hover:border-white/30 hover:bg-white/[0.07]"
                }`}
                title={item.label}
              >
                <Icon className="h-5 w-5" />
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => setProgress((current) => ({ ...current, sound: !current.sound }))}
            className="mt-auto flex h-12 w-12 items-center justify-center border border-white/10 bg-white/[0.03] text-zinc-300 transition hover:border-white/30"
            title={progress.sound ? "Desactivar sonido" : "Activar sonido"}
          >
            {progress.sound ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
          </button>
        </div>
      </aside>

      <header className="sticky top-0 z-20 border-b border-white/10 bg-black/55 backdrop-blur-xl lg:pl-24">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase text-lime-300">JavaMente Academy</p>
              <h1 className="text-xl font-semibold text-white sm:text-2xl">Aprende Java entendiendo la logica</h1>
            </div>
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center border border-white/10 bg-white/[0.04] lg:hidden"
              title="Modo oscuro"
            >
              <Moon className="h-5 w-5 text-zinc-300" />
            </button>
          </div>

          <div className="grid grid-cols-3 gap-2 sm:min-w-[520px]">
            <Metric icon={Star} label="Nivel" value={level.toString()} accent="text-amber-300" />
            <Metric icon={Sparkles} label="XP" value={progress.xp.toString()} accent="text-cyan-300" />
            <Metric icon={Flame} label="Racha" value={`${progress.streak} dias`} accent="text-rose-300" />
          </div>
        </div>
        <div className="mx-auto max-w-7xl px-4 pb-3 sm:px-6">
          <ProgressBar value={levelProgress} max={220} label={`Progreso al nivel ${level + 1}`} />
        </div>
        <nav className="grid grid-cols-6 border-t border-white/10 bg-black/30 lg:hidden">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveView(item.id)}
                className={`flex h-14 flex-col items-center justify-center gap-1 text-[11px] transition ${
                  activeView === item.id ? "bg-cyan-300/15 text-cyan-100" : "text-zinc-400"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{item.label.split(" ")[0]}</span>
              </button>
            );
          })}
        </nav>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:pl-30">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeView}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22 }}
          >
            {activeView === "dashboard" && (
              <Dashboard
                progress={progress}
                courseCompletion={courseCompletion}
                level={level}
                onNavigate={setActiveView}
                onReward={reward}
              />
            )}
            {activeView === "curso" && (
              <CourseExplorer
                selectedModule={selectedModule}
                completedLessons={progress.completedLessons}
                onSelectModule={setSelectedModuleId}
                onCompleteLesson={completeLesson}
                onNavigate={setActiveView}
              />
            )}
            {activeView === "practica" && (
              <PracticeArena completedExercises={progress.completedExercises} onComplete={completeExercise} />
            )}
            {activeView === "editor" && <CodeLab onReward={reward} />}
            {activeView === "tutor" && <TutorPanel />}
            {activeView === "programador" && <ThinkingLikeProgrammer onNavigate={setActiveView} />}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}

function Dashboard({
  progress,
  courseCompletion,
  level,
  onNavigate,
  onReward,
}: {
  progress: Progress;
  courseCompletion: number;
  level: number;
  onNavigate: (view: View) => void;
  onReward: (xp: number, reason: string) => void;
}) {
  const dailyExercise = practiceExercises[new Date().getDate() % practiceExercises.length];

  return (
    <div className="space-y-5">
      <section className="grid min-h-[360px] overflow-hidden border border-white/10 bg-black/45 backdrop-blur-xl lg:grid-cols-[1.08fr_0.92fr]">
        <div className="p-5 sm:p-8">
          <div className="mb-4 inline-flex items-center gap-2 border border-lime-300/30 bg-lime-300/10 px-3 py-2 text-sm text-lime-100">
            <Rocket className="h-4 w-4" />
            Ruta completa: cero, POO, algoritmos y proyectos
          </div>
          <h2 className="max-w-3xl text-3xl font-semibold text-white sm:text-4xl">
            Academia interactiva para aprender Java practicando de verdad.
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-zinc-300">
            Lecciones por fases, ejercicios guiados, editor ejecutable, tutor educativo y rutas para pasar de sintaxis a pensamiento algoritmico.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <StatBlock label="Curso" value={`${courseCompletion}%`} detail="lecciones vistas" />
            <StatBlock label="Ejercicios" value={practiceExercises.length.toString()} detail="retos guiados" />
            <StatBlock label="Nivel" value={level.toString()} detail="academia Java" />
          </div>
          <div className="mt-6 flex flex-col gap-2 sm:flex-row">
            <button
              type="button"
              onClick={() => onNavigate("curso")}
              className="inline-flex items-center justify-center gap-2 border border-lime-300/40 bg-lime-300 px-4 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-lime-200"
            >
              <BookOpen className="h-4 w-4" />
              Continuar curso
            </button>
            <button
              type="button"
              onClick={() => onNavigate("practica")}
              className="inline-flex items-center justify-center gap-2 border border-white/10 bg-white/[0.05] px-4 py-3 text-sm font-semibold text-white transition hover:border-cyan-300/40 hover:bg-cyan-300/10"
            >
              <PlayCircle className="h-4 w-4" />
              Entrenar logica
            </button>
          </div>
        </div>
        <div className="relative min-h-[300px] border-t border-white/10 lg:border-l lg:border-t-0">
          <Image
            src="/visuals/mentor-guide.svg"
            alt="Mentor virtual de Java acompanando a un estudiante frente a un editor"
            fill
            unoptimized
            priority
            className="object-cover"
          />
          <div className="absolute bottom-4 left-4 right-4 border border-white/15 bg-black/60 p-4 backdrop-blur">
            <p className="text-sm font-semibold text-white">Mentor virtual</p>
            <p className="mt-1 text-sm text-zinc-300">
              Primero razonamos, luego codificamos. La respuesta aparece cuando el camino ya tiene sentido.
            </p>
          </div>
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-[1fr_360px]">
        <div className="border border-white/10 bg-zinc-950/70 p-4 backdrop-blur">
          <div className="mb-4 flex items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold text-white">Ruta modular</h2>
              <p className="text-sm text-zinc-400">Progreso visual por conceptos y dificultad.</p>
            </div>
            <Route className="h-5 w-5 text-cyan-300" />
          </div>
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {courseModules.map((module, index) => (
              <button
                key={module.id}
                type="button"
                onClick={() => onNavigate("curso")}
                className="group border border-white/10 bg-white/[0.03] p-4 text-left transition hover:-translate-y-1 hover:border-white/30 hover:bg-white/[0.06]"
              >
                <div className="mb-3 flex items-center justify-between">
                  <span className="flex h-9 w-9 items-center justify-center border border-white/10 bg-black/30 text-sm font-bold" style={{ color: module.accent }}>
                    {index + 1}
                  </span>
                  <span className="text-xs text-zinc-500">{module.duration}</span>
                </div>
                <h3 className="font-semibold text-white">{module.shortTitle}</h3>
                <p className="mt-2 line-clamp-3 text-sm leading-6 text-zinc-400">{module.summary}</p>
                <div className="mt-3 flex items-center justify-between text-xs">
                  <span style={{ color: module.accent }}>{module.focus}</span>
                  <ChevronRight className="h-4 w-4 text-zinc-500 transition group-hover:translate-x-1" />
                </div>
              </button>
            ))}
          </div>
        </div>

        <aside className="space-y-4">
          <div className="border border-amber-300/20 bg-amber-300/10 p-4">
            <div className="mb-3 flex items-center gap-2">
              <Trophy className="h-5 w-5 text-amber-300" />
              <h2 className="font-semibold text-white">Desafio diario</h2>
            </div>
            <p className="text-sm leading-6 text-zinc-200">{dailyExercise.statement}</p>
            <button
              type="button"
              onClick={() => onReward(25, "Desafio diario aceptado")}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 border border-amber-300/40 bg-amber-300 px-3 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-amber-200"
            >
              <Flame className="h-4 w-4" />
              Aceptar reto
            </button>
          </div>

          <div className="border border-white/10 bg-zinc-950/70 p-4">
            <h2 className="mb-3 font-semibold text-white">Actividad reciente</h2>
            <div className="space-y-2">
              {progress.recentRewards.map((reward) => (
                <div key={reward} className="flex items-center gap-2 border border-white/10 bg-white/[0.03] p-3 text-sm text-zinc-300">
                  <Sparkles className="h-4 w-4 text-cyan-300" />
                  <span>{reward}</span>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <AchievementPanel xp={progress.xp} />
        <RankingPanel currentXp={progress.xp} currentStreak={progress.streak} />
      </section>
    </div>
  );
}

function CourseExplorer({
  selectedModule,
  completedLessons,
  onSelectModule,
  onCompleteLesson,
  onNavigate,
}: {
  selectedModule: CourseModule;
  completedLessons: string[];
  onSelectModule: (id: string) => void;
  onCompleteLesson: (module: CourseModule, lesson: Lesson) => void;
  onNavigate: (view: View) => void;
}) {
  const [lessonState, setLessonState] = useState({ moduleId: selectedModule.id, index: 0 });
  const [lessonPhase, setLessonPhase] = useState<"concepto" | "visual" | "logica" | "codigo" | "practica">("concepto");
  const lessonIndex = lessonState.moduleId === selectedModule.id ? lessonState.index : 0;
  const lesson = selectedModule.lessons[Math.min(lessonIndex, selectedModule.lessons.length - 1)];
  const lessonPhases = [
    { id: "concepto", label: "Concepto", detail: "Explicacion simple y tecnica" },
    { id: "visual", label: "Visual", detail: "Analogias y casos reales" },
    { id: "logica", label: "Logica", detail: "Modelo mental y pasos" },
    { id: "codigo", label: "Codigo", detail: "Pseudocodigo y Java" },
    { id: "practica", label: "Practica", detail: "Retos y errores comunes" },
  ] as const;

  return (
    <section className="grid gap-4 xl:grid-cols-[340px_1fr]">
      <aside className="border border-white/10 bg-zinc-950/70 p-4 backdrop-blur">
        <div className="mb-4 flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-cyan-300" />
          <h2 className="text-lg font-semibold text-white">Modulos del curso</h2>
        </div>
        <div className="space-y-2">
          {courseModules.map((module, index) => (
            <button
              key={module.id}
              type="button"
              onClick={() => onSelectModule(module.id)}
              className={`w-full border p-3 text-left transition ${
                selectedModule.id === module.id
                  ? "border-cyan-300/50 bg-cyan-300/10"
                  : "border-white/10 bg-white/[0.03] hover:border-white/30"
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 flex-none items-center justify-center border border-white/10 bg-black/30 text-sm font-bold" style={{ color: module.accent }}>
                  {index + 1}
                </span>
                <div className="min-w-0">
                  <p className="truncate font-semibold text-white">{module.title}</p>
                  <p className="text-xs text-zinc-500">{module.focus}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </aside>

      <div className="space-y-4">
        <section className="border border-white/10 bg-black/45 p-5 backdrop-blur">
          <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
            <div>
              <p className="text-sm font-semibold" style={{ color: selectedModule.accent }}>
                {selectedModule.level} - {selectedModule.duration}
              </p>
              <h2 className="mt-1 text-2xl font-semibold text-white">{selectedModule.title}</h2>
              <p className="mt-3 max-w-3xl leading-7 text-zinc-300">{selectedModule.summary}</p>
            </div>
            <div className="border border-white/10 bg-white/[0.03] p-4 md:w-72">
              <p className="text-xs font-semibold uppercase text-zinc-500">Nota del mentor</p>
              <p className="mt-2 text-sm leading-6 text-zinc-300">{selectedModule.mentorNote}</p>
            </div>
          </div>
        </section>

        <section className="grid gap-4 lg:grid-cols-[280px_1fr]">
          <div className="border border-white/10 bg-zinc-950/70 p-3">
            {selectedModule.lessons.map((item, index) => {
              const completed = completedLessons.includes(`${selectedModule.id}:${item.title}`);
              return (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => {
                    setLessonState({ moduleId: selectedModule.id, index });
                    setLessonPhase("concepto");
                  }}
                  className={`mb-2 flex w-full items-center gap-3 border p-3 text-left transition ${
                    lessonIndex === index
                      ? "border-lime-300/50 bg-lime-300/10"
                      : "border-white/10 bg-white/[0.03] hover:border-white/30"
                  }`}
                >
                  {completed ? (
                    <CheckCircle2 className="h-4 w-4 flex-none text-lime-300" />
                  ) : (
                    <span className="flex h-4 w-4 flex-none items-center justify-center border border-white/20 text-[10px] text-zinc-400">
                      {index + 1}
                    </span>
                  )}
                  <span className="text-sm text-zinc-100">{item.title}</span>
                </button>
              );
            })}
          </div>

          <article className="border border-white/10 bg-zinc-950/70 p-5">
            <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase text-zinc-500">Leccion guiada</p>
                <h3 className="mt-1 text-xl font-semibold text-white">{lesson.title}</h3>
                <p className="mt-2 text-sm text-cyan-200">{lesson.goal}</p>
              </div>
              <button
                type="button"
                onClick={() => onCompleteLesson(selectedModule, lesson)}
                className="inline-flex items-center justify-center gap-2 border border-lime-300/40 bg-lime-300 px-3 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-lime-200"
              >
                <Award className="h-4 w-4" />
                Completar
              </button>
            </div>

            <div className="mb-5 grid gap-2 md:grid-cols-5">
              {lessonPhases.map((phase) => (
                <button
                  key={phase.id}
                  type="button"
                  onClick={() => setLessonPhase(phase.id)}
                  className={`min-h-20 border p-3 text-left transition ${
                    lessonPhase === phase.id
                      ? "border-lime-300/50 bg-lime-300/10"
                      : "border-white/10 bg-white/[0.03] hover:border-white/30"
                  }`}
                >
                  <p className="text-sm font-semibold text-white">{phase.label}</p>
                  <p className="mt-1 text-xs leading-5 text-zinc-500">{phase.detail}</p>
                </button>
              ))}
            </div>

            <div className="min-h-[430px] border border-white/10 bg-black/25 p-4 sm:p-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${lesson.title}-${lessonPhase}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.18 }}
                  className="space-y-4"
                >
                  {lessonPhase === "concepto" && (
                    <div className="grid gap-4 lg:grid-cols-[1fr_0.9fr]">
                      <div className="border border-lime-300/20 bg-lime-300/10 p-5">
                        <p className="text-xs font-semibold uppercase text-lime-200">Explicacion simple</p>
                        <p className="mt-3 text-lg leading-8 text-zinc-100">{lesson.plainExplanation}</p>
                      </div>
                      <div className="border border-cyan-300/20 bg-cyan-300/10 p-5">
                        <p className="text-xs font-semibold uppercase text-cyan-200">Explicacion tecnica</p>
                        <p className="mt-3 leading-7 text-zinc-300">
                          {lesson.technicalExplanation ??
                            "La idea tecnica se traduce a Java identificando datos, tipos, estructura de control y salida observable."}
                        </p>
                      </div>
                    </div>
                  )}

                  {lessonPhase === "visual" && (
                    <div className="grid gap-4 lg:grid-cols-3">
                      <ConceptCard title="Analogia facil" body={lesson.analogy ?? "Piensa el problema como una receta: datos que entran, pasos ordenados y resultado final."} />
                      <ConceptCard title="Ejemplo visual" body={lesson.visualExample ?? "Dibuja cajas para variables, flechas para decisiones y una tabla para iteraciones."} />
                      <ConceptCard title="Caso real" body={lesson.realCase ?? "Aplicalo a notas, ventas, inventarios, turnos o validaciones de formularios."} />
                    </div>
                  )}

                  {lessonPhase === "logica" && (
                    <div className="grid gap-4 lg:grid-cols-2">
                      <InfoList title="Modelo mental" items={lesson.mentalModel} accent="text-lime-300" />
                      <InfoList title="Pasos con manzanitas" items={lesson.steps} accent="text-cyan-300" ordered />
                    </div>
                  )}

                  {lessonPhase === "codigo" && (
                    <div className="grid gap-4 lg:grid-cols-2">
                      <CodeBlock title="Pseudocodigo" code={lesson.pseudocode} />
                      <CodeBlock title="Java" code={lesson.javaSnippet} />
                    </div>
                  )}

                  {lessonPhase === "practica" && (
                    <div className="grid gap-4 xl:grid-cols-[1fr_1fr]">
                      <div className="space-y-4">
                        <div className="border border-rose-300/20 bg-rose-300/10 p-4">
                          <p className="mb-3 text-sm font-semibold text-rose-100">Errores comunes</p>
                          <ul className="space-y-2 text-sm text-zinc-300">
                            {lesson.pitfalls.map((pitfall) => (
                              <li key={pitfall} className="flex gap-2">
                                <span className="mt-2 h-1.5 w-1.5 bg-rose-300" />
                                <span>{pitfall}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <InfoList
                          title="Que NO hacer"
                          items={lesson.whatNotToDo ?? ["No memorices la solucion sin explicar el por que.", "No ignores casos limite.", "No mezcles lectura, calculo y salida si el problema crece."]}
                          accent="text-rose-300"
                        />
                      </div>
                      <div className="space-y-4">
                        <InfoList
                          title="Mini retos libres"
                          items={lesson.miniChallenges ?? lesson.freePractice ?? ["Cambia los datos de entrada y predice la salida antes de ejecutar.", "Reescribe el algoritmo usando nombres de variables mas claros."]}
                          accent="text-amber-300"
                        />
                        <div className="flex flex-col gap-2 border border-white/10 bg-white/[0.03] p-4">
                          <p className="font-semibold text-white">Ahora hagamos un ejercicio juntos</p>
                          <p className="text-sm leading-6 text-zinc-400">
                            Pasa al editor, ejecuta el caso de prueba y usa el tutor si te bloqueas. La solucion completa queda para el final.
                          </p>
                          <button
                            type="button"
                            onClick={() => onNavigate("editor")}
                            className="inline-flex items-center justify-center gap-2 border border-cyan-300/40 bg-cyan-300 px-4 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-cyan-200"
                          >
                            <Code2 className="h-4 w-4" />
                            Abrir editor
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </article>
        </section>
      </div>
    </section>
  );
}

function PracticeArena({
  completedExercises,
  onComplete,
}: {
  completedExercises: string[];
  onComplete: (exercise: PracticeExercise) => void;
}) {
  const [exerciseId, setExerciseId] = useState(practiceExercises[0].id);
  const [revealLevel, setRevealLevel] = useState(2);
  const [activeStep, setActiveStep] = useState(0);
  const [difficultyFilter, setDifficultyFilter] = useState<"Todos" | PracticeExercise["difficulty"]>("Todos");
  const [moduleFilter, setModuleFilter] = useState("todos");
  const [search, setSearch] = useState("");
  const exercise = practiceExercises.find((item) => item.id === exerciseId) ?? practiceExercises[0];
  const filteredExercises = practiceExercises.filter((item) => {
    const matchesDifficulty = difficultyFilter === "Todos" || item.difficulty === difficultyFilter;
    const matchesModule = moduleFilter === "todos" || item.moduleId === moduleFilter;
    const query = search.trim().toLowerCase();
    const matchesSearch =
      !query ||
      item.title.toLowerCase().includes(query) ||
      item.statement.toLowerCase().includes(query) ||
      item.structures.join(" ").toLowerCase().includes(query);
    return matchesDifficulty && matchesModule && matchesSearch;
  });
  const sections = [
    ["1. Enunciado", exercise.statement],
    ["2. Explicacion del problema", exercise.explanation],
    ["3. Como pensar el problema", exercise.thinking],
    ["4. Estructuras recomendadas", exercise.structures],
    ["5. Errores comunes", exercise.commonMistakes],
    ["6. Solucion paso a paso", exercise.steps],
    ["7. Solucion en Java", exercise.solution],
    ["8. Explicacion linea por linea", exercise.lineByLine],
  ] as const;

  function changeExercise(nextId: string) {
    setExerciseId(nextId);
    setRevealLevel(2);
    setActiveStep(0);
  }

  function revealNextStep() {
    const next = Math.min(sections.length, revealLevel + 1);
    setRevealLevel(next);
    setActiveStep(Math.min(next - 1, sections.length - 1));
  }

  return (
    <section className="grid gap-4 xl:grid-cols-[360px_1fr]">
      <aside className="border border-white/10 bg-zinc-950/70 p-4 backdrop-blur">
        <div className="mb-4 flex items-center gap-2">
          <ListChecks className="h-5 w-5 text-amber-300" />
          <h2 className="text-lg font-semibold text-white">Modo practica</h2>
        </div>
        <div className="mb-4 grid gap-2">
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Buscar reto, tema o estructura"
            className="w-full border border-white/10 bg-black/40 p-3 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-amber-300"
          />
          <div className="grid grid-cols-2 gap-2">
            <select
              value={difficultyFilter}
              onChange={(event) => setDifficultyFilter(event.target.value as "Todos" | PracticeExercise["difficulty"])}
              className="border border-white/10 bg-black/40 p-3 text-sm text-white outline-none transition focus:border-amber-300"
            >
              <option>Todos</option>
              <option>Basico</option>
              <option>Intermedio</option>
              <option>Avanzado</option>
            </select>
            <select
              value={moduleFilter}
              onChange={(event) => setModuleFilter(event.target.value)}
              className="border border-white/10 bg-black/40 p-3 text-sm text-white outline-none transition focus:border-amber-300"
            >
              <option value="todos">Modulos</option>
              {courseModules.map((module) => (
                <option key={module.id} value={module.id}>
                  {module.shortTitle}
                </option>
              ))}
            </select>
          </div>
          <p className="text-xs text-zinc-500">{filteredExercises.length} ejercicios encontrados</p>
        </div>
        <div className="space-y-2">
          {filteredExercises.map((item) => {
            const completed = completedExercises.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => changeExercise(item.id)}
                className={`w-full border p-3 text-left transition ${
                  exercise.id === item.id
                    ? "border-amber-300/50 bg-amber-300/10"
                    : "border-white/10 bg-white/[0.03] hover:border-white/30"
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold text-white">{item.title}</p>
                    <p className="mt-1 text-xs text-zinc-500">
                      {item.difficulty} - {item.xp} XP
                    </p>
                  </div>
                  {completed ? <CheckCircle2 className="h-5 w-5 text-lime-300" /> : <Lock className="h-4 w-4 text-zinc-500" />}
                </div>
              </button>
            );
          })}
          {filteredExercises.length === 0 && (
            <div className="border border-white/10 bg-white/[0.03] p-4 text-sm text-zinc-400">
              No hay retos con esos filtros. Prueba otro modulo o dificultad.
            </div>
          )}
        </div>
      </aside>

      <article className="border border-white/10 bg-black/45 p-5 backdrop-blur">
        <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="text-sm font-semibold text-amber-300">{exercise.difficulty} - {exercise.xp} XP</p>
            <h2 className="mt-1 text-2xl font-semibold text-white">{exercise.title}</h2>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-zinc-400">
              Las pistas aparecen en capas para entrenar razonamiento antes de mirar el codigo final.
            </p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={revealNextStep}
              className="inline-flex items-center justify-center gap-2 border border-cyan-300/40 bg-cyan-300 px-3 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-cyan-200"
            >
              <Lightbulb className="h-4 w-4" />
              Siguiente pista
            </button>
            <button
              type="button"
              onClick={() => onComplete(exercise)}
              className="inline-flex items-center justify-center gap-2 border border-lime-300/40 bg-lime-300 px-3 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-lime-200"
            >
              <Award className="h-4 w-4" />
              Completar
            </button>
          </div>
        </div>

        <div className="mt-5 grid gap-4 xl:grid-cols-[260px_1fr]">
          <div className="border border-white/10 bg-zinc-950/70 p-3">
            {sections.map(([title], index) => {
              const revealed = index < revealLevel;
              return (
                <button
                  key={title}
                  type="button"
                  onClick={() => revealed && setActiveStep(index)}
                  className={`mb-2 flex min-h-14 w-full items-center gap-3 border p-3 text-left transition ${
                    activeStep === index
                      ? "border-amber-300/50 bg-amber-300/10"
                      : revealed
                        ? "border-white/10 bg-white/[0.03] hover:border-white/30"
                        : "border-white/5 bg-white/[0.01] text-zinc-600"
                  }`}
                >
                  <span className="flex h-7 w-7 flex-none items-center justify-center border border-white/10 text-xs">
                    {revealed ? index + 1 : <Lock className="h-3.5 w-3.5" />}
                  </span>
                  <span className="text-sm">{title.replace(/^\d+\.\s*/, "")}</span>
                </button>
              );
            })}
          </div>

          <section className="min-h-[460px] border border-white/10 bg-zinc-950/70 p-5">
            {(() => {
              const [title, content] = sections[activeStep];
              const revealed = activeStep < revealLevel;

              return (
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${exercise.id}-${activeStep}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.18 }}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="text-xs font-semibold uppercase text-zinc-500">Capa {activeStep + 1} de {sections.length}</p>
                        <h3 className="mt-1 text-xl font-semibold text-white">{title}</h3>
                      </div>
                      {!revealed && <Lock className="h-5 w-5 text-zinc-600" />}
                    </div>

                    {revealed ? (
                      typeof content === "string" ? (
                        title.includes("Java") ? (
                          <CodeBlock title="Codigo" code={content} />
                        ) : (
                          <p className="mt-5 text-lg leading-8 text-zinc-200">{content}</p>
                        )
                      ) : (
                        <ul className="mt-5 grid gap-3 md:grid-cols-2">
                          {content.map((item) => (
                            <li key={item} className="flex gap-3 border border-white/10 bg-white/[0.03] p-4 text-sm leading-6 text-zinc-300">
                              <span className="mt-2 h-1.5 w-1.5 flex-none bg-amber-300" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      )
                    ) : (
                      <div className="mt-5 border border-white/10 bg-white/[0.03] p-5">
                        <p className="text-sm leading-6 text-zinc-500">
                          Esta capa esta bloqueada para que intentes razonar primero. Usa el boton de siguiente pista cuando ya puedas explicar la capa anterior.
                        </p>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              );
            })()}
          </section>
        </div>
      </article>
    </section>
  );
}

function ThinkingLikeProgrammer({ onNavigate }: { onNavigate: (view: View) => void }) {
  return (
    <div className="space-y-5">
      <section className="grid overflow-hidden border border-white/10 bg-black/45 backdrop-blur lg:grid-cols-[0.9fr_1.1fr]">
        <div className="relative min-h-[320px]">
          <Image
            src="/visuals/logic-map.svg"
            alt="Mapa visual de pensamiento algoritmico con nodos de entrada proceso decision y salida"
            fill
            unoptimized
            className="object-cover"
          />
        </div>
        <div className="p-5 sm:p-8">
          <p className="text-sm font-semibold uppercase text-lime-300">Seccion especial</p>
          <h2 className="mt-2 text-3xl font-semibold text-white">Como piensa un programador</h2>
          <p className="mt-4 leading-7 text-zinc-300">
            Cuando un estudiante sabe sintaxis pero se bloquea, casi siempre falta una rutina para pensar. Esta seccion entrena esa rutina: leer, separar, probar a mano, elegir estructura y recien entonces codificar.
          </p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {thinkingFramework.map((item) => (
              <div key={item.title} className="border border-white/10 bg-white/[0.03] p-4">
                <h3 className="font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-zinc-400">{item.body}</p>
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={() => onNavigate("practica")}
            className="mt-5 inline-flex items-center justify-center gap-2 border border-lime-300/40 bg-lime-300 px-4 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-lime-200"
          >
            <Brain className="h-4 w-4" />
            Practicar este metodo
          </button>
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        {[
          {
            title: "Caso estudiante 1",
            body: "Entiende if y else, pero no sabe ordenar rangos. Solucion mental: escribir casos limite antes del codigo: 17, 18, 59, 60.",
          },
          {
            title: "Caso estudiante 2",
            body: "Sabe for, pero no reconoce acumuladores. Solucion mental: preguntar que valor debe recordar despues de muchas vueltas.",
          },
          {
            title: "Caso estudiante 3",
            body: "Memoriza Scanner, pero se pierde con arrays. Solucion mental: dibujar indices como posiciones: 0, 1, 2, ..., length - 1.",
          },
        ].map((item) => (
          <article key={item.title} className="border border-white/10 bg-zinc-950/70 p-5">
            <h3 className="font-semibold text-white">{item.title}</h3>
            <p className="mt-3 text-sm leading-6 text-zinc-300">{item.body}</p>
          </article>
        ))}
      </section>

      <section className="border border-white/10 bg-zinc-950/70 p-5">
        <h2 className="text-xl font-semibold text-white">Rutina anti-bloqueo</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-5">
          {["Leer", "Subrayar", "Probar", "Elegir", "Codificar"].map((step, index) => (
            <div key={step} className="border border-white/10 bg-white/[0.03] p-4">
              <span className="text-sm font-bold text-cyan-300">0{index + 1}</span>
              <h3 className="mt-2 font-semibold text-white">{step}</h3>
              <p className="mt-2 text-sm text-zinc-400">
                {
                  [
                    "Lee el problema completo sin tocar el editor.",
                    "Marca entradas, salidas y palabras de control.",
                    "Resuelve un ejemplo pequeno a mano.",
                    "Decide si usas if, for, while, array o metodo.",
                    "Traduce cada paso, no todo de golpe.",
                  ][index]
                }
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="border border-white/10 bg-zinc-950/70 p-5">
        <h2 className="text-xl font-semibold text-white">Mapa para decidir estructuras</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-5">
          {[
            ["if / else", "Hay una decision, regla, rango o validacion.", "Si la nota >= 3, aprueba."],
            ["for", "Sabes cuantas vueltas o recorres indices.", "Leer 20 notas o recorrer un array."],
            ["while", "Repites hasta que ocurra algo.", "Pedir clave hasta que sea correcta."],
            ["arrays/listas", "Hay varios datos del mismo tipo.", "Notas, ventas, edades, productos."],
            ["metodos", "Un paso tiene nombre propio o se reutiliza.", "calcularPromedio, esPrimo, validarEdad."],
          ].map(([title, when, example]) => (
            <div key={title} className="border border-white/10 bg-white/[0.03] p-4">
              <h3 className="font-semibold text-cyan-100">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-zinc-300">{when}</p>
              <p className="mt-3 border-l-2 border-lime-300 pl-3 text-xs leading-5 text-zinc-500">{example}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function AchievementPanel({ xp }: { xp: number }) {
  return (
    <section className="border border-white/10 bg-zinc-950/70 p-4">
      <div className="mb-4 flex items-center gap-2">
        <Medal className="h-5 w-5 text-amber-300" />
        <h2 className="font-semibold text-white">Logros</h2>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {achievements.map((achievement) => {
          const unlocked = xp >= achievement.xpRequired;
          return (
            <div
              key={achievement.id}
              className={`border p-4 ${
                unlocked ? "border-amber-300/30 bg-amber-300/10" : "border-white/10 bg-white/[0.03]"
              }`}
            >
              <div className="flex items-center gap-2">
                {unlocked ? <Trophy className="h-5 w-5 text-amber-300" /> : <Lock className="h-5 w-5 text-zinc-500" />}
                <h3 className="font-semibold text-white">{achievement.name}</h3>
              </div>
              <p className="mt-2 text-sm leading-6 text-zinc-400">{achievement.description}</p>
              <p className="mt-3 text-xs text-zinc-500">{achievement.xpRequired} XP requeridos</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function RankingPanel({ currentXp, currentStreak }: { currentXp: number; currentStreak: number }) {
  const rows = leaderboard
    .map((row) => (row.name === "Tu progreso" ? { ...row, xp: currentXp, streak: currentStreak } : row))
    .sort((a, b) => b.xp - a.xp);

  return (
    <section className="border border-white/10 bg-zinc-950/70 p-4">
      <div className="mb-4 flex items-center gap-2">
        <Trophy className="h-5 w-5 text-lime-300" />
        <h2 className="font-semibold text-white">Ranking semanal</h2>
      </div>
      <div className="space-y-2">
        {rows.map((row, index) => (
          <div
            key={row.name}
            className={`grid grid-cols-[40px_1fr_auto] items-center gap-3 border p-3 ${
              row.name === "Tu progreso" ? "border-lime-300/40 bg-lime-300/10" : "border-white/10 bg-white/[0.03]"
            }`}
          >
            <span className="text-sm font-bold text-zinc-500">#{index + 1}</span>
            <div>
              <p className="font-semibold text-white">{row.name}</p>
              <p className="text-xs text-zinc-500">{row.streak} dias de racha</p>
            </div>
            <p className="font-mono text-sm text-cyan-200">{row.xp} XP</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Metric({
  icon: Icon,
  label,
  value,
  accent,
}: {
  icon: typeof Star;
  label: string;
  value: string;
  accent: string;
}) {
  return (
    <div className="border border-white/10 bg-white/[0.04] px-3 py-2">
      <div className="flex items-center gap-2">
        <Icon className={`h-4 w-4 ${accent}`} />
        <span className="text-xs text-zinc-500">{label}</span>
      </div>
      <p className="mt-1 truncate font-mono text-sm font-semibold text-white sm:text-base">{value}</p>
    </div>
  );
}

function StatBlock({ label, value, detail }: { label: string; value: string; detail: string }) {
  return (
    <div className="border border-white/10 bg-white/[0.04] p-4">
      <p className="text-xs font-semibold uppercase text-zinc-500">{label}</p>
      <p className="mt-1 font-mono text-2xl font-semibold text-white">{value}</p>
      <p className="mt-1 text-sm text-zinc-400">{detail}</p>
    </div>
  );
}

function ProgressBar({ value, max, label }: { value: number; max: number; label: string }) {
  const percent = Math.min(100, Math.round((value / max) * 100));
  return (
    <div>
      <div className="mb-1 flex justify-between text-xs text-zinc-500">
        <span>{label}</span>
        <span>{value}/{max} XP</span>
      </div>
      <div className="h-2 border border-white/10 bg-white/[0.04]">
        <div className="h-full bg-[linear-gradient(90deg,#69db7c,#66d9e8,#ffd43b)] transition-all duration-500" style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}

function InfoList({
  title,
  items,
  accent,
  ordered = false,
}: {
  title: string;
  items: string[];
  accent: string;
  ordered?: boolean;
}) {
  return (
    <div className="border border-white/10 bg-white/[0.03] p-4">
      <p className={`mb-3 text-sm font-semibold ${accent}`}>{title}</p>
      <ol className="space-y-2 text-sm leading-6 text-zinc-300">
        {items.map((item, index) => (
          <li key={item} className="flex gap-2">
            <span className={`mt-0.5 flex h-6 w-6 flex-none items-center justify-center border border-white/10 text-xs ${accent}`}>
              {ordered ? index + 1 : "•"}
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function ConceptCard({ title, body }: { title: string; body: string }) {
  return (
    <div className="border border-white/10 bg-white/[0.03] p-4">
      <p className="text-sm font-semibold text-white">{title}</p>
      <p className="mt-2 text-sm leading-6 text-zinc-400">{body}</p>
    </div>
  );
}

function CodeBlock({ title, code }: { title: string; code: string }) {
  return (
    <div className="mt-3 border border-white/10 bg-black/50">
      <div className="border-b border-white/10 bg-zinc-950 px-3 py-2 text-xs font-semibold uppercase text-zinc-500">
        {title}
      </div>
      <pre className="overflow-auto p-3 font-mono text-xs leading-6 text-cyan-100">{code}</pre>
    </div>
  );
}

function playSoftSound() {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  const context = new AudioContextClass();
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  oscillator.frequency.value = 660;
  gain.gain.value = 0.03;
  oscillator.connect(gain);
  gain.connect(context.destination);
  oscillator.start();
  oscillator.stop(context.currentTime + 0.08);
}

declare global {
  interface Window {
    webkitAudioContext?: typeof AudioContext;
  }
}
