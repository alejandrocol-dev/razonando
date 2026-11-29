// Unidad 1 · Lección 4: circuitos lógicos y compuertas (teoría, págs. 27 a 30).

import { X, P, T, TABLA, seccion, def, ej, ojo, clave, fig, resuelto, metodo } from '../redaccion.js';
import { circuito, compuertas } from '../../widgets/u1.js';
import { SIMBOLOS_LOGICA } from '../../widgets/comunes.js';
import { equivale, analizar, evaluar, aTex } from '../../logica/formulas.js';

export function contenido() {
  return [
    seccion('llaves', 'Cada proposición, una llave', X`
      La lógica de proposiciones se puede construir con cables. La idea del apunte es representar cada proposición con
      una **llave** (un interruptor) y preguntarse si la corriente puede ir de un terminal $T_1$ a otro $T_2$.

      ${def('Circuito lógico', P`Cada proposición es una llave: si es **verdadera**, la llave está **cerrada** y deja pasar
        la corriente; si es **falsa**, está **abierta** y la corta. La proposición compuesta es verdadera cuando pasa
        corriente de $T_1$ a $T_2$.`)}

      Con una sola llave no hay mucho para ver: pasa corriente si y solo si $p = 1$. Tocá la llave (o la moneda) para abrirla y cerrarla.

      ${fig('Una llave sola', circuito({ formula: 'p' }))}

      ${ojo('La llave negada', P`$\neg p$ también es una llave, pero trabaja al revés: está cerrada cuando $p$ es falsa.
        En un circuito pueden aparecer $p$ y $\neg p$ a la vez, y se mueven juntas: si una se cierra, la otra se abre.
        En los gráficos de la guía, las llaves negadas llevan el rótulo en otro color.`)}
    `),

    seccion('serie', 'Serie y paralelo', X`
      Con dos llaves hay dos maneras de conectarlas, y cada una es un conectivo:

      ${TABLA`
        Conexión | Pasa corriente cuando… | Conectivo
        **En serie** (una detrás de la otra) | las dos están cerradas | $p \land q$
        **En paralelo** (una al lado de la otra) | al menos una está cerrada | $p \lor q$
      `}

      ${fig('Serie y paralelo', circuito({ formula: 'p ∧ q', lista: ['p ∧ q', 'p ∨ q', 'p ∧ (q ∨ r)', '(p ∧ q) ∨ r', '(p ∨ q) ∧ (p ∨ r)', '(p ∧ q) ∨ (¬p ∧ ¬q)'] }),
        'Probá los ejemplos. El camino por donde pasa la corriente se pinta entero; una llave cerrada en una rama muerta queda sin color.')}

      ${clave(P`En serie, una sola llave abierta corta todo: es la conjunción, que con un $0$ ya vale $0$. En paralelo,
        una sola llave cerrada alcanza: es la disyunción, que con un $1$ ya vale $1$.`)}

      Los circuitos más grandes se arman combinando las dos ideas. El último ejemplo, $(p \land q) \lor (\neg p \land \neg q)$,
      deja pasar corriente justo cuando $p$ y $q$ valen lo mismo: es el bicondicional $p \leftrightarrow q$ hecho con llaves.
    `),

    seccion('armar', 'De la fórmula al circuito, y al revés', X`
      Las llaves solo saben hacer $\land$, $\lor$ y $\neg$. Para dibujar un condicional o un bicondicional, primero se
      reescribe la fórmula con las leyes de la lección anterior.

      ${metodo('Dibujar el circuito de una fórmula', X`
        1. Sacá las flechas: $p \to q$ es $\neg p \lor q$ (ley del condicional) y $p \leftrightarrow q$ es $(p \land q) \lor (\neg p \land \neg q)$.
        2. Llevá las negaciones hasta las variables con De Morgan: así cada $\neg$ queda pegado a una llave.
        3. Cada $\land$ es una conexión en serie y cada $\lor$, una en paralelo. Empezá por el conectivo principal y andá hacia adentro.
      `)}

      ${fig('Escribí una fórmula y mirá su circuito', circuito({ formula: 'p → q', editable: true, lista: ['p → q', '¬(p ∧ q)', 'p ↔ q', 'p ⊻ q', '(p ∨ q) ∧ ¬r', 'p ∨ (p ∧ q)'] }),
        'Si la fórmula tiene →, ↔ o ⊻, abajo aparece la versión con ∧, ∨ y ¬ que se usó para dibujar.')}

      ${resuelto('Leer un circuito', P`Las llaves $p$ y $q$ están en paralelo, y ese bloque está en serie con la llave $\neg r$.
        ¿Qué fórmula representa el circuito, y cuándo pasa corriente?`,
        T`El bloque en paralelo es $p \lor q$. Ponerlo en serie con $\neg r$ es una conjunción: $(p \lor q) \land \neg r$.`,
        T`Pasa corriente cuando las dos partes de la serie conducen: $r = 0$ (la llave $\neg r$ cerrada) y, además, $p = 1$ o $q = 1$.`,
        T`Son tres casos de los ocho: $(p, q, r) = (1, 0, 0)$, $(0, 1, 0)$ y $(1, 1, 0)$.`)}

      ${ej('Simplificar ahorra llaves', P`$p \lor (p \land q)$ necesita tres llaves: $p$ en paralelo con la serie $p, q$.
        Por la ley de absorción equivale a $p$, que es una sola llave. Los dos circuitos dejan pasar corriente en los
        mismos casos, así que hacen exactamente lo mismo. Por eso las leyes lógicas sirven para diseñar circuitos más baratos.`)}
    `),

    seccion('compuertas', 'Compuertas lógicas', X`
      En la electrónica digital no se usan llaves sino **compuertas**: dispositivos que reciben señales $0$ o $1$ por sus
      entradas y devuelven una señal en su salida. Un circuito digital se piensa como una caja negra que, para cada
      combinación de entradas, da una salida, y se describe con su tabla de entrada/salida.

      ${fig('Las cuatro compuertas del apunte', compuertas(), 'Elegí la compuerta y cambiá las entradas. El renglón resaltado de la tabla es el caso actual.')}

      ${TABLA`
        Compuerta | Acción | Expresión | Conectivo
        NOT | Inversora | $\neg p$ | negación
        AND | Multiplicadora | $p \cdot q$ | conjunción
        OR | Suma inclusiva | $p + q$ | disyunción
        XOR | Suma exclusiva | $p \oplus q$ | disyunción excluyente
      `}

      ${clave(P`Es la misma lógica con otra notación: $p \cdot q$ es $p \land q$ y $p + q$ es $p \lor q$. Por eso a la
        conjunción se la llama *producto lógico* y a la disyunción, *suma lógica*. Combinando compuertas se arman todas
        las operaciones de un procesador, desde sumar dos números hasta comparar dos letras.`)}
    `),
  ];
}

