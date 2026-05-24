# JavaMente Academy

Plataforma web moderna e interactiva para aprender Java desde cero hasta nivel intermedio-avanzado, con foco especial en estudiantes universitarios que entienden sintaxis pero se bloquean al organizar la logica.

## Stack

- Next.js 16 App Router
- React 19
- Tailwind CSS 4
- Framer Motion
- Monaco Editor
- Lucide React
- Firebase opcional para Google Login y Firestore
- Backend Node mediante Route Handlers de Next.js

## Funcionalidades

- Dashboard visual con XP, niveles, racha, progreso y ranking.
- Curso modular completo: programacion, Java base, condicionales, bucles, metodos, arrays, strings, POO completa, colecciones, algoritmos, mini proyectos y Java avanzado.
- Modulo grande de logica y resolucion de problemas.
- Modo practica con ejercicios universitarios por capas:
  1. Enunciado
  2. Explicacion
  3. Como pensar
  4. Estructuras
  5. Errores comunes
  6. Paso a paso
  7. Solucion Java
  8. Explicacion linea por linea
- Editor Java con Monaco, consola, entrada stdin y comparacion de salida esperada.
- Analizador educativo de errores comunes:
  - punto y coma faltante
  - llaves incorrectas
  - Scanner sin import
  - tipos incompatibles
  - variables no declaradas
  - bucles infinitos probables
  - malas practicas de nombres
- Tutor IA educativo local que da pistas antes de mostrar soluciones.
- Progreso guardado en `localStorage`.
- Assets visuales generativos en `public/visuals`.
- Capa opcional preparada para Firebase y Google Login.

## Instalacion

```bash
npm install
npm run dev
```

Abre `http://localhost:3000`.

## Scripts

```bash
npm run dev        # entorno local
npm run build      # build de produccion
npm run start      # servir build
npm run lint       # revisar ESLint
npm run typecheck  # revisar TypeScript
```

## Editor y ejecucion Java real

El editor tiene tres modos, en este orden:

1. Judge0 online si `JUDGE0_API_URL` esta configurado.
2. JDK local si `ENABLE_LOCAL_JAVA_RUNNER=true`.
3. Simulacion educativa si no hay runner activo.

### Opcion recomendada para deploy: Judge0

Configura estas variables:

```bash
JUDGE0_API_URL=https://judge0-ce.p.rapidapi.com
JUDGE0_API_KEY=tu_api_key_si_aplica
JUDGE0_API_HOST=judge0-ce.p.rapidapi.com
JUDGE0_JAVA_LANGUAGE_ID=62
```

El endpoint usado es `POST /submissions?base64_encoded=false&wait=true` con `language_id` de Java. Si usas una instancia self-hosted de Judge0, normalmente basta con `JUDGE0_API_URL`.

### Opcion local: JDK

Para compilar y ejecutar Java localmente:

1. Instala un JDK.
2. Copia `.env.example` a `.env.local`.
3. Cambia:

```bash
ENABLE_LOCAL_JAVA_RUNNER=true
```

El runner local escribe un `Main.java` temporal, ejecuta `javac` y luego `java Main` con tiempo limite. No actives esto en una plataforma publica sin sandbox.

## Firebase opcional

La app funciona sin Firebase. Para guardar progreso real por usuario:

1. Crea un proyecto Firebase.
2. Habilita Authentication con Google.
3. Habilita Firestore.
4. Copia `.env.example` a `.env.local`.
5. Completa las variables `NEXT_PUBLIC_FIREBASE_*`.
6. Usa las funciones exportadas en `src/lib/firebaseClient.ts` para conectar el flujo de login y guardado remoto.

## Deploy en Vercel

```bash
npm run build
```

Luego puedes desplegar con Vercel:

```bash
npm i -g vercel
vercel
```

Variables recomendadas en Vercel:

- `ENABLE_LOCAL_JAVA_RUNNER=false`
- `JUDGE0_API_URL` y credenciales Judge0 si quieres ejecucion real online
- Variables `NEXT_PUBLIC_FIREBASE_*` solo si usaras Firebase.

## Deploy en GitHub Pages

Next.js con Route Handlers requiere runtime Node para tutor y ejecucion. Para GitHub Pages puedes exportar una version estatica informativa, pero perderias `/api/tutor` y `/api/java/run`. Para conservar la experiencia completa usa Vercel o Netlify con funciones serverless.

## Deploy en Netlify

La app es compatible con Netlify usando el adaptador de Next.js. Configura las mismas variables de entorno que en Vercel, especialmente Judge0 si necesitas ejecucion real de Java en produccion.

## Estructura

```text
src/
  app/
    api/
      java/run/route.ts   # analisis y runner Java opcional
      tutor/route.ts      # tutor educativo local
    globals.css
    layout.tsx
    page.tsx
  components/
    AcademyApp.tsx
    CodeLab.tsx
    TutorPanel.tsx
  data/
    course.ts             # modulos, lecciones, ejercicios, logros
  lib/
    firebaseClient.ts
    javaAnalyzer.ts
public/
  visuals/
    academy-hero.svg
    logic-map.svg
    mentor-guide.svg
```

## Como ampliar el curso

Edita `src/data/course.ts`:

- Agrega lecciones dentro de `courseModules`.
- Agrega ejercicios dentro de `practiceExercises`.
- Cada ejercicio ya tiene la estructura pedagogica completa para que aparezca automaticamente en practica, editor y tutor.
