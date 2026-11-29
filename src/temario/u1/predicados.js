// Unidad 1 · Lección 6: predicados y cuantificadores.

import { X, P, T, TABLA, seccion, def, ej, ojo, clave, fig, resuelto } from '../redaccion.js';
import { cuantificadores } from '../../widgets/u1.js';

export function contenido() {
  return [
    seccion('predicados', 'Frases con una variable', X`
      «$x$ cursa Álgebra» no es una proposición: no se puede decir si es verdadera hasta saber quién es $x$. Pero
      tampoco es cualquier cosa: en cuanto $x$ toma un valor, se convierte en una proposición.

      ${def('Predicado', P`Un **predicado** (o función proposicional) es una expresión con una o más variables que se
        vuelve proposición cuando cada variable se reemplaza por un elemento del **universo de discurso** $U$, el
        conjunto de valores que la variable puede tomar. Se escribe $p(x)$, $q(x)$…`)}

      Con $p(x)$: «$x$ cursa Álgebra», $q(x)$: «$x$ cursa Análisis Matemático I» y $r(x)$: «$x$ es estudiante de la UTN»,
      al poner a Juan en el lugar de $x$ quedan proposiciones comunes, que se combinan con los conectivos de siempre:

      ${TABLA`
        Fórmula | Se lee
        $\neg(p(\text{Juan}) \land \neg q(\text{Juan}))$ | No es cierto que Juan cursa Álgebra y no cursa Análisis Matemático I.
        $r(\text{Juan}) \to (p(\text{Juan}) \lor q(\text{Juan}))$ | Si Juan es estudiante de la UTN, entonces cursa Álgebra o Análisis Matemático I.
      `}

      ${ej('Con valores', P`Si Juan es alumno de la UTN, cursa Álgebra y no cursa Análisis, entonces $p(\text{Juan}) = 1$,
        $q(\text{Juan}) = 0$ y $r(\text{Juan}) = 1$. La primera fórmula vale $\neg(1 \land 1) = 0$ y la segunda, $1 \to (1 \lor 0) = 1$.`)}
    `),

    seccion('cuantificadores', 'Para todo y existe', X`
      La otra manera de convertir un predicado en proposición es decir **cuántos** elementos del universo lo cumplen.

      ${def('Cuantificadores', X`
        - **Universal:** $\forall x,\ p(x)$ se lee «para todo $x$, $p(x)$». Es verdadera si $p(x)$ se cumple para
          **cada** elemento del universo.
        - **Existencial:** $\exists x,\ p(x)$ se lee «existe (al menos) un $x$ tal que $p(x)$». Es verdadera si
          $p(x)$ se cumple para **algún** elemento.
      `)}

      ${fig('Un universo que se ve entero', cuantificadores({ universo: 10, p: 0, q: 1, forma: 0, cuant: '∀' }),
        'Cambiá el cuantificador, lo que se afirma y los predicados. La ficha con borde blanco es la que decide: el contraejemplo de un ∀ o el ejemplo de un ∃.')}

      ${TABLA`
        Para mostrar que… | hace falta…
        $\forall x,\ p(x)$ es **verdadera** | comprobar que se cumple para todos (o demostrarlo en general)
        $\forall x,\ p(x)$ es **falsa** | un solo **contraejemplo**: un $x$ que no la cumple
        $\exists x,\ p(x)$ es **verdadera** | un solo **ejemplo**: un $x$ que la cumple
        $\exists x,\ p(x)$ es **falsa** | comprobar que no la cumple ninguno
      `}

      ${ojo('El universo cambia la respuesta', X`
        La misma frase puede ser verdadera en un universo y falsa en otro:

        - $\forall x,\ x > 0$ es **falsa** en $\R$ (falla con $x = -1$) y **verdadera** en $\N$.
        - $\exists x,\ 3x - 5 = 0$ es **verdadera** en $\R$ (con $x = \tfrac{5}{3}$) y **falsa** en $\N$, porque
          $\tfrac{5}{3}$ no es natural.
      `)}
    `),

    seccion('simbolizar', 'Del castellano a los símbolos', X`
      Casi todas las frases cuantificadas responden a uno de tres moldes:

      ${TABLA`
        La frase dice… | Se simboliza | Ejemplo
        «Todos los $A$ son $B$» | $\forall x\ [A(x) \to B(x)]$ | Todos los estudiantes mayores de 25 años trabajan.
        «Algún $A$ es $B$» | $\exists x\ [A(x) \land B(x)]$ | Algún docente es ingeniero en sistemas.
        «Ningún $A$ es $B$» | $\forall x\ [A(x) \to \neg B(x)]$ | Ningún estudiante aprobó el examen.
      `}

      ${clave(P`Con $\forall$ va un condicional; con $\exists$, una conjunción. «Todos los estudiantes trabajan» no dice
        que todo el universo sea estudiante y trabaje: dice que *si* alguien es estudiante, *entonces* trabaja.`)}

      ${resuelto('Del TP 1, ejercicio 11 i', P`Simbolizá «Todos los estudiantes de la UTN mayores de 25 años trabajan».`,
        T`Primero se elige el universo. Lo más cómodo: $U$ = estudiantes de la UTN.`,
        T`Predicados: $m(x)$: «$x$ es mayor de 25 años» y $t(x)$: «$x$ trabaja».`,
        T`Es del molde «todos los $A$ son $B$»: $\forall x \in U,\ [m(x) \to t(x)]$.`,
        T`Si se elige $U$ = todas las personas, hace falta un predicado más, $e(x)$: «$x$ es estudiante de la UTN», y queda
          $\forall x\ [(e(x) \land m(x)) \to t(x)]$. Las dos son correctas: por eso siempre hay que decir cuál es el universo.`)}
    `),

    seccion('negar', 'Negar una frase cuantificada', X`
      Negar «todos cumplen» no es «ninguno cumple»: es «alguno no cumple». Y negar «alguno cumple» es «ninguno cumple».

      ${def('Negación de los cuantificadores', X`
        $$\neg[\forall x,\ p(x)] \Leftrightarrow \exists x,\ \neg p(x) \qquad\qquad \neg[\exists x,\ p(x)] \Leftrightarrow \forall x,\ \neg p(x)$$

        Se cambia el cuantificador y se niega el predicado.
      `)}

      Si el predicado es compuesto, se lo niega con las leyes de la lección 3. El caso más común:

      $$\neg\,\forall x\ [p(x) \to q(x)] \;\Leftrightarrow\; \exists x\ \neg[p(x) \to q(x)] \;\Leftrightarrow\; \exists x\ [p(x) \land \neg q(x)]$$

      ${resuelto('Actividad 1.11 b', P`Simbolizá y negá: «Si $x$ es cualquier número par, entonces $x$ no es divisible por 5». ¿Cuál de las dos es verdadera?`,
        T`$U = \Z$, $p(x)$: «$x$ es par», $q(x)$: «$x$ es divisible por 5». La frase es $\forall x \in \Z,\ [p(x) \to \neg q(x)]$.`,
        T`Negación: se cambia $\forall$ por $\exists$ y se niega el condicional: $\exists x \in \Z,\ [p(x) \land q(x)]$.`,
        T`En castellano: «Existe un entero que es par y divisible por 5».`,
        T`La negación es **verdadera** (por ejemplo, $x = 10$). Entonces la frase original es **falsa**: $10$ es su contraejemplo.`)}

      ${resuelto('Del TP 1, ejercicio 12', P`En $U = \N$, con $p(x)$: «$x > 2$» y $q(x)$: «$2x - 6 = 0$», hallá el valor de verdad de
        $\exists x,\ q(x)$; de $\forall x,\ p(x)$; de $\forall x\ [p(x) \to q(x)]$ y de $\forall x\ [q(x) \to p(x)]$.`,
        T`$q(x)$ solo se cumple para $x = 3$. $p(x)$ se cumple para $3, 4, 5, \dots$ y falla para $1$ y $2$.`,
        T`$\exists x,\ q(x)$ es **verdadera**: $x = 3$ sirve de ejemplo.`,
        T`$\forall x,\ p(x)$ es **falsa**: $x = 1$ es un contraejemplo ($1 > 2$ no se cumple).`,
        T`$\forall x\ [p(x) \to q(x)]$ es **falsa**: con $x = 4$ el antecedente es verdadero ($4 > 2$) y el consecuente falso ($2 \cdot 4 - 6 \neq 0$).`,
        T`$\forall x\ [q(x) \to p(x)]$ es **verdadera**: el único $x$ con antecedente verdadero es $3$, y $3 > 2$. Para todos los demás el condicional vale $1$ porque el antecedente es falso.`)}
    `),
  ];
}

