// Unidad 1 · Lección 3: equivalencias y leyes lógicas.

import { X, P, T, TABLA, seccion, def, ojo, clave, fig, resuelto, metodo } from '../redaccion.js';
import { equivalencia, derivacion } from '../../widgets/u1.js';
import { SIMBOLOS_LOGICA } from '../../widgets/comunes.js';
import { equivale, analizar, equivalentes, aTex } from '../../logica/formulas.js';

export function contenido() {
  return [
    seccion('equivalencia', 'Decir lo mismo de otra forma', X`
      «Si llueve, me mojo» y «Si no me mojo, es que no llueve» son frases distintas que afirman exactamente lo mismo:
      no hay ninguna situación en la que una sea verdadera y la otra falsa.

      ${def('Equivalencia lógica', P`Dos fórmulas $A$ y $B$ son **lógicamente equivalentes** si tienen el mismo valor de
        verdad en todos los renglones de la tabla. Se escribe $A \Leftrightarrow B$. Es lo mismo que decir que
        $A \leftrightarrow B$ es una tautología.`)}

      ${fig('¿Son equivalentes?', equivalencia({ a: 'p → q', b: '¬q → ¬p',
        lista: [['p → q', '¬p ∨ q'], ['p → q', 'q → p'], ['¬(p ∧ q)', '¬p ∨ ¬q'], ['¬(p ∧ q)', '¬p ∧ ¬q'], ['¬(p → q)', 'p ∧ ¬q'], ['p ⊻ q', '(p ∨ q) ∧ ¬(p ∧ q)']] }),
      'Compará las dos columnas renglón por renglón. Probá los ejemplos: algunos pares se parecen mucho y no son equivalentes.')}

      ${ojo('$\\leftrightarrow$ no es $\\Leftrightarrow$', P`$p \leftrightarrow q$ es un conectivo: arma una fórmula nueva, que puede
        ser verdadera o falsa. $A \Leftrightarrow B$ es una afirmación *sobre* dos fórmulas: dice que siempre valen lo mismo.`)}
    `),

    seccion('leyes', 'Las leyes lógicas', X`
      Algunas equivalencias se usan tanto que tienen nombre. Son las **leyes lógicas**: cada una se puede comprobar
      con una tabla, y una vez comprobada se usa para transformar fórmulas sin hacer más tablas.

      ${TABLA`
        @leyes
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
      `}

      $V$ es una proposición siempre verdadera y $F$, una siempre falsa. Mirá las dos columnas: cada ley de la
      derecha sale de la de la izquierda cambiando $\land$ por $\lor$ y $V$ por $F$. Esa es la fórmula **dual**.

      Y las que traducen los otros conectivos ($\veebar$, $\to$ y $\leftrightarrow$) a $\land$, $\lor$ y $\neg$. Las del
      condicional son las que más se usan:

      ${TABLA`
        @leyes
        Equivalencia | Ley
        $p \to q \Leftrightarrow \neg p \lor q$ | Del condicional
        $p \to q \Leftrightarrow \neg q \to \neg p$ | Del contrarrecíproco
        $\neg(p \to q) \Leftrightarrow p \land \neg q$ | Negación del condicional
        $p \leftrightarrow q \Leftrightarrow (p \to q) \land (q \to p)$ | Del bicondicional
        $\neg(p \leftrightarrow q) \Leftrightarrow (p \land \neg q) \lor (q \land \neg p)$ | Negación del bicondicional
        $p \veebar q \Leftrightarrow (p \land \neg q) \lor (q \land \neg p)$ | De la disyunción excluyente
        $(p \veebar q) \veebar r \Leftrightarrow p \veebar (q \veebar r)$ | Asociativa de la excluyente
      `}

      Mirá las dos que tienen el mismo lado derecho: $p \veebar q$ y $\neg(p \leftrightarrow q)$ son equivalentes. «Una
      u otra, pero no ambas» es lo mismo que «no valen lo mismo».

      ${clave(P`Tres para saber de memoria: **De Morgan** (la negación entra al paréntesis y da vuelta el conectivo),
        **del condicional** ($p \to q$ es «no $p$, o $q$») y **negación del condicional** (un «si… entonces» es falso
        cuando pasa lo primero *y no* lo segundo).`)}
    `),

    seccion('demostrar', 'Demostrar con leyes', X`
      Para probar que $A \Leftrightarrow B$ sin tabla, se parte de $A$ y se la va transformando, una ley por renglón,
      hasta llegar a $B$. Cada renglón es equivalente al anterior, así que el último es equivalente al primero.

      ${metodo('Por dónde empezar', X`
        1. Si hay condicionales, casi siempre conviene sacarlos primero con la ley del condicional.
        2. Si hay una negación delante de un paréntesis, metela adentro con De Morgan.
        3. Buscá $p \land \neg p$ o $p \lor \neg p$ (inversos) y después limpiá con neutros o dominación.
      `)}

      ${fig('(p → q) ∧ (p → r) ⇔ p → (q ∧ r)', derivacion('(p → q) ∧ (p → r)', [
        ['(¬p ∨ q) ∧ (¬p ∨ r)', 'del condicional (dos veces)'], ['¬p ∨ (q ∧ r)', 'distributiva'], ['p → (q ∧ r)', 'del condicional']]),
      'Pensá qué ley usarías antes de destapar cada paso.')}

      ${fig('¬((r ∨ p) ∧ ¬p) ⇔ ¬r ∨ p', derivacion('¬((r ∨ p) ∧ ¬p)', [
        ['¬((r ∧ ¬p) ∨ (p ∧ ¬p))', 'distributiva'], ['¬((r ∧ ¬p) ∨ F)', 'inversos'], ['¬(r ∧ ¬p)', 'neutros'], ['¬r ∨ ¬¬p', 'De Morgan'], ['¬r ∨ p', 'doble negación']]))}

      ${fig('Del TP 1, ejercicio 5 a: p → (q → r) ⇔ (p ∧ q) → r', derivacion('p → (q → r)', [
        ['¬p ∨ (q → r)', 'del condicional'], ['¬p ∨ (¬q ∨ r)', 'del condicional'], ['(¬p ∨ ¬q) ∨ r', 'asociativa'], ['¬(p ∧ q) ∨ r', 'De Morgan'], ['(p ∧ q) → r', 'del condicional']]))}
    `),

    seccion('frases', 'Reformular y negar frases', X`
      Las leyes también sirven con palabras. Tres casos que piden siempre:

      ${TABLA`
        Frase | Equivale a | Ley
        «No es cierto que no estudié.» | «Estudié.» | Doble negación
        «No estudié inglés ni francés.» | «No es cierto que estudié inglés o francés.» | De Morgan
        «No es cierto que, si cobro, viajaré al sur.» | «Cobro, pero no viajaré al sur.» | Negación del condicional
      `}

      ${resuelto('Negar una conjunción', P`Simbolizá «Aprobaré Álgebra y Discreta», negala y escribí la negación en castellano.`,
        T`$p$: «aprobaré Álgebra», $q$: «aprobaré Discreta». La frase es $p \land q$.`,
        T`Su negación es $\neg(p \land q)$, que por De Morgan equivale a $\neg p \lor \neg q$.`,
        T`«No aprobaré Álgebra **o** no aprobaré Discreta.» Con que falle una alcanza para que la frase original sea falsa.`)}

      ${resuelto('Negar un condicional', P`Negá «Si la universidad brinda becas de estudio, podré estudiar».`,
        T`$p$: «la universidad brinda becas», $q$: «podré estudiar». La frase es $p \to q$.`,
        T`$\neg(p \to q) \Leftrightarrow p \land \neg q$, por la ley de negación del condicional.`,
        T`«La universidad brinda becas de estudio, **pero** no podré estudiar.»`)}

      ${ojo('La negación de un «si… entonces» no es otro «si… entonces»', P`Negar $p \to q$ **no** da $p \to \neg q$ ni
        $\neg p \to \neg q$. Da una conjunción: pasa lo primero y no pasa lo segundo. Es el único renglón donde el condicional era falso.`)}
    `),
  ];
}

