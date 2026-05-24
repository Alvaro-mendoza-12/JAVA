export type CourseModule = {
  id: string;
  title: string;
  shortTitle: string;
  level: string;
  xp: number;
  focus: string;
  duration: string;
  accent: string;
  summary: string;
  mentorNote: string;
  lessons: Lesson[];
};

export type Lesson = {
  title: string;
  goal: string;
  plainExplanation: string;
  technicalExplanation?: string;
  analogy?: string;
  visualExample?: string;
  realCase?: string;
  whatNotToDo?: string[];
  guidedExerciseId?: string;
  freePractice?: string[];
  miniChallenges?: string[];
  mentalModel: string[];
  steps: string[];
  pitfalls: string[];
  pseudocode: string;
  javaSnippet: string;
};

export type PracticeExercise = {
  id: string;
  title: string;
  difficulty: "Basico" | "Intermedio" | "Avanzado";
  moduleId: string;
  xp: number;
  statement: string;
  explanation: string;
  thinking: string[];
  structures: string[];
  commonMistakes: string[];
  steps: string[];
  pseudocode: string;
  solution: string;
  lineByLine: string[];
  starterCode: string;
  expectedOutput: string;
  defaultInput?: string;
  expectedStdout?: string;
  tags?: string[];
};

export type Achievement = {
  id: string;
  name: string;
  description: string;
  xpRequired: number;
};