const U10 = Array.from({ length: 10 }, (_, i) => i + 1);
const PRED = [['x \\text{ es par}', (x) => x % 2 === 0], ['x \\text{ es múltiplo de } 7', (x) => x % 7 === 0], ['x > 0', (x) => x > 0], ['x > 10', (x) => x > 10], ['x \\text{ es primo}', (x) => [2, 3, 5, 7].includes(x)],
  ['x^2 < 50', (x) => x * x < 50], ['x + 3 \\text{ es par}', (x) => (x + 3) % 2 === 0], ['2x - 6 = 0', (x) => 2 * x - 6 === 0], ['x \\le 10', (x) => x <= 10], ['x \\text{ es múltiplo de } 11', (x) => x % 11 === 0]];

export const practica = [
  { tipo: 'opcion', p: '«$x + 3 > 5$» es…', o: ['una proposición verdadera', 'una proposición falsa', 'un predicado: su valor depende de $x$', 'una tautología'], c: 2,
    e: 'Hasta que $x$ no tome un valor (o se la cuantifique) no tiene valor de verdad.' },
  { tipo: 'vf', p: 'En el universo $\\N$, la proposición $\\forall x,\\ x > 0$ es verdadera.', c: true, e: 'Todos los naturales son positivos. En $\\Z$ o en $\\R$ sería falsa.' },
  { tipo: 'vf', p: 'En el universo $\\R$, la proposición $\\forall x,\\ x^2 > 0$ es verdadera.', c: false, e: 'Hay un contraejemplo: $x = 0$, porque $0^2 = 0$ no es mayor que $0$.' },
  { tipo: 'opcion', p: 'Con $U$ = personas, $e(x)$: «$x$ es estudiante» y $t(x)$: «$x$ trabaja», «Todos los estudiantes trabajan» se simboliza…', o: ['$\\forall x\\ [e(x) \\land t(x)]$', '$\\forall x\\ [e(x) \\to t(x)]$', '$\\exists x\\ [e(x) \\to t(x)]$', '$\\forall x\\ [t(x) \\to e(x)]$'], c: 1,
    e: 'Con $\\forall$ va el condicional. La primera opción diría que todas las personas son estudiantes y además trabajan.' },
  { tipo: 'opcion', p: 'Con $U$ = personas, $d(x)$: «$x$ es docente» e $i(x)$: «$x$ es ingeniero», «Algún docente es ingeniero» se simboliza…', o: ['$\\exists x\\ [d(x) \\to i(x)]$', '$\\forall x\\ [d(x) \\land i(x)]$', '$\\exists x\\ [d(x) \\land i(x)]$', '$\\exists x\\ [d(x) \\lor i(x)]$'], c: 2,
    e: 'Con $\\exists$ va la conjunción: hay alguien que es las dos cosas a la vez.' },
  { tipo: 'opcion', p: '¿Cuál es la negación de «Todos los estudiantes trabajan»?', o: ['Ningún estudiante trabaja.', 'Algún estudiante no trabaja.', 'Todos los estudiantes no trabajan.', 'Algún estudiante trabaja.'], c: 1,
    e: 'Negar un «para todo» da un «existe» con el predicado negado. Alcanza con uno que no trabaje.' },
  { tipo: 'opcion', p: '¿Cuál es la negación de $\\exists x,\\ p(x)$?', o: ['$\\exists x,\\ \\neg p(x)$', '$\\forall x,\\ p(x)$', '$\\forall x,\\ \\neg p(x)$', '$\\neg\\forall x,\\ p(x)$'], c: 2, e: 'Se cambia el cuantificador y se niega el predicado: «ninguno cumple $p$».' },
  { tipo: 'opcion', p: '¿Cuál es la negación de $\\forall x\\ [p(x) \\to q(x)]$?', o: ['$\\exists x\\ [p(x) \\to \\neg q(x)]$', '$\\forall x\\ [p(x) \\land \\neg q(x)]$', '$\\exists x\\ [\\neg p(x) \\to \\neg q(x)]$', '$\\exists x\\ [p(x) \\land \\neg q(x)]$'], c: 3,
    pista: 'Primero cambiá el cuantificador; después negá el condicional.', e: 'Existe un $x$ que cumple $p$ y no cumple $q$: un contraejemplo del «para todo».' },
  { tipo: 'opcion', p: '«Existe un número entero tal que sumado a 3 da par.» Su negación es…', o: ['Existe un entero que sumado a 3 da impar.', 'Para todo entero $n$, $n + 3$ es impar.', 'Para todo entero $n$, $n + 3$ es par.', 'Ningún entero es par.'], c: 1,
    e: '$\\neg[\\exists n,\\ n + 3 \\text{ es par}] \\Leftrightarrow \\forall n,\\ n + 3 \\text{ no es par}$. (La original es verdadera, con $n = 1$; su negación es falsa.)' },
  { tipo: 'gen', generar: (az) => {
    const [texto, f] = az.elegir(PRED);
    const todos = az.moneda();
    const cumplen = U10.filter(f);
    const verdad = todos ? cumplen.length === U10.length : cumplen.length > 0;
    const falla = U10.find((x) => !f(x));
    return { tipo: 'vf', p: `En $U = \\{1, 2, \\dots, 10\\}$, la proposición $${todos ? '\\forall' : '\\exists'} x,\\ ${texto}$ es verdadera.`, c: verdad,
      e: todos ? (verdad ? 'Se cumple para los diez.' : `Falla para $x = ${falla}$: es un contraejemplo.`) : (verdad ? `Se cumple, por ejemplo, para $x = ${cumplen[0]}$.` : 'No se cumple para ninguno de los diez.') };
  } },
];
