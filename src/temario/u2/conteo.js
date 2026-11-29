// Unidad 2 · Lección 6: principios de conteo.

import { X, P, T, TABLA, seccion, def, ej, ojo, clave, fig, resuelto, metodo } from '../redaccion.js';
import { arbolConteo, cadenaBits } from '../../widgets/u2.js';

export function contenido() {
  return [
    seccion('idea', 'Contar sin enumerar', X`
      ¿Cuántas contraseñas de 8 caracteres hay? ¿Cuántas patentes distintas? Listarlas es imposible, pero no hace
      falta: si la tarea se puede partir en pasos, alcanza con saber de cuántas maneras se hace cada paso. Todo el
      conteo de esta unidad sale de dos principios.
    `),

    seccion('multiplicacion', 'Principio de multiplicación', X`
      ${def('Principio de multiplicación', P`Si una tarea se hace en $k$ pasos **uno después del otro**, y el primero se puede
        hacer de $m_1$ maneras, el segundo de $m_2$, …, y el último de $m_k$, entonces la tarea completa se puede hacer de
        $m_1 \cdot m_2 \cdots m_k$ maneras.`)}

      Una ONG elige su junta directiva: para presidente hay 3 candidatos, para secretario 2 y para tesorero otros 2.
      Cada camino del árbol es una junta posible.

      ${fig('Diagrama de árbol', arbolConteo(), 'El árbol sirve para entender por qué se multiplica. Cuando hay muchas opciones, se hace la cuenta y no el dibujo.')}

      ${TABLA`
        Problema | Pasos | Total
        Tirar dos dados de distinto color | $6$ resultados del primero, $6$ del segundo | $6 \cdot 6 = 36$
        Tirar un dado y una moneda | $6$ y $2$ | $6 \cdot 2 = 12$
        Etiqueta: una letra y tres dígitos, **con** repetición | $26,\ 10,\ 10,\ 10$ | $26\,000$
        Etiqueta: una letra y tres dígitos **distintos** | $26,\ 10,\ 9,\ 8$ | $18\,720$
      `}

      ${ojo('Con o sin repetición', P`Si no se puede repetir, cada paso tiene una opción menos que el anterior: $10 \cdot 9 \cdot 8$.
        Si se puede, todos los pasos tienen las mismas: $10 \cdot 10 \cdot 10$. Es lo primero que hay que leer en el enunciado.`)}
    `),

    seccion('adicion', 'Principio de adición', X`
      ${def('Principio de adición', P`Si una tarea se puede hacer de $m_1$ maneras **o** de $m_2$ maneras, y las dos formas son
        **excluyentes** (no se pueden dar a la vez), entonces hay $m_1 + m_2$ maneras de hacerla. Vale igual para $k$ alternativas.`)}

      ${TABLA`
        Problema | Alternativas excluyentes | Total
        Elegir **un** libro entre 10 de ficción y 14 novelas | ficción **o** novela | $10 + 14 = 24$
        Cocinar un pollo: 3 recetas al horno, 2 frito, 4 hervido | al horno **o** frito **o** hervido | $3 + 2 + 4 = 9$
        Tirar dos dados y que la suma sea 7 u 11 | suma 7 (6 casos) **o** suma 11 (2 casos) | $6 + 2 = 8$
      `}

      ${clave(P`La palabra del enunciado avisa cuál usar. «Y», «después», «seguido de»: se multiplica. «O», cuando una
        opción descarta a la otra: se suma.`)}
    `),

    seccion('combinar', 'Los dos juntos', X`
      Muchos problemas tienen las dos cosas: alternativas que se suman, y adentro de cada una, pasos que se multiplican.

      ${resuelto('Elegir un auto', P`La marca A tiene 2 modelos y 3 colores; la marca B, 4 modelos y 5 colores. ¿De cuántas maneras se puede elegir un auto?`,
        T`Es marca A **o** marca B: dos alternativas excluyentes. Se van a sumar.`,
        T`Dentro de A hay que elegir modelo **y** color: $2 \cdot 3 = 6$. Dentro de B: $4 \cdot 5 = 20$.`,
        T`En total, $6 + 20 = 26$ elecciones posibles.`)}

      ${resuelto('Cadenas de bits', P`¿Cuántas cadenas de 8 bits empiezan con 11 y terminan con 00?`,
        T`Se arma en tres pasos: los dos primeros bits, los cuatro del medio y los dos últimos.`,
        T`Los dos primeros tienen que ser 11: una sola manera. Los dos últimos, 00: una sola manera.`,
        T`Cada uno de los cuatro del medio puede ser 0 o 1: $2 \cdot 2 \cdot 2 \cdot 2 = 2^4 = 16$.`,
        T`$1 \cdot 16 \cdot 1 = 16$ cadenas.`)}

      ${fig('Probalo con monedas', cadenaBits({ largo: 8, fijos: { 0: 1, 1: 1, 6: 0, 7: 0 } }), 'Los bits punteados están fijos. Los otros cuatro se pueden cambiar.')}

      ${metodo('Antes de hacer cuentas', X`
        1. ¿En cuántos pasos se arma lo que hay que contar? Escribí una casilla por paso.
        2. ¿Cuántas opciones hay en cada casilla? Fijate si se puede repetir.
        3. ¿Hay casos distintos que no se pueden dar a la vez? Contá cada uno por separado y sumá.
      `)}

      ${ej('Direcciones de memoria', P`Con un byte (8 bits) se pueden formar $2^8 = 256$ direcciones distintas. Con dos bytes,
        $2^{16} = 65\,536$; con cuatro, $2^{32} = 4\,294\,967\,296$. Cada bit que se agrega duplica la cantidad.`)}
    `),
  ];
}