const baseCourseModules: CourseModule[] = [
  {
    id: "intro-programacion",
    title: "Introduccion a la programacion",
    shortTitle: "Programacion",
    level: "Nivel 1",
    xp: 240,
    focus: "Pensamiento computacional",
    duration: "4 lecciones",
    accent: "#38d9a9",
    summary:
      "Aprende que significa programar, como piensa una computadora y como convertir un enunciado en pasos pequenos.",
    mentorNote:
      "Aqui no corremos. Primero aprendemos a leer problemas como si fueran mapas: datos de entrada, decisiones, proceso y salida.",
    lessons: [
      {
        title: "Que es programar sin misterio",
        goal: "Entender que programar es dar instrucciones precisas en orden.",
        plainExplanation:
          "Programar no es memorizar comandos. Programar es explicar una solucion tan claramente que una computadora, que no adivina nada, pueda repetirla sin confundirse.",
        mentalModel: [
          "Un humano entiende contexto; una computadora solo sigue instrucciones.",
          "Si un paso esta incompleto, la computadora no lo corrige por intuicion.",
          "Un algoritmo es una receta: entrada, transformacion y salida.",
        ],
        steps: [
          "Lee que quiere resolver el problema.",
          "Marca los datos que recibes.",
          "Define que resultado debe salir.",
          "Escribe pasos en lenguaje humano antes de pensar en Java.",
        ],
        pitfalls: [
          "Abrir el editor antes de entender el enunciado.",
          "Creer que saber sintaxis equivale a saber resolver.",
          "Intentar resolver todo en una sola linea mental.",
        ],
        pseudocode: `leer datos
entender objetivo
dividir en pasos
probar con un ejemplo pequeno
traducir a codigo`,
        javaSnippet: `// Antes de escribir codigo, escribe el plan:
// 1. Leer edad
// 2. Si edad >= 18, mostrar "Mayor de edad"
// 3. Si no, mostrar "Menor de edad"`,
      },
      {
        title: "Como piensa una computadora",
        goal: "Diferenciar pensamiento humano de ejecucion secuencial.",
        plainExplanation:
          "La computadora ejecuta de arriba hacia abajo. No sabe cual era tu intencion. Si escribes una condicion mal, obedecera esa condicion mal escrita.",
        mentalModel: [
          "Memoria: cajas con nombre donde guardas valores.",
          "CPU: ejecuta una instruccion a la vez.",
          "Flujo: decide si salta, repite o continua.",
        ],
        steps: [
          "Imagina que cada variable es una caja.",
          "Actualiza mentalmente la caja cada vez que el codigo cambia su valor.",
          "Lee condiciones como preguntas de si/no.",
          "Dibuja flechas para representar saltos y repeticiones.",
        ],
        pitfalls: [
          "Pensar que una variable recuerda valores anteriores por magia.",
          "Olvidar que el orden de las lineas cambia el resultado.",
          "No probar valores extremos como 0, negativos o iguales al limite.",
        ],
        pseudocode: `caja total = 0
leer precio
total = total + precio
mostrar total`,
        javaSnippet: `int total = 0;
int precio = 1500;
total = total + precio;
System.out.println(total);`,
      },
      {
        title: "Interpretar ejercicios universitarios",
        goal: "Extraer entradas, procesos, decisiones y salidas.",
        plainExplanation:
          "Un enunciado casi siempre esconde cuatro piezas: que datos entran, que condiciones importan, que calculo se hace y que se debe mostrar.",
        mentalModel: [
          "Entrada: lo que el usuario o el problema te da.",
          "Proceso: calculos, comparaciones o repeticiones.",
          "Salida: el mensaje o valor final.",
          "Restricciones: limites que cambian la solucion.",
        ],
        steps: [
          "Subraya verbos: calcular, leer, determinar, mostrar.",
          "Encierra datos: notas, edades, numeros, salarios.",
          "Busca palabras de decision: si, mayor, menor, entre, al menos.",
          "Busca palabras de repeticion: por cada, mientras, hasta.",
        ],
        pitfalls: [
          "Copiar el enunciado como codigo sin resumirlo.",
          "Ignorar palabras como 'inclusive' o 'exactamente'.",
          "No escribir casos de prueba antes de programar.",
        ],
        pseudocode: `entrada: nota1, nota2, nota3
proceso: promedio = (nota1 + nota2 + nota3) / 3
decision: promedio >= 3.0
salida: aprobado o reprobado`,
        javaSnippet: `double promedio = (nota1 + nota2 + nota3) / 3;
if (promedio >= 3.0) {
  System.out.println("Aprobado");
} else {
  System.out.println("Reprobado");
}`,
      },
      {
        title: "Dividir problemas sin bloquearse",
        goal: "Usar una rutina repetible para problemas nuevos.",
        plainExplanation:
          "Cuando un ejercicio parece grande, no lo atacas completo. Lo partes en mini preguntas: que se, que debo obtener, que regla une ambas cosas.",
        mentalModel: [
          "Problema grande = varias preguntas pequenas.",
          "Cada pregunta pequena puede convertirse en una variable, condicion, bucle o metodo.",
          "Si puedes resolverlo con lapiz, luego puedes pasarlo a Java.",
        ],
        steps: [
          "Escribe un ejemplo concreto con numeros pequenos.",
          "Resuelve el ejemplo a mano.",
          "Anota los pasos exactos que hiciste.",
          "Solo despues traduce cada paso a Java.",
        ],
        pitfalls: [
          "Pensar que bloquearse significa no servir para programar.",
          "Buscar la solucion completa antes de entender el primer paso.",
          "No separar calculo de impresion de resultados.",
        ],
        pseudocode: `tomar ejemplo pequeno
resolver a mano
convertir cada movimiento en paso
probar el algoritmo con otro ejemplo`,
        javaSnippet: `// Si no puedes explicar el paso en una frase,
// aun no estas listo para codificar ese paso.`,
      },
    ],
  },
  {
    id: "java-base",
    title: "Introduccion a Java",
    shortTitle: "Java base",
    level: "Nivel 2",
    xp: 320,
    focus: "Sintaxis esencial",
    duration: "5 lecciones",
    accent: "#4dabf7",
    summary:
      "Conoce Java, la JVM, variables, tipos de datos, Scanner y la estructura minima de un programa.",
    mentorNote:
      "Java parece ceremonioso al inicio. Lo importante es identificar que partes son estructura fija y que partes representan tu solucion.",
    lessons: [
      {
        title: "Que es Java y para que sirve",
        goal: "Comprender el rol de Java y la JVM.",
        plainExplanation:
          "Java es un lenguaje compilado a bytecode. Ese bytecode corre sobre la JVM, una maquina virtual que permite ejecutar el mismo programa en diferentes sistemas.",
        mentalModel: [
          "Tu escribes .java.",
          "El compilador crea .class.",
          "La JVM ejecuta el bytecode.",
        ],
        steps: [
          "Escribes el codigo fuente.",
          "Compilas con javac.",
          "Ejecutas con java.",
          "Corriges errores de compilacion antes de revisar logica.",
        ],
        pitfalls: [
          "Confundir error de compilacion con error de logica.",
          "Olvidar que el nombre de una clase publica debe coincidir con el archivo.",
          "No leer la primera linea del error.",
        ],
        pseudocode: `archivo Main.java
compilar: javac Main.java
ejecutar: java Main`,
        javaSnippet: `public class Main {
  public static void main(String[] args) {
    System.out.println("Hola Java");
  }
}`,
      },
      {
        title: "Variables y tipos de datos",
        goal: "Guardar informacion con el tipo correcto.",
        plainExplanation:
          "Una variable es una caja con nombre. El tipo dice que clase de valor acepta: entero, decimal, texto, verdadero/falso.",
        mentalModel: [
          "int guarda enteros.",
          "double guarda decimales.",
          "String guarda texto.",
          "boolean guarda true o false.",
        ],
        steps: [
          "Elige un nombre que explique el dato.",
          "Elige el tipo segun el valor.",
          "Inicializa antes de usar.",
          "Cambia el valor solo si el problema lo pide.",
        ],
        pitfalls: [
          "Usar int para promedios con decimales.",
          "Llamar variables x, y, z cuando el problema tiene nombres claros.",
          "Usar una variable antes de asignarle valor.",
        ],
        pseudocode: `edad: entero
promedio: decimal
nombre: texto
aprobado: booleano`,
        javaSnippet: `int edad = 19;
double promedio = 4.2;
String nombre = "Laura";
boolean aprobado = promedio >= 3.0;`,
      },
      {
        title: "Entrada y salida con Scanner",
        goal: "Leer datos del usuario y mostrar resultados claros.",
        plainExplanation:
          "Scanner es una herramienta para leer desde teclado. El tipo de lectura debe coincidir con el tipo de variable donde guardas el dato.",
        mentalModel: [
          "nextInt lee enteros.",
          "nextDouble lee decimales.",
          "nextLine lee texto completo.",
          "System.out.println muestra una salida.",
        ],
        steps: [
          "Importa java.util.Scanner.",
          "Crea un Scanner conectado a System.in.",
          "Pide el dato con un mensaje claro.",
          "Lee el dato con el metodo correcto.",
        ],
        pitfalls: [
          "Olvidar import java.util.Scanner.",
          "Usar nextInt para leer un nombre.",
          "Mezclar nextInt y nextLine sin consumir el salto de linea.",
        ],
        pseudocode: `pedir edad
leer edad
mostrar edad`,
        javaSnippet: `import java.util.Scanner;

public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    System.out.print("Edad: ");
    int edad = sc.nextInt();
    System.out.println("Tienes " + edad + " anos");
  }
}`,
      },
    ],
  },
  {
    id: "condicionales",
    title: "Condicionales",
    shortTitle: "If / switch",
    level: "Nivel 3",
    xp: 380,
    focus: "Decisiones",
    duration: "6 lecciones",
    accent: "#ffd43b",
    summary:
      "Aprende if, else, else if y switch con diagramas mentales, casos reales y errores comunes.",
    mentorNote:
      "Una condicion es una pregunta. Si no puedes formular la pregunta en espanol, el if suele salir torcido.",
    lessons: [
      {
        title: "if: una pregunta de si/no",
        goal: "Crear decisiones simples.",
        plainExplanation:
          "if ejecuta un bloque solo cuando una condicion es verdadera. La condicion debe responder true o false.",
        mentalModel: [
          "Pregunta: la edad es mayor o igual a 18?",
          "Si true: ejecuta bloque.",
          "Si false: lo salta.",
        ],
        steps: [
          "Identifica el limite o regla.",
          "Convierte la regla en comparacion.",
          "Escribe que pasa si se cumple.",
          "Prueba justo en el limite.",
        ],
        pitfalls: [
          "Usar = en vez de == para comparar.",
          "Olvidar llaves cuando hay varias lineas.",
          "No probar el caso igual al limite.",
        ],
        pseudocode: `si edad >= 18 entonces
  mostrar mayor de edad`,
        javaSnippet: `if (edad >= 18) {
  System.out.println("Mayor de edad");
}`,
      },
      {
        title: "else y else if",
        goal: "Controlar caminos alternativos.",
        plainExplanation:
          "else significa 'si no'. else if permite probar otra pregunta cuando la anterior fue falsa.",
        mentalModel: [
          "if: primera puerta.",
          "else if: segunda puerta si la primera no abre.",
          "else: camino final cuando ninguna condicion se cumplio.",
        ],
        steps: [
          "Ordena las condiciones de mas especifica a mas general.",
          "Evita repetir rangos cubiertos por una condicion anterior.",
          "Agrega un else para casos no esperados.",
        ],
        pitfalls: [
          "Escribir condiciones que se pisan.",
          "Poner primero una condicion demasiado general.",
          "Olvidar rangos intermedios.",
        ],
        pseudocode: `si nota >= 4.5: excelente
si no, si nota >= 3.0: aprobado
si no: reprobado`,
        javaSnippet: `if (nota >= 4.5) {
  System.out.println("Excelente");
} else if (nota >= 3.0) {
  System.out.println("Aprobado");
} else {
  System.out.println("Reprobado");
}`,
      },
      {
        title: "switch para opciones discretas",
        goal: "Usar switch cuando hay opciones exactas.",
        plainExplanation:
          "switch sirve cuando comparas un mismo valor contra opciones puntuales: menu 1, 2, 3 o dias de la semana.",
        mentalModel: [
          "Un valor entra al switch.",
          "Cada case es una etiqueta posible.",
          "default cubre lo que no coincide.",
        ],
        steps: [
          "Verifica que las opciones sean exactas.",
          "Escribe un case por opcion.",
          "Incluye default.",
          "Usa break cuando no quieras continuar al siguiente case.",
        ],
        pitfalls: [
          "Usar switch para rangos numericos.",
          "Olvidar break en versiones antiguas.",
          "No incluir default.",
        ],
        pseudocode: `segun opcion:
  1 -> sumar
  2 -> restar
  otro -> opcion invalida`,
        javaSnippet: `switch (opcion) {
  case 1 -> System.out.println("Sumar");
  case 2 -> System.out.println("Restar");
  default -> System.out.println("Opcion invalida");
}`,
      },
    ],
  },
  {
    id: "bucles",
    title: "Bucles",
    shortTitle: "Bucles",
    level: "Nivel 4",
    xp: 420,
    focus: "Repeticion controlada",
    duration: "6 lecciones",
    accent: "#ff8cc6",
    summary:
      "Domina for, while y do while con visualizacion de iteraciones, contadores y acumuladores.",
    mentorNote:
      "Un bucle no es 'repetir por repetir'. Siempre pregunta: que cambia en cada vuelta y cuando debe terminar?",
    lessons: [
      {
        title: "for cuando sabes cuantas vueltas",
        goal: "Repetir un numero conocido de veces.",
        plainExplanation:
          "for se usa cuando puedes contar las iteraciones desde el inicio: imprimir 10 numeros, recorrer N estudiantes o revisar un arreglo.",
        mentalModel: [
          "Inicializacion: donde empieza el contador.",
          "Condicion: mientras sea true, sigue.",
          "Actualizacion: como cambia el contador.",
        ],
        steps: [
          "Define desde donde empieza.",
          "Define hasta donde llega.",
          "Define si aumenta o disminuye.",
          "Coloca dentro lo que se repite.",
        ],
        pitfalls: [
          "Usar <= cuando debia ser < en arreglos.",
          "Olvidar actualizar el contador.",
          "Modificar el contador dentro del cuerpo sin necesitarlo.",
        ],
        pseudocode: `para i desde 1 hasta 5
  mostrar i`,
        javaSnippet: `for (int i = 1; i <= 5; i++) {
  System.out.println(i);
}`,
      },
      {
        title: "while cuando depende de una condicion",
        goal: "Repetir hasta que algo cambie.",
        plainExplanation:
          "while se usa cuando no sabes cuantas vueltas exactas habra, pero si sabes que condicion debe mantenerse.",
        mentalModel: [
          "Antes de cada vuelta, pregunta.",
          "Si la condicion es falsa al inicio, no entra.",
          "Algo dentro debe acercarte al final.",
        ],
        steps: [
          "Inicializa variables antes del while.",
          "Escribe una condicion clara.",
          "Dentro del bucle cambia algo que afecte la condicion.",
          "Prueba un caso donde no entre.",
        ],
        pitfalls: [
          "Crear bucles infinitos.",
          "No actualizar la variable de control.",
          "Usar while cuando un for seria mas legible.",
        ],
        pseudocode: `mientras clave sea incorrecta
  pedir clave otra vez`,
        javaSnippet: `while (!clave.equals("java")) {
  System.out.print("Intenta de nuevo: ");
  clave = sc.nextLine();
}`,
      },
    ],
  },
  {
    id: "metodos",
    title: "Metodos y funciones",
    shortTitle: "Metodos",
    level: "Nivel 5",
    xp: 360,
    focus: "Modularizacion",
    duration: "4 lecciones",
    accent: "#b197fc",
    summary:
      "Aprende parametros, retorno, reutilizacion y como partir un problema en bloques con nombre.",
    mentorNote:
      "Un metodo es una idea empaquetada. Si una parte del problema tiene nombre propio, probablemente merece metodo.",
    lessons: [
      {
        title: "Metodo como mini algoritmo",
        goal: "Extraer una tarea repetible.",
        plainExplanation:
          "Un metodo recibe datos, hace una tarea y opcionalmente devuelve un resultado. Hace que el programa sea mas facil de leer.",
        mentalModel: [
          "Nombre: que hace.",
          "Parametros: que necesita.",
          "Retorno: que entrega.",
        ],
        steps: [
          "Elige un verbo claro.",
          "Define datos de entrada.",
          "Define tipo de retorno.",
          "Prueba el metodo con un caso pequeno.",
        ],
        pitfalls: [
          "Hacer metodos que hacen demasiadas cosas.",
          "Imprimir dentro de un metodo que deberia calcular.",
          "No retornar el resultado.",
        ],
        pseudocode: `funcion calcularPromedio(a, b, c)
  retornar (a + b + c) / 3`,
        javaSnippet: `static double calcularPromedio(double a, double b, double c) {
  return (a + b + c) / 3;
}`,
      },
    ],
  },
  {
    id: "arrays",
    title: "Arrays",
    shortTitle: "Arrays",
    level: "Nivel 6",
    xp: 440,
    focus: "Colecciones basicas",
    duration: "5 lecciones",
    accent: "#66d9e8",
    summary:
      "Trabaja arreglos, recorridos, busquedas, maximos, minimos y acumuladores.",
    mentorNote:
      "Un array es una fila de cajas. El indice es la posicion. Casi todos los errores nacen de confundirse con la primera y la ultima posicion.",
    lessons: [
      {
        title: "Recorrer un arreglo",
        goal: "Visitar cada posicion de forma segura.",
        plainExplanation:
          "Los arrays empiezan en 0. Si tienen n posiciones, la ultima es n - 1. Por eso el for normalmente usa i < array.length.",
        mentalModel: [
          "Indice 0: primer elemento.",
          "length: cantidad de elementos.",
          "Ultimo indice: length - 1.",
        ],
        steps: [
          "Crea el arreglo.",
          "Usa for desde 0.",
          "Continua mientras i < length.",
          "Accede con arreglo[i].",
        ],
        pitfalls: [
          "Usar i <= length.",
          "Leer una posicion no inicializada.",
          "Confundir valor con indice.",
        ],
        pseudocode: `para i desde 0 hasta longitud - 1
  usar arreglo[i]`,
        javaSnippet: `int[] notas = {4, 5, 3};
for (int i = 0; i < notas.length; i++) {
  System.out.println(notas[i]);
}`,
      },
    ],
  },
  {
    id: "logica",
    title: "Logica y resolucion de problemas",
    shortTitle: "Logica",
    level: "Nivel 7",
    xp: 900,
    focus: "Pensar como programador",
    duration: "10 lecciones",
    accent: "#69db7c",
    summary:
      "Modulo profundo para interpretar ejercicios, organizar ideas, detectar patrones y traducir lenguaje humano a algoritmos.",
    mentorNote:
      "Este es el laboratorio principal. La meta no es resolver rapido: es construir un proceso mental que puedas repetir bajo presion.",
    lessons: [
      {
        title: "De enunciado a algoritmo",
        goal: "Transformar texto en un plan ejecutable.",
        plainExplanation:
          "Un enunciado no se programa directamente. Primero se convierte en una lista de decisiones y calculos. El codigo es la ultima traduccion, no el primer paso.",
        mentalModel: [
          "Sustantivos suelen ser datos: edad, nota, salario.",
          "Verbos suelen ser acciones: calcular, contar, mostrar.",
          "Conectores suelen ser control de flujo: si, mientras, por cada.",
        ],
        steps: [
          "Copia el enunciado en una version corta.",
          "Marca entradas y salidas.",
          "Dibuja un caso con numeros pequenos.",
          "Escribe los pasos como si se los explicaras a un companero.",
          "Traduce cada paso a una estructura Java.",
        ],
        pitfalls: [
          "Confundir datos con resultados.",
          "Programar antes de definir salida.",
          "No decidir si se necesita condicion, bucle o acumulador.",
        ],
        pseudocode: `entrada -> proceso -> decision/repeticion -> salida
probar con caso pequeno
ajustar algoritmo
codificar`,
        javaSnippet: `// Enunciado: calcular descuento si compra supera 100000
// Entrada: totalCompra
// Decision: totalCompra > 100000
// Salida: total con descuento o total normal`,
      },
      {
        title: "Como elegir estructura",
        goal: "Decidir entre secuencia, if, switch, for, while, metodo o array.",
        plainExplanation:
          "La estructura sale de la pregunta. Si hay una decision, usas if. Si hay opciones exactas, switch. Si se repite una cantidad conocida, for. Si se repite hasta que algo ocurra, while.",
        mentalModel: [
          "Calculo directo: secuencia.",
          "Regla de decision: if/else.",
          "Menu o opcion exacta: switch.",
          "Repeticion contable: for.",
          "Repeticion por condicion: while.",
          "Datos multiples del mismo tipo: array.",
          "Paso con nombre reutilizable: metodo.",
        ],
        steps: [
          "Busca palabras clave en el enunciado.",
          "Pregunta que cambia durante la solucion.",
          "Pregunta si necesitas recordar un total, conteo, maximo o minimo.",
          "Elige la estructura minima que resuelve el problema.",
        ],
        pitfalls: [
          "Usar bucles para problemas que solo necesitan una condicion.",
          "Usar switch para rangos.",
          "Crear arrays cuando solo hay un dato.",
        ],
        pseudocode: `si aparece "por cada" -> probablemente for
si aparece "mientras/hasta" -> probablemente while
si aparece "mayor/menor/entre" -> if
si aparece "opcion/menu" -> switch`,
        javaSnippet: `if (promedio >= 3.0) { ... }      // decision
for (int i = 0; i < n; i++) { ... } // repeticion conocida
while (!claveCorrecta) { ... }      // repeticion por condicion`,
      },
      {
        title: "Patrones clasicos: contador, acumulador y bandera",
        goal: "Reconocer patrones que aparecen en muchos ejercicios.",
        plainExplanation:
          "Muchos problemas parecen diferentes pero usan el mismo esqueleto. Contar aprobados, sumar ventas, saber si existe un numero par: todos son patrones.",
        mentalModel: [
          "Contador: aumenta en 1 cuando ocurre algo.",
          "Acumulador: suma valores.",
          "Bandera: guarda si una condicion aparecio.",
          "Maximo/minimo: compara contra el mejor valor actual.",
        ],
        steps: [
          "Nombra que quieres recordar.",
          "Inicializa antes del bucle.",
          "Actualiza dentro del bucle.",
          "Usa el resultado despues del bucle.",
        ],
        pitfalls: [
          "Inicializar acumuladores dentro del bucle.",
          "Olvidar actualizar la bandera.",
          "Mostrar el resultado antes de terminar el recorrido.",
        ],
        pseudocode: `contador = 0
para cada nota
  si nota >= 3
    contador = contador + 1
mostrar contador`,
        javaSnippet: `int aprobados = 0;
for (int i = 0; i < notas.length; i++) {
  if (notas[i] >= 3.0) {
    aprobados++;
  }
}
System.out.println(aprobados);`,
      },
      {
        title: "Ejemplo facil explicado completo",
        goal: "Resolver un ejercicio de edad paso a paso.",
        plainExplanation:
          "Problema: leer una edad y decir si la persona es menor, adulta o adulto mayor. La clave es ordenar rangos sin que se crucen.",
        mentalModel: [
          "Dato: edad.",
          "Salida: categoria.",
          "Estructura: if / else if / else.",
          "Rangos: < 18, 18 a 59, >= 60.",
        ],
        steps: [
          "Si edad < 18, ya sabemos que es menor.",
          "Si no fue menor, entonces edad es al menos 18.",
          "Si edad < 60, cae en adulto.",
          "Si no, queda adulto mayor.",
        ],
        pitfalls: [
          "Escribir edad > 18 y dejar por fuera edad 18.",
          "No cubrir edad 60.",
          "Repetir condiciones innecesarias.",
        ],
        pseudocode: `leer edad
si edad < 18 -> menor
si no, si edad < 60 -> adulto
si no -> adulto mayor`,
        javaSnippet: `if (edad < 18) {
  System.out.println("Menor");
} else if (edad < 60) {
  System.out.println("Adulto");
} else {
  System.out.println("Adulto mayor");
}`,
      },
      {
        title: "Ejemplo medio: promedio de notas",
        goal: "Combinar bucle, acumulador y decision.",
        plainExplanation:
          "Leer varias notas requiere repetir. Calcular promedio requiere acumular. Decidir aprobado requiere comparar el promedio.",
        mentalModel: [
          "n indica cuantas notas hay.",
          "suma inicia en 0.",
          "Cada vuelta lee una nota y la suma.",
          "Promedio = suma / n.",
          "Decision final usa if.",
        ],
        steps: [
          "Lee cantidad de notas.",
          "Inicializa suma en 0.",
          "Repite n veces: lee nota y sumala.",
          "Calcula promedio fuera del bucle.",
          "Decide si aprueba.",
        ],
        pitfalls: [
          "Calcular promedio dentro del bucle sin necesitarlo.",
          "Dividir entre un entero incorrecto.",
          "No validar que n sea mayor que 0.",
        ],
        pseudocode: `leer n
suma = 0
para i de 1 a n
  leer nota
  suma = suma + nota
promedio = suma / n
si promedio >= 3 -> aprobado`,
        javaSnippet: `double suma = 0;
for (int i = 1; i <= n; i++) {
  double nota = sc.nextDouble();
  suma += nota;
}
double promedio = suma / n;
System.out.println(promedio >= 3.0 ? "Aprobado" : "Reprobado");`,
      },
      {
        title: "Ejemplo complejo: cajero con menu",
        goal: "Organizar un problema con estado, menu y repeticion.",
        plainExplanation:
          "Un cajero necesita recordar saldo, repetir menu hasta salir y decidir que hacer segun la opcion. La logica no es una linea: es un sistema pequeno.",
        mentalModel: [
          "Estado: saldo.",
          "Bucle: mostrar menu hasta opcion salir.",
          "switch: procesar opcion.",
          "Validacion: no retirar mas que el saldo.",
        ],
        steps: [
          "Inicializa saldo.",
          "Repite menu mientras opcion no sea salir.",
          "Lee opcion.",
          "Segun opcion: consignar, retirar, consultar o salir.",
          "En retiro valida saldo suficiente.",
        ],
        pitfalls: [
          "Perder el saldo reiniciandolo dentro del bucle.",
          "No validar retiros negativos o mayores al saldo.",
          "No cambiar la opcion de salida.",
        ],
        pseudocode: `saldo = 0
hacer
  mostrar menu
  leer opcion
  segun opcion
    consignar -> saldo += valor
    retirar -> si valor <= saldo, saldo -= valor
    consultar -> mostrar saldo
mientras opcion != 4`,
        javaSnippet: `int opcion;
double saldo = 0;
do {
  opcion = sc.nextInt();
  switch (opcion) {
    case 1 -> saldo += sc.nextDouble();
    case 2 -> {
      double retiro = sc.nextDouble();
      if (retiro <= saldo) saldo -= retiro;
    }
    case 3 -> System.out.println(saldo);
  }
} while (opcion != 4);`,
      },
    ],
  },
];

