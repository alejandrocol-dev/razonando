// Notas: la guía rápida con todas las fórmulas de la materia (una pestaña por unidad), de qué está hecha la guía,
// las diferencias y erratas que se encontraron en los apuntes (plegadas, documentadas, no resueltas inventando),
// la notación que se usa y el avance guardado.

import { h } from '../nucleo/dom.js';
import { rico, tabla, TABLA } from '../temario/redaccion.js';
import { segmentado } from '../widgets/comunes.js';
import { creditos } from './creditos.js';
import { UNIDADES } from '../temario/temario.js';
import * as avance from '../nucleo/progreso.js';

// Los bloques con tablas anchas ocupan las dos columnas.
const ancho = (el) => { el.classList.add('ancho'); return el; };
const bloque = (titulo, ...hijos) => h('div', { class: 'guia-bloque' }, h('h3', {}, rico(titulo)), ...hijos);

// La guía rápida: lo que conviene tener a mano para resolver, unidad por unidad, con la notación de las lecciones.
const GUIA = {
  1: () => [
    bloque('Los conectivos', TABLA`
      @compacta centrada guia-tv
      $p$ | $q$ | $\neg p$ | $p \land q$ | $p \lor q$ | $p \veebar q$ | $p \to q$ | $p \leftrightarrow q$
      0 | 0 | 1 | 0 | 0 | 0 | 1 | 1
      0 | 1 | 1 | 0 | 1 | 1 | 1 | 0
      1 | 0 | 0 | 0 | 1 | 1 | 0 | 0
      1 | 1 | 0 | 1 | 1 | 0 | 1 | 1
    `, h('p', { class: 'guia-pie' }, rico('Jerarquía, de mayor a menor: $\\neg$, $\\land$, $\\lor$ y $\\veebar$, $\\to$, $\\leftrightarrow$. Con $n$ variables, la tabla tiene $2^n$ renglones.'))),
    ancho(bloque('Leyes lógicas', TABLA`
      @compacta guia-leyes
      Con $\land$ | Con $\lor$ | Ley
      $\neg\neg p \Leftrightarrow p$ | | Doble negación
      $p \land p \Leftrightarrow p$ | $p \lor p \Leftrightarrow p$ | Idempotencia
      $p \land q \Leftrightarrow q \land p$ | $p \lor q \Leftrightarrow q \lor p$ | Conmutativas
      $(p \land q) \land r \Leftrightarrow p \land (q \land r)$ | $(p \lor q) \lor r \Leftrightarrow p \lor (q \lor r)$ | Asociativas
      $p \land (q \lor r) \Leftrightarrow (p \land q) \lor (p \land r)$ | $p \lor (q \land r) \Leftrightarrow (p \lor q) \land (p \lor r)$ | Distributivas
      $p \land (p \lor q) \Leftrightarrow p$ | $p \lor (p \land q) \Leftrightarrow p$ | Absorción
      $\neg(p \land q) \Leftrightarrow \neg p \lor \neg q$ | $\neg(p \lor q) \Leftrightarrow \neg p \land \neg q$ | De Morgan
      $p \land V \Leftrightarrow p$ | $p \lor F \Leftrightarrow p$ | Neutros
      $p \land F \Leftrightarrow F$ | $p \lor V \Leftrightarrow V$ | Dominación
      $p \land \neg p \Leftrightarrow F$ | $p \lor \neg p \Leftrightarrow V$ | Inversos
    `)),
    bloque('Las otras flechas', TABLA`
      @compacta guia-leyes
      Equivalencia | Ley
      $p \to q \Leftrightarrow \neg p \lor q$ | Del condicional
      $p \to q \Leftrightarrow \neg q \to \neg p$ | Contrarrecíproco
      $\neg(p \to q) \Leftrightarrow p \land \neg q$ | Negación del condicional
      $p \leftrightarrow q \Leftrightarrow (p \to q) \land (q \to p)$ | Del bicondicional
      $\neg(p \leftrightarrow q) \Leftrightarrow (p \land \neg q) \lor (q \land \neg p)$ | Negación del bicondicional
      $p \veebar q \Leftrightarrow (p \land \neg q) \lor (q \land \neg p)$ | De la excluyente
    `),
    bloque('Reglas de inferencia', TABLA`
      @compacta
      Regla | Implicación
      Modus ponens (MP) | $[(p \to q) \land p] \Rightarrow q$
      Modus tollens (MT) | $[(p \to q) \land \neg q] \Rightarrow \neg p$
      Silogismo hipotético (SH) | $[(p \to q) \land (q \to r)] \Rightarrow (p \to r)$
      Silogismo disyuntivo (SD) | $[(p \lor q) \land \neg q] \Rightarrow p$
      Simplificación | $p \land q \Rightarrow p$
      Adición | $p \Rightarrow p \lor q$
      Combinación conjuntiva | $p,\ q \Rightarrow p \land q$
    `),
    bloque('Equivalencia, implicación y validez', TABLA`
      @compacta
      Se cumple… | si y solo si…
      $A \Leftrightarrow B$ | $A \leftrightarrow B$ es tautología
      $A \Rightarrow B$ | $A \to B$ es tautología
      $P_1, \dots, P_n \therefore C$ es válido | $(P_1 \land \dots \land P_n) \Rightarrow C$
      Por la contrarrecíproca | se prueba $\neg C \Rightarrow \neg(P_1 \land \dots \land P_n)$
    `),
    bloque('Cuantificadores', TABLA`
      @compacta
      Fórmula | Es verdadera si… | Su negación
      $\forall x,\ p(x)$ | todos la cumplen (falsa con un contraejemplo) | $\exists x,\ \neg p(x)$
      $\exists x,\ p(x)$ | al menos uno la cumple (alcanza un ejemplo) | $\forall x,\ \neg p(x)$
    `, h('p', { class: 'guia-pie' }, rico('«Ningún $x$ cumple $p$» es $\\forall x,\\ \\neg p(x)$, no $\\neg\\forall x,\\ p(x)$.'))),
    bloque('Circuitos y compuertas', TABLA`
      @compacta
      Llaves | Compuerta | Conectivo | Se escribe
      En serie | AND | $p \land q$ | $p \cdot q$
      En paralelo | OR | $p \lor q$ | $p + q$
      Llave negada | NOT | $\neg p$ | $\neg p$
      — | XOR | $p \veebar q$ | $p \oplus q$
    `),
  ],
  2: () => [
    bloque('Operaciones', TABLA`
      @compacta
      Operación | $x$ está si…
      $A \cup B$ | $x \in A \lor x \in B$
      $A \cap B$ | $x \in A \land x \in B$
      $A - B$ | $x \in A \land x \notin B$
      $A'$ | $x \notin A$
      $A \oplus B$ | $x \in A \veebar x \in B$
      $A \times B$ | pares $(a, b)$ con $a \in A$, $b \in B$
    `),
    ancho(bloque('Leyes de conjuntos', TABLA`
      @compacta guia-leyes
      Con $\cup$ | Con $\cap$ | Ley
      $A \cup (B \cap C) = (A \cup B) \cap (A \cup C)$ | $A \cap (B \cup C) = (A \cap B) \cup (A \cap C)$ | Distributivas
      $A \cup (A \cap B) = A$ | $A \cap (A \cup B) = A$ | Absorción
      $(A \cup B)' = A' \cap B'$ | $(A \cap B)' = A' \cup B'$ | De Morgan
      $A \cup A' = U$ | $A \cap A' = \varnothing$ | Complementos
      $A \cup \varnothing = A$ | $A \cap U = A$ | Neutros
      $A \cup U = U$ | $A \cap \varnothing = \varnothing$ | Dominación
    `, h('p', { class: 'guia-pie' }, rico('Son las leyes de la lógica con $\\cup$ en vez de $\\lor$, $\\cap$ en vez de $\\land$ y $\'$ en vez de $\\neg$. También: $(A\')\' = A$ y $A - B = A \\cap B\'$.')))),
    ancho(bloque('Cardinales', TABLA`
      @compacta
      Para contar… | Fórmula
      La unión | $|A \cup B| = |A| + |B| - |A \cap B|$
      La unión de tres | $|A \cup B \cup C| = |A| + |B| + |C| - |A \cap B| - |A \cap C| - |B \cap C| + |A \cap B \cap C|$
      El conjunto potencia | $|P(A)| = 2^n$, si $|A| = n$
      El producto cartesiano | $|A \times B| = |A| \cdot |B|$
    `)),
    bloque('Conteo', TABLA`
      @compacta
      | Fórmula | Cuándo
      Multiplicación | $n_1 \cdot n_2 \cdots n_k$ | tareas que se hacen una tras otra
      Adición | $n_1 + n_2 + \dots + n_k$ | opciones que se excluyen
      Permutación | $P(n, r) = \dfrac{n!}{(n - r)!}$ | importa el orden, sin repetir
      Con repetición | $P'(n, r) = n^r$ | importa el orden, se repite
      Todos ordenados | $P(n, n) = n!$ |
      Combinación | $C(n, r) = \dfrac{n!}{r!\,(n - r)!}$ | no importa el orden
    `, h('p', { class: 'guia-pie' }, rico('$C(n, r) = C(n, n - r)$; $C(n, 0) = C(n, n) = 1$; $0! = 1$.'))),
  ],
  3: () => [
    bloque('Propiedades de $\\ast$ en $A$', TABLA`
      @compacta
      Propiedad | En símbolos
      Cerrada | $\forall a, b \in A:\ a \ast b \in A$
      Asociativa | $(a \ast b) \ast c = a \ast (b \ast c)$
      Conmutativa | $a \ast b = b \ast a$
      Neutro $e$ | $a \ast e = e \ast a = a$ para todo $a$
      Inverso $a'$ | $a \ast a' = a' \ast a = e$
      Distributiva de $\cdot$ respecto de $+$ | $a \cdot (b + c) = a \cdot b + a \cdot c$ y $(b + c) \cdot a = b \cdot a + c \cdot a$
    `, h('p', { class: 'guia-pie' }, 'En una tabla: conmutativa si es simétrica respecto de la diagonal; el neutro repite la fila y la columna de los títulos; a tiene inverso si en su fila aparece el neutro.')),
    bloque('La escalera', TABLA`
      @compacta
      Estructura | Pide
      Monoide | $\ast$ cerrada
      Semigrupo | cerrada y asociativa
      Semigrupo con unidad | y además neutro
      Grupo | asociativa, neutro e inversos
      Grupo abeliano | y además conmutativa
    `, h('p', { class: 'guia-pie' }, 'Es la versión de la cátedra (Gentile). Otros libros llaman monoide al semigrupo con unidad.')),
    bloque('Subgrupo', TABLA`
      @compacta
      Condición | En símbolos
      No vacío | $H \neq \varnothing$ ($e \in H$)
      Cerrado | $a, b \in H \Rightarrow a \ast b \in H$
      Inversos | $a \in H \Rightarrow a' \in H$
    `, h('p', { class: 'guia-pie' }, rico('Criterio compacto: $H \\neq \\varnothing$ y $\\forall a, b \\in H:\\ a \\ast b\' \\in H$.'))),
    ancho(bloque('Dos operaciones', TABLA`
      @compacta
      Estructura | Pide
      Anillo $(A, +, \cdot)$ | $(A, +)$ grupo abeliano; $\cdot$ cerrada y asociativa; $\cdot$ distributiva respecto de $+$
      Cuerpo | anillo conmutativo con unidad, y todo elemento distinto de $0$ tiene inverso para $\cdot$
      Álgebra de Boole | $D_n$ lo es si y solo si $n$ es producto de primos distintos; en $D_n$: $\lor$ = mcm, $\land$ = mcd, $x' = n / x$
    `)),
  ],
  4: () => [
    bloque('Relaciones', TABLA`
      @compacta
      Concepto | Definición
      Relación | $R \subseteq A \times B$; $x\,R\,y$ si $(x, y) \in R$
      Dominio | los $x$ que están relacionados con algún $y$
      Imagen | los $y$ que tienen algún $x$ relacionado
      Composición | $(x, z) \in R_2 \circ R_1$ si hay un $y$ con $x\,R_1\,y$ y $y\,R_2\,z$
      Su matriz | $M_{R_2 \circ R_1} = M_{R_1} \odot M_{R_2}$ y $M_{R^n} = M_R \odot \dots \odot M_R$
      Función ($A \to B$) | todo $x \in A$ tiene una única imagen $y \in B$ (existencia y unicidad)
    `),
    ancho(bloque('Propiedades', TABLA`
      @compacta
      Propiedad | En símbolos | En la matriz
      Reflexiva | $\forall x,\ (x, x) \in R$ | diagonal toda en 1
      Simétrica | $x\,R\,y \Rightarrow y\,R\,x$ | $M_R = M_R^{\,t}$
      Antisimétrica | $x\,R\,y \land y\,R\,x \Rightarrow x = y$ | fuera de la diagonal, nunca 1 en $m_{ij}$ y $m_{ji}$ a la vez
      Transitiva | $x\,R\,y \land y\,R\,z \Rightarrow x\,R\,z$ | $M_R \geq M_R \odot M_R$
    `)),
    bloque('Equivalencia y orden', TABLA`
      @compacta
      Relación | Propiedades | Se dibuja con…
      De equivalencia | reflexiva, simétrica y transitiva | clases de equivalencia (una partición de $A$)
      De orden amplio | reflexiva, antisimétrica y transitiva | el diagrama de Hasse
    `, h('p', { class: 'guia-pie' }, rico('Clase de $a$: $[a] = \\{x \\in A : x\\,R\\,a\\}$. El conjunto cociente $A/R$ es el conjunto de las clases.'))),
    bloque('Diagrama de Hasse y extremos', TABLA`
      @compacta
      Concepto | Regla
      Armar Hasse | sacar lazos, quitar aristas transitivas y dibujar hacia arriba sin flechas
      Mínimo / Máximo | debajo de todos / arriba de todos (únicos si existen)
      Minimal / Maximal | sin nadie debajo / sin nadie arriba
    `, h('p', { class: 'guia-pie' }, rico('Orden total: todo par de elementos es comparable (el diagrama es una cadena).'))),
  ],
  5: () => [
    bloque('Progresiones', TABLA`
      @compacta
      | Término general | Suma de $n$ términos
      Aritmética (diferencia $d$) | $a_n = a_1 + d\,(n - 1)$ | $S_n = \dfrac{n\,(a_1 + a_n)}{2}$
      Geométrica (razón $r$) | $a_n = a_1 \cdot r^{\,n-1}$ | $S_n = a_1 \cdot \dfrac{r^n - 1}{r - 1}$, si $r \neq 1$
    `),
    bloque('Sumas', TABLA`
      @compacta
      Propiedad o fórmula | En símbolos
      Cantidad de términos | $\sum_{k=m}^{n} a_k$ tiene $n - m + 1$
      Suma de sumas | $\sum (a_k + b_k) = \sum a_k + \sum b_k$
      Constante que multiplica | $\sum c \cdot a_k = c \cdot \sum a_k$
      Suma de una constante | $\sum_{k=1}^{n} c = n \cdot c$
      Primeros $n$ naturales | $\sum_{k=1}^{n} k = \dfrac{n\,(n + 1)}{2}$
    `),
    bloque('Recurrencias', TABLA`
      @compacta
      Recurrencia | Solución
      $a_n = k \cdot a_{n-1}$, con $a_0$ | $a_n = a_0 \cdot k^{\,n}$ (con $a_1$: $a_n = a_1 \cdot k^{\,n-1}$)
      $a_n + k_1\,a_{n-1} + k_2\,a_{n-2} = 0$ | ecuación característica $x^2 + k_1\,x + k_2 = 0$
      Raíces $r_1 \neq r_2$ | $a_n = u \cdot r_1^{\,n} + v \cdot r_2^{\,n}$
      Raíz doble $r$ | $a_n = u \cdot r^{\,n} + v \cdot n \cdot r^{\,n}$
    `, h('p', { class: 'guia-pie' }, rico('Las constantes $u$ y $v$ salen de reemplazar las condiciones iniciales ($n = 0$ y $n = 1$).'))),
    bloque('Inducción', TABLA`
      @compacta
      Paso | Qué se prueba
      Base | $P(1)$ es verdadera
      Paso inductivo | para todo $k$: si $P(k)$ (hipótesis inductiva), entonces $P(k + 1)$
      Conclusión | $[P(1) \land \forall k\,(P(k) \Rightarrow P(k+1))] \Rightarrow \forall n\,P(n)$
    `),
  ],
  6: () => [
    bloque('Grados y aristas', TABLA`
      @compacta
      Propiedad | Fórmula
      Suma de los grados | $\sum_{v \in V} g(v) = 2\,|A|$ (un lazo suma 2)
      Vértices de grado impar | siempre son una cantidad par
      Grafo completo $K_n$ | $|A| = \dfrac{n\,(n - 1)}{2}$
      Bipartito completo $K_{n,m}$ | $|A| = n \cdot m$, con $|V| = n + m$
      Digrafos | $\sum g^+(v) = \sum g^-(v) = |A|$
    `),
    bloque('Euler y Hamilton', TABLA`
      @compacta
      Recorrido | Existe si y solo si…
      Circuito de Euler | conexo y todos los grados pares
      Camino de Euler | conexo y exactamente dos vértices de grado impar (son los extremos)
      Hamilton | no hay una condición tan simple: se busca o se descarta caso por caso
    `),
    bloque('Árboles', TABLA`
      @compacta
      Árbol | Fórmula
      Cualquiera ($n$ vértices) | $|A| = n - 1$; conexo y sin ciclos
      Binario completo ($i$ internos, $h$ hojas) | $h = i + 1$; $n = 2i + 1$
      Binario total (altura $a$) | $h = 2^a$; $n = 2^{a+1} - 1$
    `),
    bloque('Recorridos', TABLA`
      @compacta
      Recorrido | Orden | Notación
      Preorden | raíz, izquierdo, derecho | prefija (polaca)
      Entreorden | izquierdo, raíz, derecho | infija (la usual)
      Posorden | izquierdo, derecho, raíz | posfija (polaca inversa)
    `),
    bloque('Isomorfismo', TABLA`
      @compacta
      Concepto | Qué se verifica
      Definición | biyección $f: V_1 \to V_2$ que conserva adyacencias
      Invariantes | $|V|$, $|A|$, grados, conexidad, ciclos de largo $k$
    `, h('p', { class: 'guia-pie' }, rico('Si falla un invariante, no son isomorfos; si coinciden todos, igual hay que dar $f$.'))),
  ],
};