const PARA_PROBAR = ['p ∧ q', 'p ∨ q', 'p ∧ ¬q', '¬p ∨ q', '(p ∨ q) ∧ r', '(p ∧ q) ∨ r', 'p ∧ (q ∨ ¬r)', '(p ∨ ¬q) ∧ (q ∨ r)'];
const DESCRIPCION = {
  'p ∧ q': 'las llaves $p$ y $q$ en serie', 'p ∨ q': 'las llaves $p$ y $q$ en paralelo', 'p ∧ ¬q': 'las llaves $p$ y $\\neg q$ en serie',
  '¬p ∨ q': 'las llaves $\\neg p$ y $q$ en paralelo', '(p ∨ q) ∧ r': '$p$ y $q$ en paralelo, y ese bloque en serie con $r$',
  '(p ∧ q) ∨ r': '$p$ y $q$ en serie, y ese bloque en paralelo con $r$', 'p ∧ (q ∨ ¬r)': '$q$ y $\\neg r$ en paralelo, y ese bloque en serie con $p$',
  '(p ∨ ¬q) ∧ (q ∨ r)': 'un bloque con $p$ y $\\neg q$ en paralelo, en serie con otro bloque con $q$ y $r$ en paralelo',
};

export const practica = [
  { tipo: 'opcion', p: 'Dos llaves conectadas **en serie** representan…', o: ['$p \\lor q$', '$p \\land q$', '$p \\to q$', '$p \\veebar q$'], c: 1,
    e: 'La corriente tiene que atravesar las dos: pasa solo si las dos están cerradas, igual que la conjunción.' },
  { tipo: 'opcion', p: 'Dos llaves conectadas **en paralelo** representan…', o: ['$p \\land q$', '$\\neg(p \\land q)$', '$p \\lor q$', '$p \\leftrightarrow q$'], c: 2,
    e: 'La corriente puede ir por cualquiera de las dos ramas: alcanza con que una esté cerrada, igual que la disyunción.' },
  { tipo: 'vf', p: 'En un circuito en serie con tres llaves, alcanza con que una esté abierta para que no pase corriente.', c: true,
    e: 'Es una conjunción de tres: con un solo $0$ vale $0$.' },
  { tipo: 'texto', p: 'Escribí la fórmula del circuito con las llaves $p$ y $q$ en paralelo, y ese bloque en serie con la llave $r$.', teclas: SIMBOLOS_LOGICA,
    r: (t) => equivale(t, '(p ∨ q) ∧ r'), pista: 'El paralelo es una disyunción; ponerlo en serie con otra llave es una conjunción.', e: '$(p \\lor q) \\land r$.' },
  { tipo: 'opcion', p: 'Para dibujar $p \\to q$ con llaves, ¿qué circuito se usa?', o: ['$p$ y $q$ en serie', '$\\neg p$ y $q$ en paralelo', '$p$ y $\\neg q$ en paralelo', '$\\neg p$ y $\\neg q$ en serie'], c: 1,
    pista: 'Usá la ley del condicional.', e: '$p \\to q \\Leftrightarrow \\neg p \\lor q$: una llave negada en paralelo con otra.' },
  { tipo: 'opcion', p: '$p \\lor (p \\land q)$ se dibuja con tres llaves. ¿Con cuántas se puede hacer un circuito que funcione igual?', o: ['1', '2', '3', 'No se puede achicar'], c: 0,
    e: 'Por absorción, $p \\lor (p \\land q) \\Leftrightarrow p$: alcanza con la llave $p$.' },
  { tipo: 'opcion', p: 'Una compuerta XOR recibe $1$ y $1$. ¿Qué sale?', o: ['0', '1'], c: 0, e: 'La suma exclusiva da $1$ solo cuando las entradas son distintas: $1 \\oplus 1 = 0$.' },
  { tipo: 'opcion', p: 'En la notación de las compuertas, $p + q$ es…', o: ['la conjunción', 'la disyunción inclusiva', 'la disyunción excluyente', 'la suma de dos números'], c: 1,
    e: 'Es la compuerta OR: vale $1$ si al menos una entrada vale $1$. Con $1 + 1$ da $1$, no $2$.' },
  { tipo: 'gen', generar: (az) => {
    const f = az.elegir(PARA_PROBAR);
    const asig = { p: az.entero(0, 1), q: az.entero(0, 1), r: az.entero(0, 1) };
    const v = evaluar(analizar(f), asig);
    const usaR = f.includes('r');
    return { tipo: 'opcion', p: `Un circuito tiene ${DESCRIPCION[f]}. Con $p = ${asig.p}$${usaR ? `, $q = ${asig.q}$ y $r = ${asig.r}$` : ` y $q = ${asig.q}$`}, ¿pasa corriente?`,
      o: ['Sí', 'No'], c: v ? 0 : 1, e: `El circuito es $${aTex(analizar(f))}$, que con esos valores vale ${v}.` };
  } },
];