const advancedCourseModules: CourseModule[] = [
  {
    id: "strings",
    title: "Strings y procesamiento de texto",
    shortTitle: "Strings",
    level: "Nivel 8",
    xp: 520,
    focus: "Texto, validaciones y parsing",
    duration: "5 lecciones",
    accent: "#f783ac",
    summary:
      "Aprende a comparar, limpiar, recorrer y transformar texto sin caer en errores clasicos con ==, indices o mayusculas.",
    mentorNote:
      "String parece simple, pero en ejercicios reales se vuelve logica: limpiar entradas, contar caracteres, detectar patrones y validar reglas.",
    lessons: [
      {
        title: "String no es un numero disfrazado",
        goal: "Entender texto como una secuencia de caracteres.",
        plainExplanation:
          "Un String guarda texto. Puedes leerlo, recorrerlo, comparar contenido, transformar mayusculas y extraer partes.",
        technicalExplanation:
          "String es una clase inmutable. Cada transformacion como toUpperCase o trim devuelve un nuevo String; no modifica el original.",
        analogy:
          "Piensa en un String como una fila de fichas. Puedes mirar cada ficha por posicion, pero si quieres cambiar la fila creas otra.",
        visualExample:
          "palabra = \"Java\" -> indices: J[0], a[1], v[2], a[3]. length() devuelve 4.",
        realCase:
          "Validar si un correo contiene @ y termina en .edu antes de registrarlo.",
        whatNotToDo: [
          "No compares String con == para revisar contenido.",
          "No uses charAt sin comprobar que el indice existe.",
          "No olvides limpiar espacios con trim cuando lees texto humano.",
        ],
        guidedExerciseId: "contar-vocales",
        freePractice: ["Contar digitos en un texto", "Validar contrasena con longitud minima"],
        miniChallenges: ["Detecta si una palabra es palindroma ignorando mayusculas."],
        mentalModel: [
          "String tiene posiciones desde 0 hasta length() - 1.",
          "equals compara contenido.",
          "toLowerCase ayuda a comparar sin importar mayusculas.",
        ],
        steps: [
          "Lee el texto.",
          "Normaliza si hace falta: trim, lowerCase.",
          "Recorre caracter por caracter si buscas patrones.",
          "Construye una salida clara.",
        ],
        pitfalls: [
          "Usar == en lugar de equals.",
          "Confundir length con ultimo indice.",
          "No manejar texto vacio.",
        ],
        pseudocode: `leer texto
texto = texto en minusculas
contador = 0
para cada caracter
  si es vocal, contador++
mostrar contador`,
        javaSnippet: `String texto = sc.nextLine().toLowerCase();
int vocales = 0;
for (int i = 0; i < texto.length(); i++) {
  char c = texto.charAt(i);
  if ("aeiou".indexOf(c) >= 0) vocales++;
}
System.out.println(vocales);`,
      },
      {
        title: "Parsing: convertir texto a datos",
        goal: "Pasar de entradas textuales a numeros o tokens utiles.",
        plainExplanation:
          "A veces el usuario escribe una linea completa. Debes partirla, limpiar espacios y convertir cada parte al tipo que necesitas.",
        technicalExplanation:
          "split crea un arreglo de String. Integer.parseInt y Double.parseDouble convierten texto numerico a tipos primitivos.",
        analogy:
          "Es como recibir una lista de mercado en una sola frase y separarla en productos individuales.",
        visualExample:
          "\"10,20,5\" -> split(\",\") -> [\"10\", \"20\", \"5\"] -> enteros.",
        realCase:
          "Leer una lista de calificaciones separadas por coma y calcular promedio.",
        whatNotToDo: [
          "No conviertas sin limpiar espacios.",
          "No asumas que el usuario siempre escribe bien.",
        ],
        guidedExerciseId: "sumar-csv",
        mentalModel: [
          "Texto crudo no siempre es dato listo.",
          "Separar, limpiar, convertir y validar son pasos distintos.",
        ],
        steps: [
          "Lee la linea completa.",
          "Divide con split.",
          "Recorre cada parte.",
          "Convierte y acumula.",
        ],
        pitfalls: [
          "Olvidar trim antes de parseInt.",
          "No manejar partes vacias.",
        ],
        pseudocode: `leer linea
partes = linea separada por coma
suma = 0
para cada parte
  suma += convertir a entero
mostrar suma`,
        javaSnippet: `String[] partes = linea.split(",");
int suma = 0;
for (String parte : partes) {
  suma += Integer.parseInt(parte.trim());
}`,
      },
    ],
  },
  {
    id: "poo",
    title: "POO completa",
    shortTitle: "POO",
    level: "Nivel 9",
    xp: 860,
    focus: "Clases, objetos y diseno",
    duration: "8 lecciones",
    accent: "#91a7ff",
    summary:
      "Domina clases, objetos, encapsulacion, herencia, polimorfismo y abstraccion creando modelos reales.",
    mentorNote:
      "POO no es escribir muchas clases. Es decidir que responsabilidades tiene cada objeto y como colaboran sin volverse un enredo.",
    lessons: [
      {
        title: "Clases y objetos sin humo",
        goal: "Diferenciar molde, instancia, atributos y metodos.",
        plainExplanation:
          "Una clase es un molde. Un objeto es una cosa concreta creada con ese molde. Los atributos describen estado; los metodos describen comportamiento.",
        technicalExplanation:
          "En Java una clase define campos, constructores y metodos. new reserva memoria y crea una instancia con su propio estado.",
        analogy:
          "Clase = plano de una casa. Objeto = casa construida. Atributos = color, area. Metodos = abrir puerta, encender luz.",
        visualExample:
          "Cuenta cuenta1 y cuenta2 salen de la misma clase Cuenta, pero cada una tiene su propio saldo.",
        realCase:
          "Modelar una cuenta bancaria con saldo, deposito, retiro y consulta.",
        whatNotToDo: [
          "No pongas toda la logica en main.",
          "No dejes atributos publicos si deben protegerse.",
          "No crees clases sin responsabilidad clara.",
        ],
        guidedExerciseId: "clase-cuenta-bancaria",
        freePractice: ["Clase Producto con precio e impuesto", "Clase Estudiante con promedio"],
        miniChallenges: ["Agrega validacion para que un saldo nunca quede negativo."],
        mentalModel: [
          "Atributos responden: que sabe el objeto?",
          "Metodos responden: que sabe hacer el objeto?",
          "Constructor responde: como nace valido?",
        ],
        steps: [
          "Encuentra sustantivos del problema: Cuenta, Estudiante, Producto.",
          "Define atributos minimos.",
          "Define metodos que cambian o consultan estado.",
          "Crea objetos en main y prueba comportamientos.",
        ],
        pitfalls: [
          "Mezclar lectura Scanner dentro de clases de dominio.",
          "Usar static para todo.",
          "Duplicar datos que pueden calcularse.",
        ],
        pseudocode: `clase Cuenta
  atributo saldo
  metodo depositar(valor)
  metodo retirar(valor)
  metodo getSaldo()`,
        javaSnippet: `class Cuenta {
  private double saldo;

  Cuenta(double saldoInicial) {
    saldo = saldoInicial;
  }

  void depositar(double valor) {
    if (valor > 0) saldo += valor;
  }
}`,
      },
      {
        title: "Encapsulacion: proteger el estado",
        goal: "Usar private, constructores y metodos publicos con reglas.",
        plainExplanation:
          "Encapsular significa que el objeto protege sus datos. Nadie deberia cambiar el saldo de una cuenta sin pasar por una regla.",
        technicalExplanation:
          "private restringe acceso directo. Getters consultan estado y setters/metodos controlan cambios con validacion.",
        analogy:
          "No entras al banco a cambiar el saldo en la base de datos: haces una transaccion con reglas.",
        visualExample:
          "saldo private <- depositar/retiro validan <- main solo llama metodos.",
        realCase:
          "Evitar retiros negativos o precios menores que cero.",
        whatNotToDo: ["No generes setters automaticos para todo sin pensar reglas.", "No expongas listas internas si pueden modificarse desde fuera."],
        guidedExerciseId: "encapsular-producto",
        mentalModel: [
          "Estado privado.",
          "Comportamiento publico.",
          "Invariantes: reglas que nunca deben romperse.",
        ],
        steps: [
          "Haz atributos private.",
          "Inicializa con constructor.",
          "Crea metodos que validan cambios.",
          "Prueba casos invalidos.",
        ],
        pitfalls: [
          "Confundir getter con permiso para cambiar.",
          "Validar solo en main y no en la clase.",
        ],
        pseudocode: `si valor > 0
  cambiar precio
si no
  ignorar o informar error`,
        javaSnippet: `public void cambiarPrecio(double nuevoPrecio) {
  if (nuevoPrecio > 0) {
    precio = nuevoPrecio;
  }
}`,
      },
      {
        title: "Herencia, polimorfismo y abstraccion",
        goal: "Modelar variantes sin duplicar codigo.",
        plainExplanation:
          "Herencia permite compartir comportamiento base. Polimorfismo permite tratar distintos objetos por una interfaz comun.",
        technicalExplanation:
          "extends hereda de una clase. abstract obliga a implementar comportamiento. Override redefine metodos en subclases.",
        analogy:
          "Todos los empleados tienen nombre y salario, pero un vendedor calcula bonificacion distinto a un tecnico.",
        visualExample:
          "Animal -> Perro / Gato. Ambos hacenSonido(), pero cada uno responde diferente.",
        realCase:
          "Sistema de pagos con empleado fijo y empleado por horas.",
        whatNotToDo: [
          "No uses herencia solo para reutilizar dos lineas.",
          "No crees jerarquias profundas si composicion bastaba.",
        ],
        guidedExerciseId: "polimorfismo-empleados",
        mentalModel: [
          "Clase base: lo comun.",
          "Subclase: lo especifico.",
          "Metodo abstracto: contrato que cada subtipo debe cumplir.",
        ],
        steps: [
          "Identifica comportamiento comun.",
          "Define clase abstracta o interfaz.",
          "Implementa variantes.",
          "Recorre una lista de tipo base y llama el metodo comun.",
        ],
        pitfalls: [
          "Olvidar @Override.",
          "Duplicar atributos en subclases.",
          "Hacer casts innecesarios.",
        ],
        pseudocode: `para cada empleado en empleados
  total += empleado.calcularPago()`,
        javaSnippet: `abstract class Empleado {
  abstract double calcularPago();
}

class Fijo extends Empleado {
  double calcularPago() { return 2500000; }
}`,
      },
    ],
  },
  {
    id: "colecciones",
    title: "Colecciones",
    shortTitle: "Colecciones",
    level: "Nivel 10",
    xp: 680,
    focus: "ArrayList, HashMap, Stack y Queue",
    duration: "6 lecciones",
    accent: "#74c0fc",
    summary:
      "Usa colecciones reales para guardar listas dinamicas, buscar por clave y modelar pilas o colas.",
    mentorNote:
      "Las colecciones responden a una pregunta practica: necesito orden, busqueda rapida, ultimo en entrar o primero en salir?",
    lessons: [
      {
        title: "ArrayList cuando el tamano cambia",
        goal: "Manejar listas dinamicas con add, get, size y remove.",
        plainExplanation:
          "ArrayList es como un arreglo que puede crecer. Sirve cuando no sabes cuantos datos se agregaran.",
        technicalExplanation:
          "ArrayList<T> es generico. Guarda referencias de tipo T y permite acceso por indice con costo constante promedio.",
        analogy:
          "Es una fila de cajas que puede agregar mas cajas al final cuando se llena.",
        visualExample:
          "notas.add(4.5), notas.add(3.2), notas.size() -> 2.",
        realCase:
          "Registrar ventas de un dia hasta que el usuario decida terminar.",
        whatNotToDo: ["No uses array fijo si la cantidad cambia mucho.", "No remuevas elementos en un for hacia adelante sin controlar indices."],
        guidedExerciseId: "arraylist-promedio-dinamico",
        mentalModel: [
          "size() reemplaza length.",
          "get(i) lee por posicion.",
          "add agrega un nuevo elemento.",
        ],
        steps: [
          "Importa java.util.ArrayList.",
          "Declara ArrayList<T>.",
          "Agrega datos.",
          "Recorre con for o for-each.",
        ],
        pitfalls: [
          "Usar length en ArrayList.",
          "Olvidar el tipo generico.",
          "Confundir indice con valor.",
        ],
        pseudocode: `lista = nueva lista
mientras usuario no termine
  agregar venta
calcular promedio`,
        javaSnippet: `ArrayList<Double> notas = new ArrayList<>();
notas.add(4.5);
for (double nota : notas) {
  System.out.println(nota);
}`,
      },
      {
        title: "HashMap para buscar por clave",
        goal: "Guardar pares clave-valor.",
        plainExplanation:
          "HashMap sirve cuando necesitas encontrar rapido un dato usando una clave, como codigo de estudiante o nombre de producto.",
        technicalExplanation:
          "HashMap<K,V> implementa una tabla hash. put guarda, get consulta, containsKey verifica existencia.",
        analogy:
          "Es como un diccionario: buscas una palabra y obtienes su significado.",
        visualExample:
          "precios.put(\"pan\", 1200); precios.get(\"pan\") -> 1200.",
        realCase:
          "Inventario de productos con codigo y cantidad.",
        whatNotToDo: ["No dependas del orden de HashMap.", "No hagas get sin verificar si la clave existe cuando puede faltar."],
        guidedExerciseId: "inventario-hashmap",
        mentalModel: [
          "Clave unica.",
          "Valor asociado.",
          "Busqueda por clave, no por posicion.",
        ],
        steps: [
          "Declara HashMap<K,V>.",
          "Usa put para guardar.",
          "Usa containsKey para validar.",
          "Usa get para consultar.",
        ],
        pitfalls: [
          "Confundir clave con valor.",
          "Esperar que mantenga orden de insercion.",
        ],
        pseudocode: `mapa[codigo] = cantidad
si mapa contiene codigo
  mostrar cantidad`,
        javaSnippet: `HashMap<String, Integer> stock = new HashMap<>();
stock.put("A10", 5);
System.out.println(stock.get("A10"));`,
      },
    ],
  },
  {
    id: "algoritmos",
    title: "Algoritmos y logica avanzada",
    shortTitle: "Algoritmos",
    level: "Nivel 11",
    xp: 920,
    focus: "Busqueda, ordenamiento, complejidad y patrones",
    duration: "8 lecciones",
    accent: "#ffd43b",
    summary:
      "Aprende busqueda lineal/binaria, ordenamientos, dos punteros, frecuencia, recursividad y complejidad.",
    mentorNote:
      "Un algoritmo avanzado sigue naciendo de preguntas pequenas: que se repite, que se descarta, que debo recordar y que caso base detiene todo.",
    lessons: [
      {
        title: "Complejidad sin trauma",
        goal: "Entender por que una solucion puede ser lenta.",
        plainExplanation:
          "Complejidad mide como crece el trabajo cuando crece la entrada. No se trata de segundos exactos, sino de tendencia.",
        technicalExplanation:
          "O(n) crece linealmente, O(n^2) compara pares, O(log n) descarta mitades como busqueda binaria.",
        analogy:
          "Buscar una pagina una por una vs abrir el libro por la mitad y descartar medio libro.",
        visualExample:
          "n=1000: O(n) ~1000 pasos, O(n^2) ~1,000,000 comparaciones.",
        realCase:
          "Buscar duplicados en una lista de estudiantes.",
        whatNotToDo: ["No uses doble for si un HashSet resuelve la busqueda.", "No optimices antes de tener una solucion correcta."],
        guidedExerciseId: "detectar-duplicados",
        mentalModel: [
          "Una vuelta sobre datos: O(n).",
          "Una vuelta dentro de otra: O(n^2).",
          "Descartar mitad: O(log n).",
        ],
        steps: [
          "Cuenta bucles dependientes de n.",
          "Identifica si hay bucles anidados.",
          "Pregunta si puedes recordar datos vistos.",
          "Compara claridad y rendimiento.",
        ],
        pitfalls: [
          "Confundir codigo corto con codigo eficiente.",
          "Ignorar entradas grandes.",
        ],
        pseudocode: `vistos = conjunto vacio
para cada numero
  si ya existe en vistos -> duplicado
  si no, agregar`,
        javaSnippet: `HashSet<Integer> vistos = new HashSet<>();
for (int n : numeros) {
  if (vistos.contains(n)) {
    System.out.println("Duplicado");
  }
  vistos.add(n);
}`,
      },
      {
        title: "Recursividad con caso base",
        goal: "Resolver problemas que se llaman a si mismos.",
        plainExplanation:
          "Recursividad es dividir un problema en una version mas pequena del mismo problema hasta llegar a un caso que ya sabes responder.",
        technicalExplanation:
          "Cada llamada recursiva crea un marco en la pila. Sin caso base o avance al caso base, ocurre StackOverflowError.",
        analogy:
          "Abrir cajas dentro de cajas hasta encontrar una caja vacia que te dice que pares.",
        visualExample:
          "factorial(4) = 4 * factorial(3) = 4 * 3 * 2 * 1.",
        realCase:
          "Recorrer carpetas, arboles o calcular factorial/fibonacci didactico.",
        whatNotToDo: ["No escribas recursividad sin caso base.", "No recalcules ramas enormes si necesitas memoizacion."],
        guidedExerciseId: "factorial-recursivo",
        mentalModel: [
          "Caso base: cuando parar.",
          "Caso recursivo: como reducir el problema.",
          "Retorno: como se arma la respuesta al volver.",
        ],
        steps: [
          "Define la respuesta mas pequena.",
          "Reduce n en cada llamada.",
          "Combina resultado actual con llamada menor.",
          "Prueba n=0, n=1 y n=3.",
        ],
        pitfalls: [
          "No acercarse al caso base.",
          "Pensar en todas las llamadas a la vez en vez de confiar en la definicion.",
        ],
        pseudocode: `factorial(n)
  si n <= 1 retornar 1
  retornar n * factorial(n - 1)`,
        javaSnippet: `static int factorial(int n) {
  if (n <= 1) return 1;
  return n * factorial(n - 1);
}`,
      },
    ],
  },
  {
    id: "proyectos",
    title: "Mini proyectos reales",
    shortTitle: "Proyectos",
    level: "Nivel 12",
    xp: 760,
    focus: "Aplicaciones de consola completas",
    duration: "5 proyectos",
    accent: "#69db7c",
    summary:
      "Construye sistemas pequenos de consola: cajero, agenda, inventario, notas y gestor de tareas.",
    mentorNote:
      "Un proyecto real combina lectura, estado, bucles, metodos, clases y validaciones. Aqui conectamos todo.",
    lessons: [
      {
        title: "Proyecto: gestor de tareas",
        goal: "Crear una app de consola con menu, lista dinamica y acciones.",
        plainExplanation:
          "Un gestor de tareas necesita guardar tareas, mostrarlas, marcarlas y repetir el menu hasta salir.",
        technicalExplanation:
          "Combina ArrayList, clase Tarea, switch, do while y metodos para separar responsabilidades.",
        analogy:
          "Es una agenda pequena: no solo calculas, mantienes estado mientras el programa vive.",
        visualExample:
          "Menu -> opcion -> accion -> volver al menu -> salir.",
        realCase:
          "Aplicacion de consola para practicar CRUD basico sin base de datos.",
        whatNotToDo: ["No metas todo el proyecto en un switch gigante.", "No guardes tarea como String si necesitas estado completado."],
        guidedExerciseId: "proyecto-gestor-tareas",
        mentalModel: [
          "Entidad: Tarea.",
          "Estado: lista de tareas.",
          "Acciones: crear, listar, completar.",
          "Bucle: menu hasta salir.",
        ],
        steps: [
          "Crea clase Tarea.",
          "Crea ArrayList<Tarea>.",
          "Crea menu con switch.",
          "Extrae cada accion a un metodo.",
        ],
        pitfalls: [
          "Reiniciar la lista dentro del bucle.",
          "No validar indices.",
          "Duplicar codigo de impresion.",
        ],
        pseudocode: `hacer
  mostrar menu
  leer opcion
  ejecutar accion
mientras opcion != salir`,
        javaSnippet: `ArrayList<Tarea> tareas = new ArrayList<>();
int opcion;
do {
  opcion = sc.nextInt();
  switch (opcion) {
    case 1 -> agregarTarea(tareas, sc);
    case 2 -> listarTareas(tareas);
  }
} while (opcion != 0);`,
      },
    ],
  },
  {
    id: "java-avanzado",
    title: "Java avanzado",
    shortTitle: "Avanzado",
    level: "Nivel 13",
    xp: 880,
    focus: "Excepciones, archivos, genericos, streams y pruebas",
    duration: "7 lecciones",
    accent: "#ffa94d",
    summary:
      "Sube a herramientas profesionales: manejo de errores, archivos, genericos, streams, lambdas y pruebas unitarias.",
    mentorNote:
      "Java avanzado no es decorar codigo; es hacerlo mas robusto, expresivo y mantenible.",
    lessons: [
      {
        title: "Excepciones y errores recuperables",
        goal: "Manejar fallos sin romper el programa.",
        plainExplanation:
          "Una excepcion representa algo inesperado: un numero mal escrito, un archivo inexistente o una division invalida.",
        technicalExplanation:
          "try/catch captura excepciones. finally ejecuta limpieza. throw permite lanzar errores cuando una regla no se cumple.",
        analogy:
          "Es como una ruta alternativa cuando una carretera esta cerrada: no desaparece el problema, pero el sistema responde.",
        visualExample:
          "try leer numero -> catch NumberFormatException -> mostrar mensaje claro.",
        realCase:
          "Validar entrada numerica sin cerrar la aplicacion cuando el usuario escribe texto.",
        whatNotToDo: ["No captures Exception para ocultar todo.", "No dejes catch vacio.", "No uses excepciones para flujo normal simple."],
        guidedExerciseId: "validar-entero-excepcion",
        mentalModel: [
          "try: zona que puede fallar.",
          "catch: respuesta controlada.",
          "throw: fallo intencional por regla de negocio.",
        ],
        steps: [
          "Identifica que puede fallar.",
          "Envuelve solo esa parte en try.",
          "Captura el error especifico.",
          "Muestra una explicacion util.",
        ],
        pitfalls: [
          "Capturar demasiado codigo.",
          "Ignorar el mensaje de error.",
          "No cerrar recursos.",
        ],
        pseudocode: `intentar convertir texto
si falla
  mostrar entrada invalida`,
        javaSnippet: `try {
  int edad = Integer.parseInt(texto);
  System.out.println(edad);
} catch (NumberFormatException error) {
  System.out.println("Debes escribir un numero entero");
}`,
      },
    ],
  },
];