function guiaRapida() {
  const paneles = UNIDADES.map((u) => h('div', { class: 'guia-panel', dataset: { u: u.n }, role: 'tabpanel', 'aria-label': `Unidad ${u.n}: ${u.titulo}`, hidden: u.n !== 1 }, GUIA[u.n]()));
  const selector = segmentado(UNIDADES.map((u) => [u.n, `${u.n} · ${u.corto.split(' ')[0]}`]), 1,
    (n) => paneles.forEach((p) => { p.hidden = Number(p.dataset.u) !== n; }), { etiqueta: 'Unidad', clase: 'guia-selector' });
  selector.querySelectorAll('button').forEach((b) => { b.dataset.u = b.valor; });
  return [selector, ...paneles];
}

const MATERIAL = [
  ['1 · Lógica', 'Teoría 2024 (Romano y Esper)', 'TP 1', 'Actividades resueltas (Motok)'],
  ['2 · Conjuntos y conteo', 'Teoría 2024', 'TP 2', 'Desarrollo de actividades (Ariel)'],
  ['3 · Estructuras algebraicas', 'Teoría 2024', 'TP 3', 'Desarrollo de actividades (Beldrán)'],
  ['4 · Relaciones', 'Teoría 2024', 'TP 4', '—'],
  ['5 · Sucesiones y recurrencia', 'Teoría 2024', 'TP 5', 'Desarrollo de actividades (2020 y 2024)'],
  ['6 · Grafos y árboles', 'Teoría 2024', 'TP 6', '—'],
];

