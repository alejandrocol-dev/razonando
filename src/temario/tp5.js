// TP 5 · Sucesiones, recurrencia e inducción, resuelto paso a paso.

import { X, P } from './redaccion.js';
import { pertenece, resolver, sumatoria, comprobarIgualdad } from '../widgets/u5.js';

export const intro = 'Palabras sobre un alfabeto, fórmulas explícitas y recursivas, recurrencias lineales, sumas con Σ e inducción: los ejercicios del TP 5, con los gráficos de la unidad.';

export const ejercicios = () => [
  { n: '2', titulo: '¿La cadena está en A*?', leccion: 'sucesiones',
    enunciado: P`Con el alfabeto $A = \{ab, bc, ba\}$, ¿cuáles de estas cadenas pertenecen a $A^*$? i) ababab ii) abc iii) abba iv) abbcbaba v) bcabbab vi) abbbcba`,
    pasos: [
      P`Una cadena está en $A^*$ si se puede cortar en pedazos que sean símbolos del alfabeto. Como todos los símbolos tienen dos letras, la cadena tiene que tener una cantidad **par** de letras.`,
      P`**ii)** abc, **v)** bcabbab y **vi)** abbbcba tienen 3, 7 y 7 letras: **no** están.`,
      P`**i)** ab · ab · ab: **sí**. **iii)** ab · ba: **sí**. **iv)** ab · bc · ba · ba: **sí**.`,
    ],
    probar: pertenece({}) },
  { n: '3', titulo: 'Fórmulas explícitas', leccion: 'progresiones',
    enunciado: P`a) $1, \frac13, \frac19, \frac{1}{27}, \dots$ b) $3, 9, 27, 81, \dots$ c) $-5, 9, -13, 17, -21, \dots$ d) $-2, 4, -6, 8, \dots$ e) $1, -\frac12, \frac14, -\frac18, \dots$ f) $-4, -2, 0, 2, 4, \dots$`,
    pasos: [
      P`**a)** Geométrica de razón $\frac13$ con $a_1 = 1$: $a_n = \left(\frac13\right)^{n-1}$. **b)** Razón 3: $a_n = 3^n$.`,
      P`**c)** Sin el signo: $5, 9, 13, 17, \dots$, aritmética de diferencia 4: $4n + 1$. Los impares van negativos: $a_n = (-1)^n (4n + 1)$.`,
      P`**d)** $a_n = (-1)^n \cdot 2n$. **e)** Geométrica de razón $-\frac12$: $a_n = \left(-\frac12\right)^{n-1}$.`,
      P`**f)** Aritmética de diferencia 2 con $a_1 = -4$: $a_n = -4 + 2(n - 1) = 2n - 6$.`,
      P`Siempre conviene verificar con un par de términos: en c), $a_3 = (-1)^3 \cdot 13 = -13$.`,
    ] },
  { n: '4', titulo: 'Relaciones de recurrencia', leccion: 'recurrencia',
    enunciado: P`a) $1, 3, 12, 60, 360, \dots$ b) $3, 3, 6, 9, 15, 24, \dots$ c) $0, 2, 6, 14, 30, 62, \dots$ d) $a_n = 5n$ e) $a_n = 3n + 5$ f) $a_n = 4n + 1$, $n \in \N_0$`,
    pasos: [
      P`**a)** Cada término se obtiene multiplicando: $3 = 3 \cdot 1$, $12 = 4 \cdot 3$, $60 = 5 \cdot 12$. $a_1 = 1$, $a_n = (n + 1)\, a_{n-1}$.`,
      P`**b)** Cada uno es la suma de los dos anteriores: $a_1 = a_2 = 3$, $a_n = a_{n-1} + a_{n-2}$.`,
      P`**c)** $2 = 2 \cdot 0 + 2$, $6 = 2 \cdot 2 + 2$, $14 = 2 \cdot 6 + 2$: $a_1 = 0$, $a_n = 2a_{n-1} + 2$.`,
      P`**d)** $a_1 = 5$, $a_n = a_{n-1} + 5$. **e)** $a_1 = 8$, $a_n = a_{n-1} + 3$. **f)** $a_0 = 1$, $a_n = a_{n-1} + 4$.`,
    ] },
  { n: '7', titulo: 'Resolver recurrencias', leccion: 'resolver',
    enunciado: P`a) $a_{n+1} + 2a_n = 0$, $a_0 = 1$ b) $3a_{n+1} - 4a_n = 0$, $a_1 = 5$ c) $a_n = 3a_{n-1}$, $a_0 = 5$ d) $a_n + a_{n-1} - 6a_{n-2} = 0$, $a_0 = 1$, $a_1 = -2$ e) $a_{n+2} = 4a_{n+1} - 4a_n$, $a_0 = 1$, $a_1 = 3$`,
    pasos: [
      P`Las tres primeras son lineales homogéneas de primer orden: $a_{n+1} = k\,a_n$ tiene solución $a_n = a_0\, k^n$.`,
      P`**a)** $a_{n+1} = -2a_n$: $a_n = (-2)^n$. **b)** $a_{n+1} = \frac43 a_n$, empezando en $n = 1$: $a_n = 5 \left(\frac43\right)^{n-1}$. **c)** $a_n = 5 \cdot 3^n$.`,
      P`**d)** Segundo orden. Ecuación característica $x^2 + x - 6 = 0$: raíces $2$ y $-3$. Solución $a_n = u \cdot 2^n + v \cdot (-3)^n$.`,
      P`Con $a_0 = 1$: $u + v = 1$; con $a_1 = -2$: $2u - 3v = -2$. Resulta $u = \frac15$, $v = \frac45$: $a_n = \frac{2^n + 4(-3)^n}{5}$. Verificación: $a_2 = -a_1 + 6a_0 = 8$ y la fórmula da $\frac{4 + 36}{5} = 8$.`,
      P`**e)** $a_n - 4a_{n-1} + 4a_{n-2} = 0$: $x^2 - 4x + 4 = 0$, raíz doble $2$. $a_n = u \cdot 2^n + v \cdot n \cdot 2^n$; $u = 1$ y $2u + 2v = 3$ dan $v = \frac12$. $a_n = (2 + n)\, 2^{n-1}$.`,
    ],
    probar: resolver({ k1: 1, k2: -6, v0: 1, v1: -2, n0: 0, lista: [['7 d', 1, -6, 1, -2, 0], ['7 e', -4, 4, 1, 3, 0]] }), pie: 'Todos los pasos de d) y e), con la verificación al final.' },
  { n: '8 y 9', titulo: 'Sumas de progresiones', leccion: 'sumas',
    enunciado: P`8 a) $7 + 10 + 13 + \dots + 304$ (100 términos) b) $\sum_{i=1}^{200} (5i + 28)$ c) $\sum_{i=1}^{25} (5 + 3i)$ · 9 a) $1 + 3 + 9 + \dots + 3^{99}$ b) $\sum_{i=1}^{200} 8 \left(\frac12\right)^{i-1}$ c) $\sum_{i=0}^{100} 3 \cdot 2^i$`,
    pasos: [
      P`Aritmética: $S = \frac{n(a_1 + a_n)}{2}$. **8 a)** $\frac{100 \cdot (7 + 304)}{2} = 15.550$. **8 b)** $a_1 = 33$, $a_{200} = 1028$: $\frac{200 \cdot 1061}{2} = 106.100$. **8 c)** $a_1 = 8$, $a_{25} = 80$: $\frac{25 \cdot 88}{2} = 1100$.`,
      P`Geométrica: $S = a_1 \frac{r^n - 1}{r - 1}$. **9 a)** 100 términos, $a_1 = 1$, $r = 3$: $\frac{3^{100} - 1}{2}$.`,
      P`**9 b)** $a_1 = 8$, $r = \frac12$, $n = 200$: $8 \cdot \frac{1 - 2^{-200}}{1/2} = 16\,(1 - 2^{-200})$, apenas menos que 16.`,
      P`**9 c)** El índice empieza en 0: son 101 términos, con $a_1 = 3$ y $r = 2$: $3 \cdot (2^{101} - 1)$.`,
    ],
    probar: sumatoria({ termino: 0, desde: 1, hasta: 5 }) },
  { n: '10 y 11', titulo: 'Contar términos y abreviar con Σ', leccion: 'sumas',
    enunciado: P`10 b) $\sum_{i=0}^{15} (4i + 5)$ d) $\sum_{i=1}^{19} (-2)^i$ · 11 a) $1 + \frac14 + \frac1{16} + \dots + \frac{1}{65536}$ b) $3 - 5 + 7 - 9 + \dots + 151$ c) $a_0 + a_1 x + \dots + a_n x^n$`,
    pasos: [
      P`**10 b)** De 0 a 15 hay 16 términos: $5, 9, \dots, 65$. Suma: $\frac{16 \cdot (5 + 65)}{2} = 560$.`,
      P`**10 d)** 19 términos, geométrica con $a_1 = -2$ y $r = -2$: $-2 \cdot \frac{(-2)^{19} - 1}{-3} = -349.526$.`,
      P`**11 a)** $65536 = 4^8$: $\sum_{i=0}^{8} \left(\frac14\right)^i$.`,
      P`**11 b)** Los números son $2i + 1$, de 3 a 151 ($i = 1$ a $75$), con signo alternado empezando en $+$: $\sum_{i=1}^{75} (-1)^{i+1} (2i + 1)$.`,
      P`**11 c)** $\sum_{i=0}^{n} a_i\, x^i$.`,
    ] },
  { n: '12', titulo: 'Demostrar por inducción', leccion: 'induccion',
    enunciado: P`i) $\sum_{i=1}^{n} (2i - 1) = n^2$ para todo $n \in \N$ · iv) $\sum_{i=0}^{n} 2^i = 2^{n+1} - 1$ para todo $n \in \N_0$`,
    pasos: [
      P`**i) Paso básico:** para $n = 1$, la suma es $1$ y $1^2 = 1$. Vale.`,
      P`**i) Paso inductivo:** se supone $\sum_{i=1}^{k} (2i - 1) = k^2$ (hipótesis) y se quiere $\sum_{i=1}^{k+1} (2i - 1) = (k+1)^2$.`,
      P`$\sum_{i=1}^{k+1} (2i - 1) = \underbrace{\sum_{i=1}^{k} (2i - 1)}_{k^2} + (2(k+1) - 1) = k^2 + 2k + 1 = (k + 1)^2$. Vale para todo $n$.`,
      P`**iv)** Básico, $n = 0$: $2^0 = 1 = 2^1 - 1$. Inductivo: $\sum_{i=0}^{k+1} 2^i = (2^{k+1} - 1) + 2^{k+1} = 2 \cdot 2^{k+1} - 1 = 2^{k+2} - 1$.`,
    ],
    probar: comprobarIgualdad({ cual: 1 }), pie: 'Comprobar casos convence; la inducción demuestra.' },
];