export const courseModules: CourseModule[] = [...baseCourseModules, ...advancedCourseModules];

const basePracticeExercises: PracticeExercise[] = [
  {
    id: "mayor-de-edad",
    title: "Clasificar mayoria de edad",
    difficulty: "Basico",
    moduleId: "condicionales",
    xp: 60,
    statement:
      "Leer la edad de una persona. Mostrar 'Mayor de edad' si tiene 18 anos o mas; de lo contrario mostrar 'Menor de edad'.",
    explanation:
      "El problema pide una decision simple. Solo hay un dato de entrada y dos posibles salidas.",
    thinking: [
      "Dato que entra: edad.",
      "Pregunta logica: edad >= 18?",
      "Si la pregunta es verdadera, se imprime Mayor de edad.",
      "Si es falsa, se imprime Menor de edad.",
    ],
    structures: ["Scanner", "if", "else", "comparador >="],
    commonMistakes: [
      "Usar edad > 18 y dejar por fuera a quien tiene exactamente 18.",
      "Escribir un if sin else y no cubrir el caso contrario.",
      "Leer la edad como String cuando necesitas comparar numeros.",
    ],
    steps: [
      "Importar Scanner.",
      "Crear el Scanner.",
      "Leer edad como int.",
      "Evaluar edad >= 18.",
      "Mostrar el mensaje correspondiente.",
    ],
    pseudocode: `leer edad
si edad >= 18 entonces
  mostrar "Mayor de edad"
si no
  mostrar "Menor de edad"`,
    solution: `import java.util.Scanner;

public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    int edad = sc.nextInt();

    if (edad >= 18) {
      System.out.println("Mayor de edad");
    } else {
      System.out.println("Menor de edad");
    }
  }
}`,
    lineByLine: [
      "Se importa Scanner para leer datos desde teclado.",
      "Se crea la clase Main, necesaria para ejecutar el programa.",
      "main es el punto de inicio.",
      "sc lee desde System.in.",
      "edad guarda el numero ingresado.",
      "if pregunta si la edad es al menos 18.",
      "El else cubre cualquier edad menor que 18.",
    ],
    starterCode: `import java.util.Scanner;

public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    int edad = sc.nextInt();

    // Escribe tu condicion aqui
  }
}`,
    expectedOutput: "Para entrada 18, salida: Mayor de edad",
  },
  {
    id: "promedio-notas",
    title: "Promedio de tres notas",
    difficulty: "Basico",
    moduleId: "java-base",
    xp: 75,
    statement:
      "Leer tres notas decimales, calcular el promedio y mostrar si el estudiante aprueba con promedio mayor o igual a 3.0.",
    explanation:
      "Combina variables double, una formula aritmetica y una decision final.",
    thinking: [
      "Entradas: nota1, nota2, nota3.",
      "Proceso: sumar las notas y dividir entre 3.",
      "Decision: promedio >= 3.0.",
      "Salida: Aprobado o Reprobado.",
    ],
    structures: ["double", "Scanner", "if/else", "operadores aritmeticos"],
    commonMistakes: [
      "Dividir solo la ultima nota por 3 por falta de parentesis.",
      "Usar int y perder decimales.",
      "Comparar cada nota en vez del promedio.",
    ],
    steps: [
      "Leer las tres notas como double.",
      "Calcular promedio con parentesis.",
      "Comparar el promedio contra 3.0.",
      "Imprimir tambien el promedio para verificar.",
    ],
    pseudocode: `leer n1, n2, n3
promedio = (n1 + n2 + n3) / 3
si promedio >= 3.0 -> Aprobado
si no -> Reprobado`,
    solution: `import java.util.Scanner;

public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    double nota1 = sc.nextDouble();
    double nota2 = sc.nextDouble();
    double nota3 = sc.nextDouble();

    double promedio = (nota1 + nota2 + nota3) / 3;

    if (promedio >= 3.0) {
      System.out.println("Aprobado: " + promedio);
    } else {
      System.out.println("Reprobado: " + promedio);
    }
  }
}`,
    lineByLine: [
      "Cada nota se guarda en double para conservar decimales.",
      "Los parentesis aseguran que primero se sumen las tres notas.",
      "El promedio se calcula una sola vez y luego se reutiliza.",
      "La condicion decide usando el promedio, no las notas individuales.",
    ],
    starterCode: `import java.util.Scanner;

public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    double nota1 = sc.nextDouble();
    double nota2 = sc.nextDouble();
    double nota3 = sc.nextDouble();

    // Calcula el promedio y decide si aprueba
  }
}`,
    expectedOutput: "Para entrada 4.0 3.5 2.5, salida: Aprobado: 3.3333333333333335",
  },
  {
    id: "sumar-n-numeros",
    title: "Sumar N numeros",
    difficulty: "Intermedio",
    moduleId: "bucles",
    xp: 95,
    statement:
      "Leer un numero N. Luego leer N numeros enteros y mostrar la suma total.",
    explanation:
      "Este ejercicio usa un bucle porque la cantidad de datos depende de N. La suma se guarda en un acumulador.",
    thinking: [
      "N indica cuantas veces se repite la lectura.",
      "La suma empieza en 0 porque aun no hemos agregado nada.",
      "En cada vuelta se lee un numero y se agrega a suma.",
      "La salida se muestra despues del bucle.",
    ],
    structures: ["for", "contador", "acumulador", "Scanner"],
    commonMistakes: [
      "Inicializar suma dentro del for y perder lo acumulado.",
      "Imprimir la suma dentro del bucle cuando se pide total final.",
      "Hacer el for con i <= n si empezaste en 0.",
    ],
    steps: [
      "Leer N.",
      "Crear suma = 0.",
      "Repetir N veces.",
      "Leer numero.",
      "Hacer suma = suma + numero.",
      "Mostrar suma fuera del for.",
    ],
    pseudocode: `leer n
suma = 0
para i desde 1 hasta n
  leer numero
  suma = suma + numero
mostrar suma`,
    solution: `import java.util.Scanner;

public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    int n = sc.nextInt();
    int suma = 0;

    for (int i = 1; i <= n; i++) {
      int numero = sc.nextInt();
      suma += numero;
    }

    System.out.println("Suma: " + suma);
  }
}`,
    lineByLine: [
      "n controla cuantas vueltas hara el for.",
      "suma inicia en 0 porque es el valor neutro de la suma.",
      "El for empieza en 1 y llega hasta n, por eso usa <=.",
      "numero existe dentro del bucle porque solo se necesita en esa vuelta.",
      "suma += numero agrega el valor nuevo al total.",
    ],
    starterCode: `import java.util.Scanner;

public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    int n = sc.nextInt();

    // Crea un acumulador y completa el for
  }
}`,
    expectedOutput: "Para entrada 4 10 20 5 1, salida: Suma: 36",
  },
  {
    id: "contador-aprobados",
    title: "Contar aprobados",
    difficulty: "Intermedio",
    moduleId: "bucles",
    xp: 105,
    statement:
      "Leer la cantidad de estudiantes y sus notas. Mostrar cuantos aprobaron con nota mayor o igual a 3.0.",
    explanation:
      "Es un patron de contador: solo aumenta cuando se cumple una condicion.",
    thinking: [
      "Hay repeticion porque hay varios estudiantes.",
      "Hay decision porque cada nota puede aprobar o no.",
      "El contador aprobados inicia en 0.",
      "Solo aumenta cuando nota >= 3.0.",
    ],
    structures: ["for", "if", "contador", "double"],
    commonMistakes: [
      "Sumar la nota al contador en vez de sumar 1.",
      "Reiniciar aprobados dentro del for.",
      "Usar > 3.0 y excluir la nota 3.0.",
    ],
    steps: [
      "Leer cantidad.",
      "Crear aprobados = 0.",
      "Por cada estudiante leer nota.",
      "Si nota >= 3.0, incrementar aprobados.",
      "Mostrar aprobados al final.",
    ],
    pseudocode: `leer cantidad
aprobados = 0
para cada estudiante
  leer nota
  si nota >= 3.0
    aprobados = aprobados + 1
mostrar aprobados`,
    solution: `import java.util.Scanner;

public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    int cantidad = sc.nextInt();
    int aprobados = 0;

    for (int i = 0; i < cantidad; i++) {
      double nota = sc.nextDouble();
      if (nota >= 3.0) {
        aprobados++;
      }
    }

    System.out.println("Aprobados: " + aprobados);
  }
}`,
    lineByLine: [
      "cantidad define el numero de iteraciones.",
      "aprobados es contador, no acumulador de notas.",
      "El for con i < cantidad hace exactamente cantidad vueltas.",
      "La condicion filtra solo notas aprobadas.",
      "aprobados++ suma uno al contador.",
    ],
    starterCode: `import java.util.Scanner;

public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    int cantidad = sc.nextInt();
    int aprobados = 0;

    // Lee notas y cuenta aprobados
  }
}`,
    expectedOutput: "Para entrada 5 4.0 2.5 3.0 1.8 4.7, salida: Aprobados: 3",
  },
  {
    id: "buscar-mayor-array",
    title: "Mayor en un arreglo",
    difficulty: "Intermedio",
    moduleId: "arrays",
    xp: 120,
    statement:
      "Leer N numeros enteros en un arreglo y mostrar el mayor valor ingresado.",
    explanation:
      "Este problema usa el patron de maximo: guardar el mejor valor visto hasta ahora y actualizarlo si aparece uno mayor.",
    thinking: [
      "Necesitas varios datos del mismo tipo: array.",
      "El mayor inicial puede ser el primer elemento.",
      "Recorres desde la segunda posicion.",
      "Si encuentras un valor mayor, actualizas.",
    ],
    structures: ["array", "for", "maximo", "if"],
    commonMistakes: [
      "Inicializar mayor en 0 cuando todos los numeros pueden ser negativos.",
      "Usar i <= numeros.length.",
      "Comparar indices en vez de valores.",
    ],
    steps: [
      "Leer N.",
      "Crear arreglo de tamano N.",
      "Llenar el arreglo.",
      "Poner mayor = arreglo[0].",
      "Recorrer y actualizar si arreglo[i] > mayor.",
      "Mostrar mayor.",
    ],
    pseudocode: `leer n
crear arreglo
llenar arreglo
mayor = arreglo[0]
para i desde 1 hasta n - 1
  si arreglo[i] > mayor
    mayor = arreglo[i]
mostrar mayor`,
    solution: `import java.util.Scanner;

public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    int n = sc.nextInt();
    int[] numeros = new int[n];

    for (int i = 0; i < n; i++) {
      numeros[i] = sc.nextInt();
    }

    int mayor = numeros[0];
    for (int i = 1; i < numeros.length; i++) {
      if (numeros[i] > mayor) {
        mayor = numeros[i];
      }
    }

    System.out.println("Mayor: " + mayor);
  }
}`,
    lineByLine: [
      "El arreglo guarda todos los numeros ingresados.",
      "El primer for llena cada posicion.",
      "mayor inicia con un valor real del arreglo, no con 0.",
      "El segundo for empieza en 1 porque la posicion 0 ya se uso como referencia.",
      "Si aparece un numero superior, mayor cambia.",
    ],
    starterCode: `import java.util.Scanner;

public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    int n = sc.nextInt();
    int[] numeros = new int[n];

    // Llena el arreglo y encuentra el mayor
  }
}`,
    expectedOutput: "Para entrada 5 -8 -2 -30 -1 -7, salida: Mayor: -1",
  },
  {
    id: "metodo-descuento",
    title: "Metodo para calcular descuento",
    difficulty: "Avanzado",
    moduleId: "metodos",
    xp: 140,
    statement:
      "Crear un metodo calcularTotal que reciba precio y porcentaje de descuento. Debe retornar el precio final. Leer los datos y mostrar el total.",
    explanation:
      "El calculo tiene nombre propio y puede reutilizarse, por eso conviene extraerlo a un metodo.",
    thinking: [
      "El metodo necesita dos parametros: precio y porcentaje.",
      "Debe devolver un double.",
      "El descuento se calcula precio * porcentaje / 100.",
      "El total final es precio - descuento.",
    ],
    structures: ["metodo static", "parametros", "return", "double"],
    commonMistakes: [
      "Imprimir dentro del metodo en vez de retornar.",
      "Usar int y perder decimales.",
      "Olvidar llamar el metodo desde main.",
    ],
    steps: [
      "Crear metodo static double calcularTotal(double precio, double porcentaje).",
      "Calcular descuento.",
      "Retornar precio - descuento.",
      "En main leer precio y porcentaje.",
      "Llamar el metodo y mostrar resultado.",
    ],
    pseudocode: `funcion calcularTotal(precio, porcentaje)
  descuento = precio * porcentaje / 100
  retornar precio - descuento`,
    solution: `import java.util.Scanner;

public class Main {
  static double calcularTotal(double precio, double porcentaje) {
    double descuento = precio * porcentaje / 100;
    return precio - descuento;
  }

  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    double precio = sc.nextDouble();
    double porcentaje = sc.nextDouble();
    double total = calcularTotal(precio, porcentaje);
    System.out.println("Total: " + total);
  }
}`,
    lineByLine: [
      "El metodo esta dentro de la clase pero fuera de main.",
      "Recibe los datos que necesita como parametros.",
      "Calcula el descuento con regla de tres.",
      "return entrega el resultado a quien llamo el metodo.",
      "main se encarga de leer, llamar y mostrar.",
    ],
    starterCode: `import java.util.Scanner;

public class Main {
  // Crea aqui el metodo calcularTotal

  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    double precio = sc.nextDouble();
    double porcentaje = sc.nextDouble();

    // Llama el metodo y muestra el total
  }
}`,
    expectedOutput: "Para entrada 200000 15, salida: Total: 170000.0",
  },
];

