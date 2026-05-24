import { mkdir, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawn } from "node:child_process";
import { analyzeJavaCode } from "@/lib/javaAnalyzer";

export const runtime = "nodejs";

type RunRequest = {
  code?: string;
  exerciseId?: string;
  input?: string;
};

export async function POST(request: Request) {
  const body = (await request.json()) as RunRequest;
  const code = body.code ?? "";
  const analysis = analyzeJavaCode(code, body.exerciseId);

  const judge0Url = process.env.JUDGE0_API_URL;
  if (judge0Url) {
    try {
      const result = await runWithJudge0(judge0Url, code, body.input ?? "");
      return Response.json({
        mode: "judge0-java",
        analysis,
        ...result,
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Judge0 no respondio.";
      return Response.json({
        mode: "judge0-unavailable",
        analysis,
        stdout: analysis.simulatedOutput,
        stderr: `${message}\n\nUse JUDGE0_API_URL/JUDGE0_API_KEY o ENABLE_LOCAL_JAVA_RUNNER=true para ejecucion real.`,
      });
    }
  }

  const localRunnerEnabled = process.env.ENABLE_LOCAL_JAVA_RUNNER === "true";

  if (!localRunnerEnabled) {
    return Response.json({
      mode: "safe-simulation",
      analysis,
      stdout: analysis.simulatedOutput,
      stderr:
        "Modo simulacion: configura Judge0 o activa el runner local con JDK para compilar y ejecutar Java real.",
    });
  }

  try {
    const result = await compileAndRunJava(code, body.input ?? "");
    return Response.json({
      mode: "local-jdk",
      analysis,
      ...result,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "No se pudo ejecutar Java.";
    return Response.json(
      {
        mode: "local-jdk",
        analysis,
        stdout: "",
        stderr: explainCompilerError(message),
      },
      { status: 200 },
    );
  }
}

async function runWithJudge0(baseUrl: string, code: string, input: string) {
  const endpoint = new URL("/submissions", baseUrl.endsWith("/") ? baseUrl : `${baseUrl}/`);
  endpoint.searchParams.set("base64_encoded", "false");
  endpoint.searchParams.set("wait", "true");

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  if (process.env.JUDGE0_API_KEY) {
    headers["X-RapidAPI-Key"] = process.env.JUDGE0_API_KEY;
  }
  if (process.env.JUDGE0_API_HOST) {
    headers["X-RapidAPI-Host"] = process.env.JUDGE0_API_HOST;
  }

  const response = await fetch(endpoint, {
    method: "POST",
    headers,
    body: JSON.stringify({
      language_id: Number(process.env.JUDGE0_JAVA_LANGUAGE_ID ?? 62),
      source_code: code,
      stdin: input,
    }),
  });

  if (!response.ok) {
    throw new Error(`Judge0 respondio ${response.status}: ${await response.text()}`);
  }

  const result = (await response.json()) as {
    stdout?: string | null;
    stderr?: string | null;
    compile_output?: string | null;
    message?: string | null;
    status?: { id: number; description: string };
    time?: string;
    memory?: number;
  };

  const errorText =
    result.compile_output ?? result.stderr ?? result.message ?? (result.status?.id === 3 ? "" : result.status?.description) ?? "";

  return {
    stdout: result.stdout ?? "",
    stderr: errorText ? explainCompilerError(errorText) : "",
    exitCode: result.status?.id,
    statusDescription: result.status?.description ?? "Sin estado",
    time: result.time,
    memory: result.memory,
  };
}

async function compileAndRunJava(code: string, input: string) {
  const dir = join(tmpdir(), `javamente-${Date.now()}-${Math.random().toString(16).slice(2)}`);
  await mkdir(dir, { recursive: true });

  try {
    const sourcePath = join(dir, "Main.java");
    await writeFile(sourcePath, code, "utf8");

    const compile = await runProcess("javac", ["Main.java"], dir, "", 6000);
    if (compile.code !== 0) {
      throw new Error(compile.stderr || compile.stdout || "Error de compilacion.");
    }

    const execute = await runProcess("java", ["Main"], dir, input, 5000);
    return {
      stdout: execute.stdout,
      stderr: execute.stderr,
      exitCode: execute.code,
    };
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
}

function runProcess(
  command: string,
  args: string[],
  cwd: string,
  input: string,
  timeoutMs: number,
) {
  return new Promise<{ code: number | null; stdout: string; stderr: string }>((resolve, reject) => {
    const child = spawn(command, args, { cwd, shell: false });
    let stdout = "";
    let stderr = "";

    const timer = setTimeout(() => {
      child.kill("SIGKILL");
      reject(new Error("Tiempo limite superado. Revisa si tienes un bucle infinito."));
    }, timeoutMs);

    child.stdout.on("data", (chunk: Buffer) => {
      stdout += chunk.toString("utf8");
    });

    child.stderr.on("data", (chunk: Buffer) => {
      stderr += chunk.toString("utf8");
    });

    child.on("error", (error) => {
      clearTimeout(timer);
      reject(error);
    });

    child.on("close", (code) => {
      clearTimeout(timer);
      resolve({ code, stdout, stderr });
    });

    if (input) {
      child.stdin.write(input);
      if (!input.endsWith("\n")) child.stdin.write("\n");
    }
    child.stdin.end();
  });
}

function explainCompilerError(error: string) {
  const lower = error.toLowerCase();
  if (lower.includes("cannot find symbol")) {
    return `${error}\n\nExplicacion: Java no reconoce un nombre. Revisa variables mal escritas, imports faltantes o metodos que no existen.`;
  }
  if (lower.includes("';' expected")) {
    return `${error}\n\nExplicacion: falta un punto y coma al final de una instruccion.`;
  }
  if (lower.includes("reached end of file")) {
    return `${error}\n\nExplicacion: probablemente falta cerrar una llave }.`;
  }
  if (lower.includes("incompatible types")) {
    return `${error}\n\nExplicacion: estas intentando guardar un valor en un tipo que no corresponde.`;
  }
  return `${error}\n\nExplicacion: lee la primera linea del error, corrige esa causa y vuelve a compilar.`;
}