// [dónde, título, texto (con marcas)]
const NOTAS = [
  ['Unidad 1 · pág. 29', 'El «circuito de la negación»', 'La figura 1.3 se titula así, pero muestra la llave $p$ cerrada y abierta: es el circuito de $p$. La guía dibuja $\\neg p$ como una llave que está cerrada cuando $p$ es falsa.'],
  ['Unidad 1 · pág. 41', 'El silogismo disyuntivo de la tabla 1.13', 'En el resumen de reglas, el silogismo disyuntivo tiene las premisas $p \\lor q$ y $\\neg p$, y la conclusión $q$, pero la implicación de al lado es la de la otra variante: $[(p \\lor q) \\land \\neg q] \\Rightarrow p$. Las dos son válidas y son la misma regla; la guía usa la segunda.'],
  ['Unidad 1 · págs. 22 y 24', '$T$ o $V$', 'En la sección 1.4, $T$ es cualquier tautología; en la tabla de leyes, la misma idea se escribe $V$. La guía usa $V$ y $F$.'],
  ['Unidad 1 · págs. 56 y 57', '$z = 3$ o $z > 3$', 'En la aplicación 2, el predicado es $r(z): z = 3$, pero el código en PSeint y el diagrama de flujo usan $z > 3$. Con $z = 2$ da lo mismo (no se ejecuta $x := x + 1$), pero no son la misma condición.'],
  ['Unidad 2 · pág. 54', '$C(10, 7)$ no es 280', 'En el ejemplo de las 7 preguntas de un parcial de 10, la cuenta $\\frac{10 \\cdot 9 \\cdot 8}{3!}$ da **120**, no 280. Es el mismo número que $C(10, 3)$, como corresponde.'],
  ['Unidad 2 · resueltas, act. 2.12', '$P(10, 3)$ no es 72', 'Figura $P(10, 3) = 10 \\cdot 9 \\cdot 8 = 72$; el producto es **720**.'],
  ['Unidad 3 · págs. 17, 18 y 21', 'Dos definiciones de monoide', 'En las págs. 17 y 18 (siguiendo a Gentile), **monoide** es un conjunto con una operación cerrada y **semigrupo**, uno con operación cerrada y asociativa. El cuadro «En síntesis» de la pág. 21 no coincide con eso. Las actividades resueltas usan la primera versión, y la guía también. Otros libros llaman monoide a un semigrupo con neutro.'],
  ['Unidad 4 · pág. 27', 'La relación vacía no es de equivalencia', 'El apunte la menciona como caso particular de equivalencia. En un conjunto no vacío no es reflexiva (le faltan todos los pares $(x, x)$), así que no puede ser de equivalencia. Sí es simétrica y transitiva.'],
  ['Unidad 6', 'Circuito y ciclo', 'La cátedra llama **circuito** a un camino simple cerrado y **ciclo** a un camino elemental cerrado. Algunos libros usan esas palabras al revés, y el mismo apunte advierte que la terminología de grafos no está estandarizada. La guía usa la de la cátedra.'],
  ['Unidad 6 · págs. 14, 40 y 58', 'Numeración de otro capítulo', 'Algunas referencias internas quedaron con la numeración de la unidad 5: «Figura 5.14», «Actividad 5.12», «Actividad 5.18». Se refieren a la figura 6.14 y a las actividades de esta unidad.'],
  ['TP 6 · ejercicio 6', 'Un digrafo escrito con llaves', 'La función de incidencia del digrafo figura con llaves, $\\{c, d\\}$, que es la notación de los grafos no dirigidos. En un digrafo son pares ordenados: $(c, d)$ sale de $c$ y llega a $d$. La guía lo lee así.'],
  ['TP 6 · ejercicio 25', 'Falta un operador', 'La expresión $a\\ 2 \\uparrow b\\ 7 \\times 2 +$ no está bien formada: al terminar quedan dos valores sin operar. Con un $+$ más al final ($a\\ 2 \\uparrow b\\ 7 \\times 2 + +$) vale $9 + 9 = 18$, usando $a = 3$ y $b = 1$, que salen de los datos del ejercicio.'],
  ['TP 6', 'Figuras transcriptas', 'Los grafos de las figuras del TP 6 (ejercicios 1, 3, 4, 6, 11, 17, 18, 20 y 22) se volvieron a dibujar a partir de los PDF. La forma del dibujo puede cambiar, pero los vértices y las aristas son los mismos.'],
];