const makeExercise = (exercise: PracticeExercise): PracticeExercise => exercise;

const advancedPracticeExercises: PracticeExercise[] = [
  makeExercise({
    id: "tabla-multiplicar",
    title: "Tabla de multiplicar controlada",
    difficulty: "Basico",
    moduleId: "bucles",
    xp: 70,
    statement: "Leer un numero entero y mostrar su tabla de multiplicar del 1 al 10.",
    explanation: "Es repeticion conocida: sabes que son exactamente 10 vueltas.",
    thinking: [
      "Entrada: numero base.",
      "Proceso: multiplicar base por i.",
      "Repeticion: i va de 1 a 10.",
      "Salida: una linea por resultado.",
    ],
    structures: ["Scanner", "for", "multiplicacion", "System.out.println"],
    commonMistakes: [
      "Empezar en 0 cuando el enunciado pide 1 al 10.",
      "Imprimir fuera del for y mostrar solo un resultado.",
      "Olvidar actualizar i.",
    ],
    steps: [
      "Lee numero.",
      "Crea un for desde 1 hasta 10.",
      "Calcula numero * i.",
      "Imprime cada linea.",
    ],
    pseudocode: `leer numero
para i de 1 a 10
  mostrar numero * i`,
    solution: `import java.util.Scanner;

public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    int numero = sc.nextInt();
    for (int i = 1; i <= 10; i++) {
      System.out.println(numero + " x " + i + " = " + (numero * i));
    }
  }
}`,
    lineByLine: [
      "numero guarda la entrada.",
      "El for controla las diez vueltas.",
      "i representa el multiplicador actual.",
      "La multiplicacion va entre parentesis para que Java calcule antes de concatenar.",
    ],
    starterCode: `import java.util.Scanner;

public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    int numero = sc.nextInt();

    // Completa la tabla del 1 al 10
  }
}`,
    expectedOutput: "Para entrada 5, imprime 5 x 1 = 5 ... 5 x 10 = 50",
    defaultInput: "5",
    expectedStdout: "5 x 1 = 5\n5 x 2 = 10\n5 x 3 = 15\n5 x 4 = 20\n5 x 5 = 25\n5 x 6 = 30\n5 x 7 = 35\n5 x 8 = 40\n5 x 9 = 45\n5 x 10 = 50",
    tags: ["for", "basico", "matematico"],
  }),
  makeExercise({
    id: "numero-primo",
    title: "Determinar si un numero es primo",
    difficulty: "Intermedio",
    moduleId: "algoritmos",
    xp: 130,
    statement: "Leer un entero n y mostrar 'Primo' si solo es divisible por 1 y por si mismo; si no, mostrar 'No primo'.",
    explanation: "Combina bucle, condicion y una bandera para recordar si aparecio un divisor.",
    thinking: [
      "Un numero menor que 2 no es primo.",
      "Debes buscar divisores entre 2 y raiz de n.",
      "Si encuentras un divisor, ya puedes marcar no primo.",
      "La salida depende de la bandera.",
    ],
    structures: ["if", "for", "bandera booleana", "modulo %"],
    commonMistakes: [
      "Probar divisores hasta n y hacer trabajo innecesario.",
      "Olvidar que 1 no es primo.",
      "Reiniciar la bandera dentro del bucle.",
    ],
    steps: [
      "Lee n.",
      "Si n < 2, no es primo.",
      "Inicializa primo = true.",
      "Recorre posibles divisores.",
      "Si n % divisor == 0, cambia primo a false.",
      "Imprime segun la bandera.",
    ],
    pseudocode: `leer n
si n < 2 -> no primo
primo = verdadero
para divisor desde 2 mientras divisor * divisor <= n
  si n % divisor == 0 -> primo = falso
mostrar resultado`,
    solution: `import java.util.Scanner;

public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    int n = sc.nextInt();
    boolean primo = n >= 2;

    for (int divisor = 2; divisor * divisor <= n && primo; divisor++) {
      if (n % divisor == 0) {
        primo = false;
      }
    }

    System.out.println(primo ? "Primo" : "No primo");
  }
}`,
    lineByLine: [
      "primo inicia como true solo si n es al menos 2.",
      "El for revisa divisores hasta raiz de n usando divisor * divisor <= n.",
      "La condicion && primo permite parar cuando ya se encontro un divisor.",
      "% calcula residuo: si es 0, hay division exacta.",
    ],
    starterCode: `import java.util.Scanner;

public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    int n = sc.nextInt();

    // Decide si n es primo
  }
}`,
    expectedOutput: "Para entrada 29, salida: Primo",
    defaultInput: "29",
    expectedStdout: "Primo",
    tags: ["primos", "bandera", "algoritmos"],
  }),
  makeExercise({
    id: "contar-vocales",
    title: "Contar vocales en un texto",
    difficulty: "Basico",
    moduleId: "strings",
    xp: 80,
    statement: "Leer una linea de texto y mostrar cuantas vocales contiene.",
    explanation: "String se recorre como secuencia de caracteres. Cada caracter se compara contra las vocales.",
    thinking: [
      "Entrada: texto completo.",
      "Normaliza a minusculas.",
      "Recorre indices desde 0 hasta length - 1.",
      "Si el caracter es vocal, aumenta contador.",
    ],
    structures: ["String", "for", "charAt", "contador"],
    commonMistakes: [
      "Usar next() y perder palabras despues del espacio.",
      "No convertir a minusculas.",
      "Usar i <= texto.length().",
    ],
    steps: [
      "Leer con nextLine.",
      "Convertir a lowerCase.",
      "Crear contador.",
      "Recorrer cada caracter.",
      "Usar indexOf para saber si es vocal.",
    ],
    pseudocode: `leer texto
texto = minusculas
vocales = 0
para cada caracter
  si esta en "aeiou"
    vocales++
mostrar vocales`,
    solution: `import java.util.Scanner;

public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    String texto = sc.nextLine().toLowerCase();
    int vocales = 0;

    for (int i = 0; i < texto.length(); i++) {
      char c = texto.charAt(i);
      if ("aeiou".indexOf(c) >= 0) {
        vocales++;
      }
    }

    System.out.println("Vocales: " + vocales);
  }
}`,
    lineByLine: [
      "nextLine conserva espacios.",
      "toLowerCase evita duplicar comparaciones con vocales mayusculas.",
      "charAt(i) obtiene el caracter en la posicion actual.",
      "indexOf retorna -1 si el caracter no esta en las vocales.",
    ],
    starterCode: `import java.util.Scanner;

public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    String texto = sc.nextLine();

    // Cuenta las vocales
  }
}`,
    expectedOutput: "Para entrada Java, salida: Vocales: 2",
    defaultInput: "Java es poderoso",
    expectedStdout: "Vocales: 6",
    tags: ["strings", "contador"],
  }),
  makeExercise({
    id: "palindromo",
    title: "Palindromo ignorando mayusculas",
    difficulty: "Intermedio",
    moduleId: "strings",
    xp: 115,
    statement: "Leer una palabra y mostrar si se lee igual de izquierda a derecha y de derecha a izquierda.",
    explanation: "Puedes comparar caracteres con dos punteros: uno al inicio y otro al final.",
    thinking: [
      "Normaliza a minusculas.",
      "Compara primer caracter con ultimo.",
      "Avanza inicio y retrocede fin.",
      "Si alguna pareja difiere, no es palindromo.",
    ],
    structures: ["String", "while", "dos punteros", "boolean"],
    commonMistakes: [
      "Comparar el String original con ==.",
      "No mover los punteros.",
      "No manejar palabras de longitud impar.",
    ],
    steps: [
      "Lee palabra.",
      "Convierte a minusculas.",
      "Crea izquierda = 0 y derecha = length - 1.",
      "Mientras izquierda < derecha compara.",
      "Actualiza bandera e indices.",
    ],
    pseudocode: `izq = 0
der = longitud - 1
mientras izq < der
  si texto[izq] != texto[der] -> no palindromo
  izq++
  der--`,
    solution: `import java.util.Scanner;

public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    String palabra = sc.nextLine().toLowerCase();
    int izquierda = 0;
    int derecha = palabra.length() - 1;
    boolean palindromo = true;

    while (izquierda < derecha && palindromo) {
      if (palabra.charAt(izquierda) != palabra.charAt(derecha)) {
        palindromo = false;
      }
      izquierda++;
      derecha--;
    }

    System.out.println(palindromo ? "Palindromo" : "No palindromo");
  }
}`,
    lineByLine: [
      "izquierda empieza en el primer indice.",
      "derecha empieza en el ultimo indice.",
      "El while se detiene cuando los punteros se cruzan.",
      "La bandera evita seguir comparando cuando ya fallo.",
    ],
    starterCode: `import java.util.Scanner;

public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    String palabra = sc.nextLine().toLowerCase();

    // Usa dos punteros para decidir
  }
}`,
    expectedOutput: "Para entrada Reconocer, salida: Palindromo",
    defaultInput: "Reconocer",
    expectedStdout: "Palindromo",
    tags: ["strings", "dos punteros"],
  }),
  makeExercise({
    id: "matriz-suma-filas",
    title: "Suma de filas en una matriz",
    difficulty: "Intermedio",
    moduleId: "arrays",
    xp: 130,
    statement: "Leer una matriz de f filas y c columnas. Mostrar la suma de cada fila.",
    explanation: "Una matriz requiere bucles anidados: el externo recorre filas y el interno columnas.",
    thinking: [
      "Entrada: filas, columnas y valores.",
      "Para cada fila reinicias suma en 0.",
      "El bucle interno suma columnas.",
      "La salida de la fila se imprime al terminar esa fila.",
    ],
    structures: ["matriz", "for anidado", "acumulador por fila"],
    commonMistakes: [
      "Reiniciar suma en el lugar incorrecto.",
      "Confundir filas con columnas.",
      "Imprimir antes de terminar la fila.",
    ],
    steps: [
      "Lee f y c.",
      "Crea matriz.",
      "Llena matriz con dos for.",
      "Recorre cada fila.",
      "Suma columnas y muestra.",
    ],
    pseudocode: `para fila
  suma = 0
  para columna
    suma += matriz[fila][columna]
  mostrar suma`,
    solution: `import java.util.Scanner;

public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    int filas = sc.nextInt();
    int columnas = sc.nextInt();
    int[][] matriz = new int[filas][columnas];

    for (int i = 0; i < filas; i++) {
      for (int j = 0; j < columnas; j++) {
        matriz[i][j] = sc.nextInt();
      }
    }

    for (int i = 0; i < filas; i++) {
      int suma = 0;
      for (int j = 0; j < columnas; j++) {
        suma += matriz[i][j];
      }
      System.out.println("Fila " + i + ": " + suma);
    }
  }
}`,
    lineByLine: [
      "matriz[i][j] representa fila i, columna j.",
      "El primer par de for llena la matriz.",
      "suma se reinicia por cada fila.",
      "La impresion va despues del bucle de columnas.",
    ],
    starterCode: `import java.util.Scanner;

public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    int filas = sc.nextInt();
    int columnas = sc.nextInt();

    // Crea la matriz y suma cada fila
  }
}`,
    expectedOutput: "Para entrada 2 3 1 2 3 4 5 6, salida: Fila 0: 6 / Fila 1: 15",
    defaultInput: "2 3 1 2 3 4 5 6",
    expectedStdout: "Fila 0: 6\nFila 1: 15",
    tags: ["matrices", "bucles anidados"],
  }),
  makeExercise({
    id: "clase-cuenta-bancaria",
    title: "Clase Cuenta Bancaria",
    difficulty: "Avanzado",
    moduleId: "poo",
    xp: 170,
    statement: "Crear una clase Cuenta con saldo privado, depositar, retirar y getSaldo. En main probar deposito y retiro.",
    explanation: "El objetivo no es solo calcular: debes proteger el estado y cambiarlo mediante metodos con reglas.",
    thinking: [
      "Sustantivo principal: Cuenta.",
      "Atributo: saldo.",
      "Comportamientos: depositar, retirar, consultar.",
      "Reglas: no aceptar valores negativos ni retirar mas que el saldo.",
    ],
    structures: ["class", "private", "constructor", "metodos", "encapsulacion"],
    commonMistakes: [
      "Hacer saldo public.",
      "No validar retiro.",
      "Meter Scanner dentro de la clase Cuenta.",
    ],
    steps: [
      "Crea clase Cuenta fuera de Main.",
      "Agrega private double saldo.",
      "Crea constructor.",
      "Implementa depositar y retirar con validaciones.",
      "Prueba desde main.",
    ],
    pseudocode: `clase Cuenta
  saldo privado
  depositar(valor): si valor > 0 sumar
  retirar(valor): si valor > 0 y valor <= saldo restar`,
    solution: `public class Main {
  public static void main(String[] args) {
    Cuenta cuenta = new Cuenta(100);
    cuenta.depositar(50);
    cuenta.retirar(30);
    System.out.println("Saldo: " + cuenta.getSaldo());
  }
}

class Cuenta {
  private double saldo;

  Cuenta(double saldoInicial) {
    saldo = Math.max(0, saldoInicial);
  }

  void depositar(double valor) {
    if (valor > 0) saldo += valor;
  }

  void retirar(double valor) {
    if (valor > 0 && valor <= saldo) saldo -= valor;
  }

  double getSaldo() {
    return saldo;
  }
}`,
    lineByLine: [
      "Cuenta es una clase distinta a Main.",
      "saldo es private para impedir cambios directos.",
      "El constructor crea una cuenta valida.",
      "depositar y retirar son la puerta controlada al estado.",
      "getSaldo permite consultar sin modificar.",
    ],
    starterCode: `public class Main {
  public static void main(String[] args) {
    // Crea una Cuenta y prueba sus metodos
  }
}

class Cuenta {
  // Atributo privado y metodos
}`,
    expectedOutput: "Salida: Saldo: 120.0",
    defaultInput: "",
    expectedStdout: "Saldo: 120.0",
    tags: ["poo", "encapsulacion"],
  }),
  makeExercise({
    id: "polimorfismo-empleados",
    title: "Polimorfismo con empleados",
    difficulty: "Avanzado",
    moduleId: "poo",
    xp: 190,
    statement: "Crear una clase abstracta Empleado con calcularPago. Implementar Fijo y PorHoras. Sumar pagos en un arreglo.",
    explanation: "Practica polimorfismo: distintos objetos responden al mismo metodo de formas diferentes.",
    thinking: [
      "Lo comun es que todos son empleados.",
      "Lo variable es como calculan pago.",
      "La clase base define el contrato.",
      "Main recorre Empleado[] sin preguntar subtipo.",
    ],
    structures: ["abstract", "extends", "@Override", "polimorfismo", "array"],
    commonMistakes: [
      "Usar if para preguntar el tipo de empleado.",
      "Olvidar implementar calcularPago.",
      "Duplicar atributos comunes.",
    ],
    steps: [
      "Crear abstract class Empleado.",
      "Declarar abstract double calcularPago().",
      "Crear Fijo y PorHoras.",
      "Sobrescribir calcularPago.",
      "Recorrer arreglo de Empleado.",
    ],
    pseudocode: `total = 0
para cada empleado
  total += empleado.calcularPago()
mostrar total`,
    solution: `public class Main {
  public static void main(String[] args) {
    Empleado[] empleados = {
      new Fijo(2500),
      new PorHoras(40, 20)
    };

    double total = 0;
    for (Empleado empleado : empleados) {
      total += empleado.calcularPago();
    }
    System.out.println("Total: " + total);
  }
}

abstract class Empleado {
  abstract double calcularPago();
}

class Fijo extends Empleado {
  private double salario;
  Fijo(double salario) { this.salario = salario; }
  @Override double calcularPago() { return salario; }
}

class PorHoras extends Empleado {
  private int horas;
  private double valorHora;
  PorHoras(int horas, double valorHora) {
    this.horas = horas;
    this.valorHora = valorHora;
  }
  @Override double calcularPago() { return horas * valorHora; }
}`,
    lineByLine: [
      "Empleado define el tipo comun.",
      "Fijo y PorHoras implementan calculos distintos.",
      "El arreglo guarda subtipos como Empleado.",
      "El for llama calcularPago sin saber el subtipo concreto.",
    ],
    starterCode: `public class Main {
  public static void main(String[] args) {
    // Crea empleados y suma pagos
  }
}

abstract class Empleado {
  // contrato
}`,
    expectedOutput: "Salida: Total: 3300.0",
    expectedStdout: "Total: 3300.0",
    tags: ["poo", "polimorfismo"],
  }),
  makeExercise({
    id: "arraylist-promedio-dinamico",
    title: "Promedio con ArrayList",
    difficulty: "Intermedio",
    moduleId: "colecciones",
    xp: 125,
    statement: "Leer notas hasta ingresar -1. Guardarlas en un ArrayList y mostrar promedio.",
    explanation: "La cantidad de notas no se sabe al inicio, por eso ArrayList encaja mejor que un array fijo.",
    thinking: [
      "Repeticion hasta centinela -1.",
      "Lista dinamica para guardar notas.",
      "Acumulador para sumar.",
      "Promedio = suma / size.",
    ],
    structures: ["ArrayList", "while", "centinela", "promedio"],
    commonMistakes: [
      "Agregar -1 como si fuera nota.",
      "Dividir entre 0 si no hay notas.",
      "Usar length en ArrayList.",
    ],
    steps: [
      "Crear ArrayList<Double>.",
      "Leer primera nota.",
      "Mientras nota != -1, agregar y leer otra.",
      "Sumar con for-each.",
      "Validar si hay notas.",
    ],
    pseudocode: `leer nota
mientras nota != -1
  agregar nota
  leer nota
si lista no vacia
  calcular promedio`,
    solution: `import java.util.ArrayList;
import java.util.Scanner;

public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    ArrayList<Double> notas = new ArrayList<>();
    double nota = sc.nextDouble();

    while (nota != -1) {
      notas.add(nota);
      nota = sc.nextDouble();
    }

    double suma = 0;
    for (double n : notas) suma += n;

    if (notas.isEmpty()) {
      System.out.println("Sin notas");
    } else {
      System.out.println("Promedio: " + (suma / notas.size()));
    }
  }
}`,
    lineByLine: [
      "ArrayList crece con cada nota valida.",
      "-1 es centinela, no se agrega.",
      "isEmpty evita dividir entre cero.",
      "size devuelve cantidad de notas.",
    ],
    starterCode: `import java.util.ArrayList;
import java.util.Scanner;

public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    ArrayList<Double> notas = new ArrayList<>();

    // Lee hasta -1 y calcula promedio
  }
}`,
    expectedOutput: "Para entrada 4.0 3.0 5.0 -1, salida: Promedio: 4.0",
    defaultInput: "4.0 3.0 5.0 -1",
    expectedStdout: "Promedio: 4.0",
    tags: ["ArrayList", "while"],
  }),
  makeExercise({
    id: "inventario-hashmap",
    title: "Inventario con HashMap",
    difficulty: "Avanzado",
    moduleId: "colecciones",
    xp: 165,
    statement: "Leer N productos con codigo y cantidad. Luego leer un codigo y mostrar su cantidad o 'No existe'.",
    explanation: "HashMap permite consultar por codigo sin recorrer toda la lista.",
    thinking: [
      "Clave: codigo.",
      "Valor: cantidad.",
      "put guarda cada producto.",
      "containsKey decide si existe.",
    ],
    structures: ["HashMap", "for", "containsKey", "get"],
    commonMistakes: [
      "Esperar orden en HashMap.",
      "Consultar get y recibir null sin validacion.",
      "Confundir codigo con cantidad.",
    ],
    steps: [
      "Crear HashMap<String, Integer>.",
      "Leer n.",
      "Repetir n veces leyendo codigo y cantidad.",
      "Leer codigo buscado.",
      "Mostrar cantidad si existe.",
    ],
    pseudocode: `para cada producto
  mapa[codigo] = cantidad
leer buscado
si existe -> mostrar
si no -> no existe`,
    solution: `import java.util.HashMap;
import java.util.Scanner;

public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    int n = sc.nextInt();
    HashMap<String, Integer> inventario = new HashMap<>();

    for (int i = 0; i < n; i++) {
      String codigo = sc.next();
      int cantidad = sc.nextInt();
      inventario.put(codigo, cantidad);
    }

    String buscado = sc.next();
    if (inventario.containsKey(buscado)) {
      System.out.println("Cantidad: " + inventario.get(buscado));
    } else {
      System.out.println("No existe");
    }
  }
}`,
    lineByLine: [
      "HashMap relaciona codigo con cantidad.",
      "put reemplaza la cantidad si el codigo se repite.",
      "containsKey evita consultar una clave inexistente.",
      "get recupera el valor asociado.",
    ],
    starterCode: `import java.util.HashMap;
import java.util.Scanner;

public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);

    // Construye el inventario y consulta
  }
}`,
    expectedOutput: "Para entrada 2 A1 5 B2 9 B2, salida: Cantidad: 9",
    defaultInput: "2 A1 5 B2 9 B2",
    expectedStdout: "Cantidad: 9",
    tags: ["HashMap", "busqueda"],
  }),
  makeExercise({
    id: "detectar-duplicados",
    title: "Detectar duplicados con HashSet",
    difficulty: "Avanzado",
    moduleId: "algoritmos",
    xp: 155,
    statement: "Leer N enteros y mostrar 'Hay duplicados' si algun numero se repite; si no, 'Sin duplicados'.",
    explanation: "HashSet recuerda valores ya vistos y evita un doble for.",
    thinking: [
      "Debes recordar numeros vistos.",
      "Si un numero ya estaba, encontraste duplicado.",
      "HashSet responde contains rapidamente.",
      "La bandera guarda el resultado.",
    ],
    structures: ["HashSet", "for", "bandera", "contains"],
    commonMistakes: [
      "Usar doble for sin necesidad.",
      "Agregar antes de comprobar y detectar todo como duplicado.",
      "No detener la logica cuando ya se encontro duplicado.",
    ],
    steps: [
      "Crear HashSet<Integer>.",
      "Leer n.",
      "Por cada numero, comprobar contains.",
      "Si existe, bandera true.",
      "Si no existe, agregar.",
    ],
    pseudocode: `vistos = conjunto
duplicado = falso
para cada numero
  si vistos contiene numero -> duplicado = verdadero
  si no -> agregar`,
    solution: `import java.util.HashSet;
import java.util.Scanner;

public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    int n = sc.nextInt();
    HashSet<Integer> vistos = new HashSet<>();
    boolean duplicado = false;

    for (int i = 0; i < n; i++) {
      int numero = sc.nextInt();
      if (vistos.contains(numero)) {
        duplicado = true;
      } else {
        vistos.add(numero);
      }
    }

    System.out.println(duplicado ? "Hay duplicados" : "Sin duplicados");
  }
}`,
    lineByLine: [
      "HashSet almacena valores unicos.",
      "contains revisa si el numero ya fue visto.",
      "Solo agregas cuando aun no estaba.",
      "La salida usa la bandera duplicado.",
    ],
    starterCode: `import java.util.HashSet;
import java.util.Scanner;

public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);

    // Detecta si hay repetidos
  }
}`,
    expectedOutput: "Para entrada 5 1 8 3 8 2, salida: Hay duplicados",
    defaultInput: "5 1 8 3 8 2",
    expectedStdout: "Hay duplicados",
    tags: ["HashSet", "complejidad"],
  }),
  makeExercise({
    id: "factorial-recursivo",
    title: "Factorial recursivo",
    difficulty: "Intermedio",
    moduleId: "algoritmos",
    xp: 135,
    statement: "Crear un metodo recursivo factorial(n). Leer n y mostrar el resultado.",
    explanation: "Recursividad necesita caso base y una llamada que reduzca el problema.",
    thinking: [
      "Caso base: factorial(0) o factorial(1) es 1.",
      "Caso recursivo: n * factorial(n - 1).",
      "Cada llamada se acerca al caso base.",
      "main solo lee y muestra.",
    ],
    structures: ["metodo static", "recursividad", "return", "caso base"],
    commonMistakes: [
      "No escribir caso base.",
      "Llamar factorial(n) dentro de factorial(n).",
      "Usar int con numeros demasiado grandes.",
    ],
    steps: [
      "Crear static long factorial(int n).",
      "Si n <= 1 retornar 1.",
      "Retornar n * factorial(n - 1).",
      "Leer n en main y mostrar.",
    ],
    pseudocode: `factorial(n)
  si n <= 1 retornar 1
  retornar n * factorial(n - 1)`,
    solution: `import java.util.Scanner;

public class Main {
  static long factorial(int n) {
    if (n <= 1) return 1;
    return n * factorial(n - 1);
  }

  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    int n = sc.nextInt();
    System.out.println(factorial(n));
  }
}`,
    lineByLine: [
      "factorial esta fuera de main pero dentro de Main.",
      "El caso base detiene las llamadas.",
      "n - 1 reduce el problema.",
      "main llama el metodo una vez.",
    ],
    starterCode: `import java.util.Scanner;

public class Main {
  // Crea factorial recursivo

  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    int n = sc.nextInt();
  }
}`,
    expectedOutput: "Para entrada 5, salida: 120",
    defaultInput: "5",
    expectedStdout: "120",
    tags: ["recursividad", "metodos"],
  }),
  makeExercise({
    id: "validar-entero-excepcion",
    title: "Validar entero con excepcion",
    difficulty: "Intermedio",
    moduleId: "java-avanzado",
    xp: 120,
    statement: "Leer un texto e intentar convertirlo a entero. Si falla, mostrar 'Entrada invalida'.",
    explanation: "Manejar excepciones evita que el programa termine abruptamente por una entrada incorrecta.",
    thinking: [
      "La conversion puede fallar.",
      "try envuelve la conversion.",
      "catch responde al error especifico.",
      "El usuario recibe un mensaje comprensible.",
    ],
    structures: ["try", "catch", "NumberFormatException", "Integer.parseInt"],
    commonMistakes: [
      "Capturar Exception sin motivo.",
      "Dejar catch vacio.",
      "Leer con nextInt cuando quieres practicar conversion desde texto.",
    ],
    steps: [
      "Leer texto con nextLine.",
      "Intentar parseInt en try.",
      "Mostrar numero si funciona.",
      "Capturar NumberFormatException si falla.",
    ],
    pseudocode: `intentar convertir
si funciona mostrar numero
si falla mostrar entrada invalida`,
    solution: `import java.util.Scanner;

public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    String texto = sc.nextLine();

    try {
      int numero = Integer.parseInt(texto);
      System.out.println("Numero: " + numero);
    } catch (NumberFormatException error) {
      System.out.println("Entrada invalida");
    }
  }
}`,
    lineByLine: [
      "texto guarda lo que el usuario escribio.",
      "parseInt intenta convertirlo.",
      "Si parseInt falla, salta al catch.",
      "El catch evita que el programa se rompa.",
    ],
    starterCode: `import java.util.Scanner;

public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    String texto = sc.nextLine();

    // Valida con try/catch
  }
}`,
    expectedOutput: "Para entrada abc, salida: Entrada invalida",
    defaultInput: "abc",
    expectedStdout: "Entrada invalida",
    tags: ["excepciones", "avanzado"],
  }),
  makeExercise({
    id: "proyecto-gestor-tareas",
    title: "Mini proyecto: gestor de tareas",
    difficulty: "Avanzado",
    moduleId: "proyectos",
    xp: 220,
    statement: "Crear una clase Tarea y una lista de tareas. Agregar dos tareas y marcar una como completada.",
    explanation: "Es un proyecto pequeno que junta POO, ArrayList y estado.",
    thinking: [
      "Entidad: Tarea.",
      "Atributos: descripcion y completada.",
      "Lista: ArrayList<Tarea>.",
      "Acciones: agregar, completar, imprimir.",
    ],
    structures: ["class", "ArrayList", "metodos", "estado boolean"],
    commonMistakes: [
      "Guardar solo Strings y no poder marcar completada.",
      "Hacer atributos publicos.",
      "No separar imprimir de cambiar estado.",
    ],
    steps: [
      "Crear clase Tarea.",
      "Crear constructor con descripcion.",
      "Crear completar().",
      "Crear toString().",
      "En main agregar tareas y mostrarlas.",
    ],
    pseudocode: `lista tareas
agregar tarea
completar primera
mostrar todas`,
    solution: `import java.util.ArrayList;

public class Main {
  public static void main(String[] args) {
    ArrayList<Tarea> tareas = new ArrayList<>();
    tareas.add(new Tarea("Estudiar bucles"));
    tareas.add(new Tarea("Practicar POO"));
    tareas.get(0).completar();

    for (Tarea tarea : tareas) {
      System.out.println(tarea);
    }
  }
}

class Tarea {
  private String descripcion;
  private boolean completada;

  Tarea(String descripcion) {
    this.descripcion = descripcion;
    this.completada = false;
  }

  void completar() {
    completada = true;
  }

  public String toString() {
    return (completada ? "[x] " : "[ ] ") + descripcion;
  }
}`,
    lineByLine: [
      "ArrayList guarda objetos Tarea.",
      "Cada Tarea recuerda descripcion y estado.",
      "completar cambia el estado interno.",
      "toString define como se imprime una tarea.",
    ],
    starterCode: `import java.util.ArrayList;

public class Main {
  public static void main(String[] args) {
    ArrayList<Tarea> tareas = new ArrayList<>();
    // Agrega, completa y muestra
  }
}

class Tarea {
  // descripcion, completada, completar, toString
}`,
    expectedOutput: "Salida con dos tareas, la primera marcada [x].",
    expectedStdout: "[x] Estudiar bucles\n[ ] Practicar POO",
    tags: ["proyecto", "poo", "ArrayList"],
  }),
];

