// Unidad 1 · Lección 2: tablas de verdad.

import { X, P, T, TABLA, seccion, def, ojo, clave, fig, resuelto, metodo } from '../redaccion.js';
import { tablaVerdad, tablaParaCompletar, arbolFormula } from '../../widgets/u1.js';
import { analizar, clasificar, aTex } from '../../logica/formulas.js';

export function contenido() {
  return [
    seccion('casos', 'Todos los casos posibles', X`
      Una **tabla de verdad** muestra cuánto vale una fórmula en cada combinación posible de valores de sus variables.
      Cada variable puede valer $0$ o $1$, así que con $n$ variables hay $2^n$ combinaciones: 2 renglones con una,
      4 con dos, 8 con tres, 16 con cuatro.

      ${metodo('Armar la tabla', X`
        1. Una columna por variable. Para no saltearte ningún caso, la última alterna $0, 1$; la anterior, de a dos
           ($0, 0, 1, 1$); la anterior, de a cuatro. El primer renglón queda todo en $0$ y el último todo en $1$.
        2. Una columna por cada parte de la fórmula, de adentro hacia afuera: primero las negaciones y los paréntesis.
        3. La última columna es la fórmula completa: es la que se mira para sacar conclusiones.
      `)}

      ${fig('Una tabla, columna por columna', tablaVerdad({ formula: 'q ∧ (¬r → p)', pasos: true }), 'Usá las flechas para ir de a un paso. En cada uno se resaltan las columnas que se usan para calcular la nueva.')}

      En ese ejemplo la fórmula vale $1$ en los renglones 4, 7 y 8: cuando $p = 0, q = 1, r = 1$; cuando
      $p = 1, q = 1, r = 0$; y cuando las tres valen $1$.
    `),

    seccion('jerarquia', 'Jerarquía y conectivo principal', X`
      Cuando una fórmula no tiene paréntesis, los conectivos se aplican en un orden fijo, igual que en aritmética la
      multiplicación va antes que la suma:

      ${TABLA`
        @compacta
        Orden | Conectivo | Como en aritmética…
        1.º | $\neg$ | el signo menos pegado a un número
        2.º | $\land$ | la multiplicación
        3.º | $\lor$ y $\veebar$ | la suma
        4.º | $\to$ |
        5.º | $\leftrightarrow$ |
      `}

      El **conectivo principal** es el que se aplica último: une todo lo demás y le da nombre a la fórmula. En la
      tabla, es el de la última columna.

      ${TABLA`
        Fórmula | Se lee como | Conectivo principal | Es una…
        $p \lor q \land \neg r$ | $p \lor (q \land \neg r)$ | $\lor$ | disyunción
        $\neg p \land q \to r$ | $(\neg p \land q) \to r$ | $\to$ | condicional
        $p \lor q \leftrightarrow r \land \neg s$ | $(p \lor q) \leftrightarrow (r \land \neg s)$ | $\leftrightarrow$ | bicondicional
      `}

      ${fig('El árbol de una fórmula', arbolFormula({ formula: '¬p ∧ q → r' }), 'El conectivo principal queda arriba de todo. Lo que ata más fuerte queda más abajo, cerca de las letras.')}

      ${ojo('Los paréntesis mandan', P`$\neg p \land q$ niega solo a $p$; $\neg(p \land q)$ niega la conjunción entera.
        Si dudás de cómo se lee una fórmula, poné los paréntesis: nunca sobran. En esta guía los vas a ver casi siempre escritos.`)}
    `),

    seccion('clasificar', 'Tautología, contradicción y contingencia', X`
      Según cómo quede la última columna, una fórmula es de uno de tres tipos:

      ${def('', X`
        - **Tautología:** vale $1$ en todos los renglones. Es verdadera sin importar los valores de sus variables.
        - **Contradicción:** vale $0$ en todos los renglones. Es falsa siempre.
        - **Contingencia:** tiene al menos un $1$ y al menos un $0$. Depende del caso.
      `)}

      ${fig('Clasificá cualquier fórmula', tablaVerdad({ formula: '(p → (q → r)) ↔ ((p → q) → (p → r))', editable: true,
        lista: ['p ∨ ¬p', 'p ∧ ¬p', 'p → q', '((p → q) ∧ p) → q', '¬(p → ¬q) ↔ (q → ¬p)', '(p ⊻ q) ↔ ((p ∨ q) ∧ ¬(p ∧ q))'] }),
      'Escribí con el teclado o con las teclas de símbolos. También vale ~ para ¬, ^ para ∧, v para ∨, -> y <->.')}

      ${clave(P`Las tautologías son las que importan: una ley lógica es una tautología, y un razonamiento es válido
        cuando cierta fórmula es una tautología. Lo vas a usar en las lecciones de leyes y de razonamientos.`)}
    `),

    seccion('deducir', 'Deducir valores sin hacer la tabla', X`
      A veces se sabe cuánto vale la fórmula completa y se pregunta cuánto vale cada letra. No hace falta la tabla:
      hay tres situaciones en las que un conectivo **obliga** a sus partes.

      ${TABLA`
        Si se sabe que… | entonces, sí o sí…
        una conjunción vale $1$ | todas sus partes valen $1$
        una disyunción vale $0$ | todas sus partes valen $0$
        un condicional vale $0$ | el antecedente vale $1$ y el consecuente vale $0$
      `}

      ${resuelto('Un condicional falso', P`Se sabe que $(p \land q \land r) \to (s \lor t)$ es falsa. ¿Cuánto vale cada letra?`,
        T`Es un condicional que vale $0$: el antecedente vale $1$ y el consecuente vale $0$.`,
        T`El antecedente $p \land q \land r$ es una conjunción verdadera: $p = 1$, $q = 1$ y $r = 1$.`,
        T`El consecuente $s \lor t$ es una disyunción falsa: $s = 0$ y $t = 0$.`,
        T`Hay un único caso posible: $p = q = r = 1$ y $s = t = 0$.`)}

      ${resuelto('Del TP 1, ejercicio 3', P`Se sabe que $(\neg p \land r) \to q$ es falsa. Hallá el valor de
        $\neg p \land \neg q \land r$, de $q \to (p \land r)$ y de $(\neg r \lor q) \veebar p$.`,
        T`Condicional falso: $\neg p \land r = 1$ y $q = 0$.`,
        T`De la conjunción verdadera sale $\neg p = 1$ (o sea $p = 0$) y $r = 1$. Ya se conocen las tres: $p = 0$, $q = 0$, $r = 1$.`,
        T`$\neg p \land \neg q \land r = 1 \land 1 \land 1 = 1$.`,
        T`$q \to (p \land r)$ tiene antecedente falso ($q = 0$): vale $1$ sin mirar el resto.`,
        T`$(\neg r \lor q) \veebar p = (0 \lor 0) \veebar 0 = 0 \veebar 0 = 0$.`)}

      ${ojo('No siempre queda un solo caso', P`Si lo que se sabe es que una disyunción vale $1$, no se puede asegurar
        cuál de sus partes es la verdadera: hay tres casos posibles. Solo las tres situaciones de la tabla dan certeza.`)}
    `),
  ];
}