const NOTACION = [
  ['Conectivos', '$\\neg\\ \\land\\ \\lor\\ \\veebar\\ \\to\\ \\leftrightarrow$', 'Valores 1 (verdadero) y 0 (falso)'],
  ['Implicación y equivalencia lógicas', '$\\Rightarrow\\ \\Leftrightarrow$', 'Relaciones entre fórmulas, no conectivos'],
  ['Complemento y diferencia simétrica', "$A'$, $A \\oplus B$", ''],
  ['Producto booleano de matrices', '$A \\odot B$', 'La matriz de la composición'],
  ['Operaciones en expresiones', '$+\\ -\\ \\times\\ \\div\\ \\uparrow$', '$\\uparrow$ es la potencia'],
];

export function vistaNotas() {
  const borrar = h('button', { type: 'button', class: 'boton chico secundario', onclick: () => {
    if (!confirm('¿Borrar las lecciones vistas y los ejercicios resueltos? Solo afecta a este navegador.')) return;
    avance.reiniciar();
    borrar.textContent = 'Listo: el avance quedó en cero';
    borrar.disabled = true;
  } }, 'Borrar mi avance');
  return [
    h('header', { class: 'lab-cabeza' },
      h('p', { class: 'antetitulo' }, 'Notas'),
      h('h1', {}, 'Machete y notas'),
      h('p', { class: 'bajada' }, 'La notación y todas las fórmulas de la materia en una página, para repasar o tener a mano mientras resolvés. Abajo, de qué está hecha la guía y qué erratas tienen los apuntes.')),
    h('section', { class: 'notas-seccion notas-compacta' }, h('h2', {}, 'Notación'),
      tabla(['', 'Símbolos', ''], NOTACION, { cabezaFila: true, clase: 'compacta' })),
    h('section', { class: 'notas-seccion guia', id: 'guia' }, h('h2', {}, 'Guía rápida'), ...guiaRapida()),
    h('section', { class: 'notas-seccion notas-compacta' }, h('h2', {}, 'El material'),
      h('p', {}, 'Los PDF de la cátedra (2024) de Lógica y Estructuras Discretas / Matemática Discreta, UTN-FRT. Las definiciones, la notación y los ejemplos son los de esos apuntes.'),
      tabla(['Unidad', 'Teoría', 'Práctica', 'Resueltas'], MATERIAL, { cabezaFila: true, clase: 'compacta' })),
    h('section', { class: 'notas-seccion notas-compacta' }, h('h2', {}, 'Diferencias y erratas'),
      h('p', {}, `${NOTAS.length} cosas que no coinciden en el material, y cómo las resuelve la guía. Tocá una para leerla.`),
      h('div', { class: 'notas-plegables' }, NOTAS.map(([donde, titulo, texto]) => h('details', { class: 'nota-plegable' },
        h('summary', {}, h('span', { class: 'nota-donde' }, donde), h('span', { class: 'nota-titulo' }, rico(titulo))), h('p', {}, rico(texto)))))),
    h('section', { class: 'notas-seccion notas-compacta' }, h('h2', {}, 'Tu avance'),
      h('p', {}, 'Las lecciones vistas y los ejercicios resueltos se guardan solo en este navegador, sin cuentas ni servidores. Si usás otro dispositivo, empieza de cero.'),
      borrar),
    h('section', { class: 'notas-seccion notas-compacta' }, h('h2', {}, 'Quién la hizo'), creditos()),
  ];
}