type DrillSeed = {
  id: string;
  title: string;
  difficulty: PracticeExercise["difficulty"];
  moduleId: string;
  xp: number;
  statement: string;
  structures: string[];
  pseudocode: string;
  starterCode: string;
  solution: string;
  defaultInput?: string;
  expectedStdout?: string;
  expectedOutput: string;
};

const createDrill = (seed: DrillSeed): PracticeExercise => ({
  id: seed.id,
  title: seed.title,
  difficulty: seed.difficulty,
  moduleId: seed.moduleId,
  xp: seed.xp,
  statement: seed.statement,
  explanation:
    "Este reto esta disenado para practicar logica real: primero separa entrada, proceso, estructura de control y salida; luego traduce cada paso a Java.",
  thinking: [
    "Entrada: identifica exactamente que datos llegan.",
    "Proceso: escribe que calculo, comparacion o recorrido necesitas.",
    `Estructuras candidatas: ${seed.structures.join(", ")}.`,
    "Salida: define el mensaje exacto antes de programar.",
  ],
  structures: seed.structures,
  commonMistakes: [
    "Programar antes de hacer una prueba de escritorio.",
    "Imprimir dentro de un bucle cuando el resultado debe salir al final.",
    "No probar casos limite como 0, 1, negativos, texto vacio o listas sin datos.",
  ],
  steps: [
    "Reescribe el enunciado con tus palabras.",
    "Marca entradas y salidas.",
    "Elige la estructura principal.",
    "Codifica una version minima.",
    "Ejecuta con el caso de prueba y corrige desde el primer error.",
  ],
  pseudocode: seed.pseudocode,
  solution: seed.solution,
  lineByLine: [
    "La lectura convierte el enunciado en datos concretos.",
    "Las variables guardan el estado que necesitas recordar.",
    "La estructura de control representa la logica del problema.",
    "La impresion final muestra el resultado ya calculado.",
  ],
  starterCode: seed.starterCode,
  expectedOutput: seed.expectedOutput,
  defaultInput: seed.defaultInput,
  expectedStdout: seed.expectedStdout,
  tags: seed.structures,
});