const PARA_CLASIFICAR = ['p ∨ ¬p', 'p ∧ ¬p', 'p → (q → p)', '(p ∧ q) → p', 'p → (p ∧ q)', '(p → q) ∧ (p ∧ ¬q)', 'p ↔ ¬p', '(p ∨ q) → p', '¬(p ∧ q) ↔ (¬p ∨ ¬q)', 'p → (p ∨ q)', '(p ∧ ¬p) → q', 'p ⊻ p'];
const TIPOS = ['tautología', 'contradicción', 'contingencia'];

export const practica = [
  { tipo: 'num', p: '¿Cuántos renglones tiene la tabla de verdad de una fórmula con 4 variables?', r: 16, e: 'Cada variable duplica la cantidad de casos: $2^4 = 16$.' },
  { tipo: 'opcion', p: '¿Cuál es el conectivo principal de $\\neg p \\land q \\to r$?', o: ['$\\neg$', '$\\land$', '$\\to$', 'No tiene'], c: 2,
    e: 'El condicional es el que menos ata de los tres: se aplica al final. La fórmula se lee $(\\neg p \\land q) \\to r$.' },
  { tipo: 'opcion', p: 'Sin paréntesis, ¿cómo se lee $p \\lor q \\land \\neg r$?', o: ['$(p \\lor q) \\land \\neg r$', '$p \\lor (q \\land \\neg r)$', '$p \\lor \\neg(q \\land r)$', '$\\neg(p \\lor q \\land r)$'], c: 1,
    e: '$\\land$ ata más fuerte que $\\lor$, como la multiplicación frente a la suma. El conectivo principal es $\\lor$.' },
  { tipo: 'tarea', p: 'Completá la última columna de la tabla de $p \\to \\neg q$. Tocá cada moneda para cambiarla.', montar: ({ resolver }) => tablaParaCompletar('p → ¬q', { resolver }),
    e: 'Solo es falsa cuando $p = 1$ y $\\neg q = 0$, es decir, en el último renglón.' },
  { tipo: 'tarea', p: 'Completá la última columna de la tabla de $(p \\lor q) \\land \\neg p$.', montar: ({ resolver }) => tablaParaCompletar('(p ∨ q) ∧ ¬p', { resolver }),
    e: 'Hace falta que $p$ sea falsa y que alguna de las dos sea verdadera: solo pasa con $p = 0$, $q = 1$.' },
  { tipo: 'gen', generar: (az) => {
    const f = az.elegir(PARA_CLASIFICAR);
    const arbol = analizar(f);
    const tipo = clasificar(arbol);
    return { tipo: 'opcion', p: `Clasificá $${aTex(arbol)}$. (Podés hacer la tabla en un papel.)`, o: ['Tautología', 'Contradicción', 'Contingencia'], c: TIPOS.indexOf(tipo),
      e: `Es una ${tipo}: ${tipo === 'tautología' ? 'la última columna es toda 1' : tipo === 'contradicción' ? 'la última columna es toda 0' : 'la última columna tiene unos y ceros'}.` };
  } },
  { tipo: 'opcion', p: 'Se sabe que $(p \\to q) \\lor r$ es **falsa**. Entonces…', o: ['$p = 1,\\ q = 0,\\ r = 0$', '$p = 0,\\ q = 0,\\ r = 0$', '$p = 1,\\ q = 1,\\ r = 0$', 'No se puede saber'], c: 0,
    pista: 'Una disyunción falsa obliga a que sus dos partes sean falsas.', e: 'La disyunción falsa obliga $p \\to q = 0$ y $r = 0$. Y el condicional falso obliga $p = 1$, $q = 0$.' },
  { tipo: 'opcion', p: 'Se sabe que $(p \\land \\neg q) \\to r$ es falsa. ¿Cuánto vale $\\neg r \\lor q$?', o: ['1', '0', 'Depende de $p$'], c: 0,
    pista: 'Primero sacá $p$, $q$ y $r$.', e: 'Condicional falso: $p \\land \\neg q = 1$ y $r = 0$, así que $p = 1$, $q = 0$, $r = 0$. Entonces $\\neg r \\lor q = 1 \\lor 0 = 1$.' },
  { tipo: 'vf', p: 'Si una fórmula vale 1 en siete de sus ocho renglones, es una tautología.', c: false, e: 'Con un solo 0 ya es una contingencia. Para ser tautología tiene que valer 1 en **todos**.' },
];