const PARES = [['p → q', '¬p ∨ q'], ['p → q', '¬q → ¬p'], ['p → q', 'q → p'], ['p → q', '¬p → ¬q'], ['¬(p ∨ q)', '¬p ∧ ¬q'], ['¬(p ∨ q)', '¬p ∨ ¬q'], ['p ∧ (p ∨ q)', 'p'], ['p ∨ (q ∧ r)', '(p ∨ q) ∧ r'],
  ['¬(p → q)', 'p ∧ ¬q'], ['¬(p → q)', '¬p → ¬q'], ['p ↔ q', '(p → q) ∧ (q → p)'], ['p ∧ (q ∨ r)', '(p ∧ q) ∨ (p ∧ r)'], ['p ⊻ q', '¬(p ↔ q)'], ['(p ∧ q) → r', 'p → (q → r)'], ['(p → q) → r', 'p → (q → r)']];
const sin = (t, ...prohibidos) => !prohibidos.some((x) => t.includes(x));

export const practica = [
  { tipo: 'opcion', p: '¿Cuál de estas fórmulas es equivalente a $p \\to q$?', o: ['$q \\to p$', '$\\neg p \\lor q$', '$p \\land \\neg q$', '$\\neg p \\to \\neg q$'], c: 1,
    e: 'Es la ley del condicional. $q \\to p$ es la recíproca y $\\neg p \\to \\neg q$ la contraria: ninguna de las dos equivale a la original.' },
  { tipo: 'opcion', p: '¿Qué ley justifica $\\neg(p \\lor q) \\Leftrightarrow \\neg p \\land \\neg q$?', o: ['Distributiva', 'Absorción', 'De Morgan', 'Doble negación'], c: 2,
    e: 'La negación entra al paréntesis, niega cada parte y cambia $\\lor$ por $\\land$.' },
  { tipo: 'opcion', p: '¿Qué ley justifica $p \\lor (p \\land q) \\Leftrightarrow p$?', o: ['Idempotencia', 'Absorción', 'Neutros', 'Inversos'], c: 1,
    e: 'Si $p$ es verdadera, todo es verdadero; si es falsa, $p \\land q$ también lo es. La parte $(p \\land q)$ queda «absorbida».' },
  { tipo: 'texto', p: 'Escribí una fórmula equivalente a $\\neg(p \\land \\neg q)$ **sin paréntesis**.', teclas: SIMBOLOS_LOGICA, r: (t) => equivale(t, '¬p ∨ q') && sin(t, '(', ')'),
    pista: 'De Morgan, y después doble negación.', e: '$\\neg(p \\land \\neg q) \\Leftrightarrow \\neg p \\lor \\neg\\neg q \\Leftrightarrow \\neg p \\lor q$.' },
  { tipo: 'texto', p: 'Escribí la negación de $p \\to q$ **sin usar** $\\to$ ni paréntesis.', teclas: SIMBOLOS_LOGICA, r: (t) => equivale(t, 'p ∧ ¬q') && sin(t, '→', '->', '(', '=>'),
    pista: 'Un condicional es falso en un solo caso.', e: '$p \\land \\neg q$: pasa lo primero y no pasa lo segundo.' },
  { tipo: 'opcion', p: '¿Cuál es la negación de «Si llueve, voy al cine»?', o: ['Si llueve, no voy al cine.', 'Si no llueve, no voy al cine.', 'Llueve y no voy al cine.', 'No llueve y voy al cine.'], c: 2,
    e: 'Negación del condicional: $\\neg(p \\to q) \\Leftrightarrow p \\land \\neg q$.' },
  { tipo: 'opcion', p: '¿Cuál es el contrarrecíproco de «Si estudio, apruebo»?', o: ['Si apruebo, estudié.', 'Si no estudio, no apruebo.', 'Si no apruebo, no estudié.', 'Estudio y no apruebo.'], c: 2,
    e: '$p \\to q \\Leftrightarrow \\neg q \\to \\neg p$: se dan vuelta y se niegan las dos partes. Dice lo mismo que la original.' },
  { tipo: 'opcion', p: 'La negación de «No estudiaré electrónica ni informática» es…', o: ['Estudiaré electrónica e informática.', 'Estudiaré electrónica o informática.', 'No estudiaré electrónica o no estudiaré informática.', 'Estudiaré electrónica pero no informática.'], c: 1,
    pista: 'La frase es $\\neg p \\land \\neg q$. Negala con De Morgan.', e: '$\\neg(\\neg p \\land \\neg q) \\Leftrightarrow p \\lor q$: alcanza con que estudie una de las dos.' },
  { tipo: 'gen', generar: (az) => {
    const [a, b] = az.elegir(PARES);
    const A = analizar(a); const B = analizar(b);
    const r = equivalentes(A, B);
    return { tipo: 'vf', p: `$${aTex(A)} \\Leftrightarrow ${aTex(B)}$`, c: r.si,
      e: r.si ? 'Las dos tienen la misma tabla.' : `No: difieren cuando ${Object.entries(r.contra).map(([k, v]) => `$${k} = ${v}$`).join(', ')}.` };
  } },
  { tipo: 'opcion', p: 'En una demostración aparece el paso $(r \\land \\neg p) \\lor F \\Leftrightarrow r \\land \\neg p$. ¿Qué ley se usó?', o: ['Dominación', 'Inversos', 'Neutros', 'Absorción'], c: 2,
    e: '$F$ es el neutro de la disyunción: agregarla con un «o» no cambia nada.' },
];