const drillPracticeExercises: PracticeExercise[] = [
  createDrill({
    id: "par-impar-cero",
    title: "Clasificar par, impar o cero",
    difficulty: "Basico",
    moduleId: "condicionales",
    xp: 65,
    statement: "Leer un entero. Mostrar 'Cero', 'Par' o 'Impar' segun corresponda.",
    structures: ["if", "else if", "modulo"],
    pseudocode: `leer n
si n == 0 -> Cero
si n % 2 == 0 -> Par
si no -> Impar`,
    starterCode: `import java.util.Scanner;

public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    int n = sc.nextInt();
    // clasifica n
  }
}`,
    solution: `import java.util.Scanner;

public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    int n = sc.nextInt();
    if (n == 0) {
      System.out.println("Cero");
    } else if (n % 2 == 0) {
      System.out.println("Par");
    } else {
      System.out.println("Impar");
    }
  }
}`,
    defaultInput: "12",
    expectedStdout: "Par",
    expectedOutput: "Para entrada 12, salida: Par",
  }),
  createDrill({
    id: "mayor-tres-numeros",
    title: "Mayor de tres numeros",
    difficulty: "Basico",
    moduleId: "condicionales",
    xp: 75,
    statement: "Leer tres enteros y mostrar el mayor.",
    structures: ["if", "maximo", "variables"],
    pseudocode: `mayor = a
si b > mayor -> mayor = b
si c > mayor -> mayor = c
mostrar mayor`,
    starterCode: `import java.util.Scanner;

public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    int a = sc.nextInt();
    int b = sc.nextInt();
    int c = sc.nextInt();
    // encuentra el mayor
  }
}`,
    solution: `import java.util.Scanner;

public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    int a = sc.nextInt();
    int b = sc.nextInt();
    int c = sc.nextInt();
    int mayor = a;
    if (b > mayor) mayor = b;
    if (c > mayor) mayor = c;
    System.out.println("Mayor: " + mayor);
  }
}`,
    defaultInput: "8 19 4",
    expectedStdout: "Mayor: 19",
    expectedOutput: "Para entrada 8 19 4, salida: Mayor: 19",
  }),
  createDrill({
    id: "suma-pares-rango",
    title: "Suma de pares en un rango",
    difficulty: "Intermedio",
    moduleId: "bucles",
    xp: 105,
    statement: "Leer inicio y fin. Sumar los numeros pares dentro del rango inclusivo.",
    structures: ["for", "if", "acumulador", "modulo"],
    pseudocode: `suma = 0
para n desde inicio hasta fin
  si n es par -> suma += n
mostrar suma`,
    starterCode: `import java.util.Scanner;

public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    int inicio = sc.nextInt();
    int fin = sc.nextInt();
    // suma pares
  }
}`,
    solution: `import java.util.Scanner;

public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    int inicio = sc.nextInt();
    int fin = sc.nextInt();
    int suma = 0;
    for (int n = inicio; n <= fin; n++) {
      if (n % 2 == 0) suma += n;
    }
    System.out.println("Suma: " + suma);
  }
}`,
    defaultInput: "1 10",
    expectedStdout: "Suma: 30",
    expectedOutput: "Para entrada 1 10, salida: Suma: 30",
  }),
  createDrill({
    id: "fibonacci-iterativo",
    title: "Fibonacci iterativo",
    difficulty: "Intermedio",
    moduleId: "bucles",
    xp: 125,
    statement: "Leer n y mostrar los primeros n numeros de Fibonacci separados por espacio.",
    structures: ["for", "variables temporales", "secuencia"],
    pseudocode: `a = 0, b = 1
repetir n veces
  mostrar a
  siguiente = a + b
  a = b
  b = siguiente`,
    starterCode: `import java.util.Scanner;

public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    int n = sc.nextInt();
    // imprime fibonacci
  }
}`,
    solution: `import java.util.Scanner;

public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    int n = sc.nextInt();
    int a = 0;
    int b = 1;
    for (int i = 0; i < n; i++) {
      System.out.print(a);
      if (i < n - 1) System.out.print(" ");
      int siguiente = a + b;
      a = b;
      b = siguiente;
    }
  }
}`,
    defaultInput: "7",
    expectedStdout: "0 1 1 2 3 5 8",
    expectedOutput: "Para entrada 7, salida: 0 1 1 2 3 5 8",
  }),
  createDrill({
    id: "buscar-en-array",
    title: "Buscar un valor en un arreglo",
    difficulty: "Intermedio",
    moduleId: "arrays",
    xp: 115,
    statement: "Leer N, luego N enteros y un objetivo. Mostrar la posicion del objetivo o -1 si no existe.",
    structures: ["array", "for", "busqueda lineal", "bandera"],
    pseudocode: `posicion = -1
para cada indice
  si arreglo[i] == objetivo y posicion == -1
    posicion = i
mostrar posicion`,
    starterCode: `import java.util.Scanner;

public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    int n = sc.nextInt();
    int[] datos = new int[n];
    // llena y busca
  }
}`,
    solution: `import java.util.Scanner;

public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    int n = sc.nextInt();
    int[] datos = new int[n];
    for (int i = 0; i < n; i++) datos[i] = sc.nextInt();
    int objetivo = sc.nextInt();
    int posicion = -1;
    for (int i = 0; i < datos.length && posicion == -1; i++) {
      if (datos[i] == objetivo) posicion = i;
    }
    System.out.println(posicion);
  }
}`,
    defaultInput: "5 4 8 15 16 23 16",
    expectedStdout: "3",
    expectedOutput: "Para entrada 5 4 8 15 16 23 16, salida: 3",
  }),
  createDrill({
    id: "invertir-array",
    title: "Invertir un arreglo",
    difficulty: "Intermedio",
    moduleId: "arrays",
    xp: 125,
    statement: "Leer N enteros e imprimirlos en orden inverso.",
    structures: ["array", "for descendente", "indices"],
    pseudocode: `llenar arreglo
para i desde n - 1 hasta 0
  imprimir arreglo[i]`,
    starterCode: `import java.util.Scanner;

public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    int n = sc.nextInt();
    int[] datos = new int[n];
    // imprime inverso
  }
}`,
    solution: `import java.util.Scanner;

public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    int n = sc.nextInt();
    int[] datos = new int[n];
    for (int i = 0; i < n; i++) datos[i] = sc.nextInt();
    for (int i = n - 1; i >= 0; i--) {
      System.out.print(datos[i]);
      if (i > 0) System.out.print(" ");
    }
  }
}`,
    defaultInput: "4 10 20 30 40",
    expectedStdout: "40 30 20 10",
    expectedOutput: "Para entrada 4 10 20 30 40, salida: 40 30 20 10",
  }),
  createDrill({
    id: "contar-palabras",
    title: "Contar palabras en una frase",
    difficulty: "Intermedio",
    moduleId: "strings",
    xp: 110,
    statement: "Leer una frase y mostrar cuantas palabras tiene. Ignorar espacios repetidos al inicio, medio o final.",
    structures: ["String", "trim", "split", "validacion"],
    pseudocode: `frase = trim
si frase vacia -> 0
si no -> split por uno o mas espacios`,
    starterCode: `import java.util.Scanner;

public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    String frase = sc.nextLine();
    // cuenta palabras
  }
}`,
    solution: `import java.util.Scanner;

public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    String frase = sc.nextLine().trim();
    if (frase.isEmpty()) {
      System.out.println(0);
    } else {
      System.out.println(frase.split("\\\\s+").length);
    }
  }
}`,
    defaultInput: "  Java   con logica real  ",
    expectedStdout: "4",
    expectedOutput: "Para entrada 'Java con logica real', salida: 4",
  }),
  createDrill({
    id: "sumar-csv",
    title: "Sumar numeros separados por coma",
    difficulty: "Intermedio",
    moduleId: "strings",
    xp: 120,
    statement: "Leer una linea con enteros separados por coma y mostrar la suma.",
    structures: ["String", "split", "parseInt", "acumulador"],
    pseudocode: `partes = linea.split(",")
suma = 0
para cada parte
  suma += convertir parte limpia`,
    starterCode: `import java.util.Scanner;

public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    String linea = sc.nextLine();
    // suma CSV
  }
}`,
    solution: `import java.util.Scanner;

public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    String linea = sc.nextLine();
    String[] partes = linea.split(",");
    int suma = 0;
    for (String parte : partes) {
      suma += Integer.parseInt(parte.trim());
    }
    System.out.println("Suma: " + suma);
  }
}`,
    defaultInput: "10, 20, 5",
    expectedStdout: "Suma: 35",
    expectedOutput: "Para entrada 10, 20, 5, salida: Suma: 35",
  }),
  createDrill({
    id: "metodo-es-par",
    title: "Metodo esPar",
    difficulty: "Basico",
    moduleId: "metodos",
    xp: 85,
    statement: "Crear un metodo static boolean esPar(int n). Leer n y mostrar 'Par' o 'Impar'.",
    structures: ["metodo", "boolean", "return", "if"],
    pseudocode: `esPar(n) retorna n % 2 == 0
leer n
mostrar segun esPar(n)`,
    starterCode: `import java.util.Scanner;

public class Main {
  // crea esPar

  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    int n = sc.nextInt();
  }
}`,
    solution: `import java.util.Scanner;

public class Main {
  static boolean esPar(int n) {
    return n % 2 == 0;
  }

  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    int n = sc.nextInt();
    System.out.println(esPar(n) ? "Par" : "Impar");
  }
}`,
    defaultInput: "9",
    expectedStdout: "Impar",
    expectedOutput: "Para entrada 9, salida: Impar",
  }),
  createDrill({
    id: "stack-parentesis",
    title: "Validar parentesis con Stack",
    difficulty: "Avanzado",
    moduleId: "colecciones",
    xp: 180,
    statement: "Leer una cadena con parentesis y mostrar 'Balanceado' si cada '(' tiene su ')'.",
    structures: ["Stack", "String", "for", "validacion"],
    pseudocode: `para cada caracter
  si '(' apilar
  si ')' y pila vacia -> mal
  si ')' desapilar
al final pila vacia -> balanceado`,
    starterCode: `import java.util.Scanner;
import java.util.Stack;

public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    String texto = sc.nextLine();
    // valida parentesis
  }
}`,
    solution: `import java.util.Scanner;
import java.util.Stack;

public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    String texto = sc.nextLine();
    Stack<Character> pila = new Stack<>();
    boolean ok = true;

    for (int i = 0; i < texto.length(); i++) {
      char c = texto.charAt(i);
      if (c == '(') pila.push(c);
      if (c == ')') {
        if (pila.isEmpty()) ok = false;
        else pila.pop();
      }
    }

    System.out.println(ok && pila.isEmpty() ? "Balanceado" : "No balanceado");
  }
}`,
    defaultInput: "(a+b)*(c+d)",
    expectedStdout: "Balanceado",
    expectedOutput: "Para entrada (a+b)*(c+d), salida: Balanceado",
  }),
  createDrill({
    id: "queue-turnos",
    title: "Simular turnos con Queue",
    difficulty: "Avanzado",
    moduleId: "colecciones",
    xp: 170,
    statement: "Leer N nombres, agregarlos a una cola y atenderlos en orden mostrando cada nombre.",
    structures: ["Queue", "LinkedList", "offer", "poll", "while"],
    pseudocode: `leer nombres y encolar
mientras cola no vacia
  atender poll()`,
    starterCode: `import java.util.LinkedList;
import java.util.Queue;
import java.util.Scanner;

public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    // simula cola
  }
}`,
    solution: `import java.util.LinkedList;
import java.util.Queue;
import java.util.Scanner;

public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    int n = sc.nextInt();
    Queue<String> cola = new LinkedList<>();
    for (int i = 0; i < n; i++) {
      cola.offer(sc.next());
    }
    while (!cola.isEmpty()) {
      System.out.println("Atendiendo: " + cola.poll());
    }
  }
}`,
    defaultInput: "3 Ana Luis Mia",
    expectedStdout: "Atendiendo: Ana\nAtendiendo: Luis\nAtendiendo: Mia",
    expectedOutput: "Atiende los nombres en el mismo orden en que llegaron.",
  }),
  createDrill({
    id: "busqueda-binaria",
    title: "Busqueda binaria",
    difficulty: "Avanzado",
    moduleId: "algoritmos",
    xp: 190,
    statement: "Leer N numeros ordenados y un objetivo. Mostrar la posicion usando busqueda binaria o -1.",
    structures: ["array", "while", "busqueda binaria", "indices"],
    pseudocode: `izq = 0, der = n - 1
mientras izq <= der
  medio = (izq + der) / 2
  ajustar mitad`,
    starterCode: `import java.util.Scanner;

public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    int n = sc.nextInt();
    int[] datos = new int[n];
    // busqueda binaria
  }
}`,
    solution: `import java.util.Scanner;

public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    int n = sc.nextInt();
    int[] datos = new int[n];
    for (int i = 0; i < n; i++) datos[i] = sc.nextInt();
    int objetivo = sc.nextInt();
    int izquierda = 0;
    int derecha = n - 1;
    int posicion = -1;

    while (izquierda <= derecha && posicion == -1) {
      int medio = izquierda + (derecha - izquierda) / 2;
      if (datos[medio] == objetivo) posicion = medio;
      else if (datos[medio] < objetivo) izquierda = medio + 1;
      else derecha = medio - 1;
    }

    System.out.println(posicion);
  }
}`,
    defaultInput: "6 2 4 7 9 12 20 9",
    expectedStdout: "3",
    expectedOutput: "Para entrada ordenada y objetivo 9, salida: 3",
  }),
  createDrill({
    id: "ordenar-burbuja",
    title: "Ordenamiento burbuja didactico",
    difficulty: "Avanzado",
    moduleId: "algoritmos",
    xp: 185,
    statement: "Leer N enteros, ordenarlos ascendentemente con burbuja e imprimirlos.",
    structures: ["array", "for anidado", "swap", "ordenamiento"],
    pseudocode: `para pasadas
  para pares vecinos
    si estan en orden incorrecto, intercambiar`,
    starterCode: `import java.util.Scanner;

public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    int n = sc.nextInt();
    int[] datos = new int[n];
    // ordena
  }
}`,
    solution: `import java.util.Scanner;

public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    int n = sc.nextInt();
    int[] datos = new int[n];
    for (int i = 0; i < n; i++) datos[i] = sc.nextInt();

    for (int pasada = 0; pasada < n - 1; pasada++) {
      for (int i = 0; i < n - 1 - pasada; i++) {
        if (datos[i] > datos[i + 1]) {
          int temp = datos[i];
          datos[i] = datos[i + 1];
          datos[i + 1] = temp;
        }
      }
    }

    for (int i = 0; i < n; i++) {
      System.out.print(datos[i]);
      if (i < n - 1) System.out.print(" ");
    }
  }
}`,
    defaultInput: "5 9 1 5 2 8",
    expectedStdout: "1 2 5 8 9",
    expectedOutput: "Para entrada 9 1 5 2 8, salida: 1 2 5 8 9",
  }),
  createDrill({
    id: "switch-calculadora",
    title: "Calculadora con switch",
    difficulty: "Basico",
    moduleId: "condicionales",
    xp: 90,
    statement: "Leer dos numeros y un operador (+, -, *, /). Mostrar el resultado o 'Operacion invalida'.",
    structures: ["switch", "double", "validacion division"],
    pseudocode: `leer a, b, op
segun op calcular
si division por cero -> invalida`,
    starterCode: `import java.util.Scanner;

public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    double a = sc.nextDouble();
    double b = sc.nextDouble();
    String op = sc.next();
    // calcula
  }
}`,
    solution: `import java.util.Scanner;

public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    double a = sc.nextDouble();
    double b = sc.nextDouble();
    String op = sc.next();

    switch (op) {
      case "+" -> System.out.println(a + b);
      case "-" -> System.out.println(a - b);
      case "*" -> System.out.println(a * b);
      case "/" -> {
        if (b == 0) System.out.println("Operacion invalida");
        else System.out.println(a / b);
      }
      default -> System.out.println("Operacion invalida");
    }
  }
}`,
    defaultInput: "10 2 /",
    expectedStdout: "5.0",
    expectedOutput: "Para entrada 10 2 /, salida: 5.0",
  }),
];