export const practica = [
  { tipo: 'num', p: 'Hay 10 libros de programación y 11 de matemática discreta, todos distintos. ¿Cuántos arreglos de dos libros se pueden formar con uno de programación seguido de uno de discreta?', r: 110, e: 'Un paso y después el otro: $10 \\cdot 11 = 110$.' },
  { tipo: 'num', p: '¿Cuántos números de tres dígitos se pueden formar con los dígitos 1, 2, 3, 4, 5 y 6? (Se pueden repetir.)', r: 216, e: '$6 \\cdot 6 \\cdot 6 = 216$.' },
  { tipo: 'num', p: '¿Cuántos códigos de una letra seguida de un dígito se pueden formar con las 26 letras y los dígitos del 0 al 9?', r: 260, e: '$26 \\cdot 10 = 260$.' },
  { tipo: 'num', p: 'En una baraja española hay 4 caballos y 4 reyes. ¿De cuántas formas se puede sacar una carta que sea un caballo o un rey?', r: 8, e: 'Son alternativas excluyentes (una carta no es las dos cosas): $4 + 4 = 8$.' },
  { tipo: 'opcion', p: 'Un estudiante puede elegir un proyecto de una lista de 23, de otra de 15 o de otra de 19, sin proyectos repetidos entre listas. ¿Cuántos proyectos tiene para elegir?', o: ['$23 \\cdot 15 \\cdot 19 = 6555$', '$23 + 15 + 19 = 57$', '$3$', '$23 \\cdot 15 + 19 = 364$'], c: 1,
    e: 'Elige **uno**, de una lista **o** de otra: principio de adición.' },
  { tipo: 'num', p: '¿Cuántos números de tres cifras se pueden formar usando solo los dígitos 1 y 2?', r: 8, e: 'Cada cifra tiene 2 opciones: $2^3 = 8$.' },
  { tipo: 'num', p: 'Un colegio ofrece 10 materias de matemática, 3 de lenguaje y 4 de historia. Un estudiante cursa cinco materias en este orden: dos de matemática (distintas), una de lenguaje y dos de historia (distintas). ¿De cuántas maneras puede armar su plan?', r: 3240,
    pista: 'Cinco casillas: $10 \\cdot 9$ para las de matemática…', e: '$10 \\cdot 9 \\cdot 3 \\cdot 4 \\cdot 3 = 3240$.' },
  { tipo: 'gen', generar: (az) => {
    const r = az.entero(1, 2); const c = az.entero(2, 3); const p = az.entero(3, 5); const z = az.entero(2, 4);
    return { tipo: 'num', p: `Tenés ${p} remeras, ${z} pantalones y ${c} pares de zapatillas${r === 2 ? ', y además podés ponerte gorra o no' : ''}. ¿Cuántas combinaciones de ropa distintas podés armar?`,
      r: p * z * c * r, e: `$${p} \\cdot ${z} \\cdot ${c}${r === 2 ? ' \\cdot 2' : ''} = ${p * z * c * r}$.` };
  } },
  { tipo: 'gen', generar: (az) => {
    const n = az.entero(5, 10); const fijos = az.entero(2, 4);
    return { tipo: 'num', p: `¿Cuántas cadenas de ${n} bits tienen sus primeros ${fijos} bits iguales a 1?`, r: 2 ** (n - fijos), e: `Los ${fijos} primeros están fijos; los otros ${n - fijos} son libres: $2^{${n - fijos}} = ${2 ** (n - fijos)}$.` };
  } },
  { tipo: 'num', p: '¿Cuántas posiciones de memoria distintas se pueden direccionar con dos bytes?', r: 65536, e: 'Dos bytes son 16 bits: $2^{16} = 65\\,536$.' },
];
