// TP 1 · Lógica proposicional y de predicados, resuelto paso a paso.

import { X, P, TABLA } from './redaccion.js';
import { tablaVerdad, derivacion, razonamientoVisor, circuito } from '../widgets/u1.js';

export const intro = 'Proposiciones, conectivos, tablas de verdad, leyes lógicas, razonamientos y cuantificadores: los ejercicios del TP 1, resueltos con las herramientas de la unidad.';

export const ejercicios = () => [
  { n: '1', titulo: '¿Es una proposición?', leccion: 'proposiciones',
    enunciado: P`Indicar cuáles son proposiciones; si lo son, decir si son simples o compuestas y escribirlas en símbolos.`,
    pasos: [
      P`Una **proposición** es una oración que es verdadera o falsa, sin ambigüedad. Las preguntas, las órdenes y las frases incompletas no lo son.`,
      P`**a)** «¿Habla usted inglés?» es una pregunta: **no** es proposición. **g)** «Desde la calle Catamarca hasta la calle Salta» no afirma nada: **no** es proposición.`,
      P`**c)** «$x + 3$ es un número entero positivo» depende de $x$: es una **función proposicional** (un predicado), no una proposición. Sí lo es para cada valor de $x$.`,
      P`**e)** $2 + 3 = 5$ es una proposición **simple** (y verdadera). **d)** «No hay mal que por bien no venga» es un refrán: se acepta como proposición simple $p$.`,
      P`**b)** «Estudio guitarra, pero no violín»: $p$: estudio guitarra, $q$: estudio violín. El «pero» es una conjunción: $p \land \neg q$.`,
      P`**f)** «Mi automóvil funciona si hay combustible en el tanque»: $p$: hay combustible, $q$: funciona. «Si» introduce el antecedente: $p \to q$.`,
      P`**h)** «2 es natural si y solo si es racional»: $p \leftrightarrow q$. **i)** «17 y 31 son impares»: $p \land q$, con $p$: 17 es impar, $q$: 31 es impar.`,
    ] },
  { n: '3', titulo: 'Valores de verdad a partir de un dato', leccion: 'proposiciones',
    enunciado: P`Si $(\neg p \land r) \to q$ es falsa, dar el valor de verdad de a) $\neg p \land \neg q \land r$, b) $\neg p \lor q$, c) $q \to (p \land r)$ y d) $(\neg r \lor q) \veebar p$.`,
    pasos: [
      P`Un condicional solo es falso cuando el antecedente es verdadero y el consecuente falso. Entonces $q = 0$ y $\neg p \land r = 1$.`,
      P`Una conjunción verdadera tiene sus dos partes verdaderas: $\neg p = 1$ (o sea $p = 0$) y $r = 1$.`,
      P`**a)** $\neg p \land \neg q \land r = 1 \land 1 \land 1 = 1$. **b)** $\neg p \lor q = 1 \lor 0 = 1$.`,
      P`**c)** $q \to (p \land r)$ tiene antecedente $q = 0$: es **verdadera** sin mirar el consecuente.`,
      P`**d)** $\neg r \lor q = 0 \lor 0 = 0$, y $0 \veebar p = 0 \veebar 0 = 0$: **falsa**.`,
    ] },
  { n: '4', titulo: 'Tautología, contradicción o contingencia', leccion: 'tablas',
    enunciado: X`
      a) $((p \to (q \to r)) \land p \land q) \to r$ · b) $((p \to q) \land (q \to \neg r) \land p) \to \neg r$ · c) $\neg(p \to \neg q) \leftrightarrow (q \to \neg p)$ · d) $(p \veebar q) \leftrightarrow (p \lor q) \land \neg(p \land q)$
    `,
    pasos: [
      P`**a)** Es un modus ponens aplicado dos veces: si valen $p$, $q$ y $p \to (q \to r)$, vale $r$. La columna final es toda 1: **tautología**.`,
      P`**b)** De $p$ y $p \to q$ sale $q$; de $q$ y $q \to \neg r$ sale $\neg r$. También es una **tautología**.`,
      P`**c)** $\neg(p \to \neg q) \equiv p \land q$, y $q \to \neg p \equiv \neg q \lor \neg p \equiv \neg(p \land q)$. Un bicondicional entre una fórmula y su negación es siempre falso: **contradicción**.`,
      P`**d)** El $\leftrightarrow$ es el conectivo principal. Las dos partes tienen la misma tabla (el «o» excluyente es «uno o el otro, pero no los dos»): **tautología**.`,
    ],
    probar: tablaVerdad({ formula: '((p → (q → r)) ∧ p ∧ q) → r', lista: ['((p → (q → r)) ∧ p ∧ q) → r', '((p → q) ∧ (q → ¬r) ∧ p) → ¬r', '¬(p → ¬q) ↔ (q → ¬p)', '(p ⊻ q) ↔ ((p ∨ q) ∧ ¬(p ∧ q))'] }),
    pie: 'Elegí cada fórmula y mirá la última columna.' },
  { n: '5', titulo: 'Demostrar equivalencias con leyes', leccion: 'leyes',
    enunciado: P`b) $\neg(p \land q) \to q \Leftrightarrow q$ · c) $(p \lor q) \land (r \to q) \Leftrightarrow (p \land \neg r) \lor q$ · d) $(p \veebar q) \lor q \Leftrightarrow p \lor q$. (El a) está resuelto en la lección de leyes.)`,
    pasos: [
      X`**b)** ${derivacion('¬(p ∧ q) → q', [['¬¬(p ∧ q) ∨ q', 'del condicional'], ['(p ∧ q) ∨ q', 'doble negación'], ['q', 'absorción']])}`,
      X`**c)** ${derivacion('(p ∨ q) ∧ (r → q)', [['(p ∨ q) ∧ (¬r ∨ q)', 'del condicional'], ['(q ∨ p) ∧ (q ∨ ¬r)', 'conmutativa'], ['q ∨ (p ∧ ¬r)', 'distributiva'], ['(p ∧ ¬r) ∨ q', 'conmutativa']])}`,
      X`**d)** ${derivacion('(p ⊻ q) ∨ q', [['((p ∧ ¬q) ∨ (¬p ∧ q)) ∨ q', 'definición de ⊻'], ['(p ∧ ¬q) ∨ ((¬p ∧ q) ∨ q)', 'asociativa'], ['(p ∧ ¬q) ∨ q', 'absorción'], ['(p ∨ q) ∧ (¬q ∨ q)', 'distributiva'], ['p ∨ q', 'inversos y neutro']])}`,
    ] },
  { n: '6', titulo: 'Circuitos de llaves y compuertas', leccion: 'circuitos',
    enunciado: P`Escribir la fórmula lógica del circuito con $p$ en serie con el paralelo de $q$ y $\neg r$, y decidir si pasa corriente cuando $p = 1$, $q = 0$ y $r = 0$.`,
    pasos: [
      P`En serie corresponde a conjunción ($\land$) y en paralelo a disyunción ($\lor$): la fórmula es $p \land (q \lor \neg r)$.`,
      P`Con $p = 1$, $q = 0$ y $r = 0$: $\neg r = 1$, entonces $q \lor \neg r = 0 \lor 1 = 1$, y $p \land 1 = 1$. **Pasa corriente.**`,
      P`Con compuertas lógicas: una NOT para $r$, una OR con $q$ y $\neg r$, y por último una AND con $p$.`,
    ],
    probar: circuito({ formula: 'p ∧ (q ∨ ¬r)', editable: true, lista: ['p ∧ (q ∨ ¬r)', '(p ∨ q) ∧ ¬p', 'p ⊻ q'] }),
    pie: 'Tocá las llaves para abrir o cerrar y mirá si se enciende la salida.' },
  { n: '7', titulo: 'Condiciones en un programa', leccion: 'proposiciones',
    enunciado: P`i) Con $m = 3$ y $n = 8$ al inicio, seguir los enunciados a) a d) (cada uno parte de los valores que dejó el anterior). ii) ¿Cuántas veces se ejecuta {{X := X + 1}}?`,
    pasos: [
      P`**a)** {{If n-m=5 then n := n-2}}: $8 - 3 = 5$ es verdadera, así que $n = 6$. Quedan $m = 3$, $n = 6$.`,
      P`**b)** {{(2*m=n) and (n Div 4 = 1)}}: $6 = 6$ es V y $6 \text{ div } 4 = 1$ es V. La conjunción es V: $n = 4 \cdot 3 - 3 = 9$.`,
      P`**c)** {{(n<8) or (m Div 2 = 2)}}: $9 < 8$ es F y $3 \text{ div } 2 = 1 \neq 2$ es F. La disyunción es F: se ejecuta el {{else}}, $m = 2 \cdot 9 = 18$.`,
      P`**d)** {{(m<20) and (n Div 6 = 1)}}: $18 < 20$ es V y $9 \text{ div } 6 = 1$ es V: $m = 18 - 9 - 5 = 4$. Al final, $m = 4$ y $n = 9$.`,
      P`**ii a)** Con $I = 1$, {{(I < 2) or (I > 0)}} es V: {{X := X + 1}} se ejecuta **una vez**. **ii b)** Con $I = 2$, {{((I < 0) and (I > 1)) or (I = 3)}} es $(F \land V) \lor F = F$: **ninguna vez** (se ejecuta el {{ELSE}}).`,
    ] },
  { n: '8 ii', titulo: 'Completar una implicación', leccion: 'inferencia',
    enunciado: P`Completar para que valga $\Rightarrow$: a) $\neg r \land \neg q \Rightarrow \ldots$ b) $s \Rightarrow \ldots$ c) $(\neg p \to q) \land \neg p \Rightarrow \ldots$ d) $(p \to \neg q) \land q \Rightarrow \ldots$ e) $(p \lor \neg q) \land q \Rightarrow \ldots$`,
    pasos: [
      P`**a)** Simplificación: $\neg r \land \neg q \Rightarrow \neg q$ (o $\neg r$).`,
      P`**b)** Adición: $s \Rightarrow s \lor t$, con cualquier $t$.`,
      P`**c)** Modus ponens, con $\neg p$ como antecedente: $\Rightarrow q$.`,
      P`**d)** Modus tollens: $q$ niega a $\neg q$, así que niega el antecedente: $\Rightarrow \neg p$.`,
      P`**e)** Silogismo disyuntivo: $q$ descarta a $\neg q$, queda $\Rightarrow p$.`,
    ] },
  { n: '9', titulo: '¿Es válido el razonamiento?', leccion: 'inferencia',
    enunciado: P`a) $\neg p,\ \neg p \to q \ \therefore\ \neg q$ · c) $(p \lor q) \to r,\ \neg r \ \therefore\ \neg q \land \neg p$ · d) $p \to \neg t,\ \neg q \to t,\ \neg q \ \therefore\ \neg p$`,
    pasos: [
      P`Un razonamiento es válido si la conjunción de las premisas implica la conclusión: no puede haber premisas verdaderas con conclusión falsa.`,
      P`**a)** De $\neg p$ y $\neg p \to q$ sale $q$ (modus ponens), no $\neg q$. Contraejemplo: $p = 0$, $q = 1$ hace verdaderas las premisas y falsa la conclusión. **No es válido.**`,
      P`**c)** Modus tollens: de $(p \lor q) \to r$ y $\neg r$ sale $\neg(p \lor q)$, que por De Morgan es $\neg p \land \neg q$. **Válido.**`,
      P`**d)** De $\neg q \to t$ y $\neg q$ sale $t$ (modus ponens). De $p \to \neg t$ y $t$ sale $\neg p$ (modus tollens). **Válido.**`,
    ],
    probar: razonamientoVisor({ premisas: ['¬p', '¬p → q'], conclusion: '¬q', lista: [['9 a', ['¬p', '¬p → q'], '¬q'], ['9 c', ['(p ∨ q) → r', '¬r'], '¬q ∧ ¬p'], ['9 d', ['p → ¬t', '¬q → t', '¬q'], '¬p']] }),
    pie: 'Los renglones resaltados son los que tienen todas las premisas en 1.' },
  { n: '10', titulo: 'Argumentos en palabras', leccion: 'inferencia',
    enunciado: P`Escribir en símbolos y decidir si son válidos a) a d). (El e) está en la lección de razonamientos.)`,
    pasos: [
      P`**a)** $l$: llueve, $c$: voy al cine. $\neg l \to c,\ l\ \therefore\ c$. Si llueve, la premisa $\neg l \to c$ no dice nada: con $l = 1$ y $c = 0$ las premisas son verdaderas y la conclusión falsa. **No es válido.**`,
      P`**b)** $g \to m,\ m \to c\ \therefore\ g \to c$: **silogismo hipotético**, válido.`,
      P`**c)** $b \lor a,\ \neg a\ \therefore\ b$: **silogismo disyuntivo**, válido.`,
      P`**d)** $j \land c\ \therefore\ c$: **simplificación**, válido.`,
    ] },
  { n: '12', titulo: 'Predicados en los naturales', leccion: 'predicados',
    enunciado: P`En $\N$, $p(x)$: $x > 2$ y $q(x)$: $2x - 6 = 0$. Valor de verdad y negación de a) $q(3)$, b) $p(1)$, c) $\neg q(1)$, d) $\exists x,\ q(x)$, e) $\forall x,\ p(x)$, g) $\exists x,\ p(x) \land q(x)$, h) $\forall x,\ p(x) \to q(x)$.`,
    pasos: [
      P`$q(x)$ solo es verdadera para $x = 3$; $p(x)$ es verdadera para $x \geq 3$.`,
      P`**a)** $q(3)$: $6 - 6 = 0$, **V**. **b)** $p(1)$: $1 > 2$, **F**. **c)** $q(1)$ es F ($2 - 6 \neq 0$), así que $\neg q(1)$ es **V**.`,
      P`**d)** **V**: el 3 la cumple. Negación: $\forall x,\ \neg q(x)$, «ningún natural cumple $2x - 6 = 0$».`,
      P`**e)** **F**: el 1 no es mayor que 2. Negación: $\exists x,\ \neg p(x)$, «hay un natural que no es mayor que 2».`,
      P`**g)** **V**: $x = 3$ cumple las dos. Negación: $\forall x,\ \neg p(x) \lor \neg q(x)$.`,
      P`**h)** **F**: con $x = 4$, $p(4)$ es V y $q(4)$ es F. Negación: $\exists x,\ p(x) \land \neg q(x)$, «hay un natural mayor que 2 que no cumple $2x - 6 = 0$».`,
    ] },
];