const moduleIdsWithExercise = new Set([
  ...basePracticeExercises.map((exercise) => exercise.moduleId),
  ...advancedPracticeExercises.map((exercise) => exercise.moduleId),
  ...drillPracticeExercises.map((exercise) => exercise.moduleId),
]);

export const practiceExercises: PracticeExercise[] = [
  ...basePracticeExercises,
  ...advancedPracticeExercises,
  ...drillPracticeExercises,
];

export const courseModulesWithPractice = courseModules.map((module) => ({
  ...module,
  hasPractice: moduleIdsWithExercise.has(module.id),
}));

export const thinkingFramework = [
  {
    title: "Traduccion en cuatro cajas",
    body: "Todo ejercicio pasa por entrada, proceso, control de flujo y salida. Si alguna caja esta vacia, no programes todavia.",
  },
  {
    title: "Prueba de escritorio",
    body: "Ejecuta tu algoritmo con valores pequenos y actualiza variables a mano. Es el antidoto contra errores invisibles.",
  },
  {
    title: "Estructura minima",
    body: "No elijas una estructura por costumbre. Elige la mas pequena que representa el enunciado.",
  },
  {
    title: "Explicacion antes de solucion",
    body: "Si puedes explicar por que usas un for, un if o un acumulador, ya estas cerca del codigo correcto.",
  },
];

export const achievements: Achievement[] = [
  {
    id: "primer-paso",
    name: "Primer paso claro",
    description: "Completa tu primera leccion sin saltarte la explicacion.",
    xpRequired: 60,
  },
  {
    id: "debugger-mental",
    name: "Debugger mental",
    description: "Acumula 180 XP analizando errores antes de pedir la solucion.",
    xpRequired: 180,
  },
  {
    id: "for-sin-miedo",
    name: "For sin miedo",
    description: "Supera 320 XP y desbloquea practica de bucles.",
    xpRequired: 320,
  },
  {
    id: "logica-firme",
    name: "Logica firme",
    description: "Llega a 600 XP y domina el mapa de pensamiento.",
    xpRequired: 600,
  },
];

export const leaderboard = [
  { name: "Valentina R.", xp: 1840, streak: 18 },
  { name: "Carlos M.", xp: 1620, streak: 15 },
  { name: "Tu progreso", xp: 0, streak: 0 },
  { name: "Sofia P.", xp: 1180, streak: 11 },
  { name: "Andres L.", xp: 970, streak: 8 },
];
