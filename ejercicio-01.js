/**
 * Ejercicio 01 (parte 2): intermedios.
 * Ejecutar con: node ejercicio-01-.js
 */
"use strict";

/** 5. FizzBuzz del 1 al límite indicado. */
function fizzBuzz(limite) {
  return Array.from({ length: limite }, (_, i) => {
    const n = i + 1;
    if (n % 15 === 0) return "FizzBuzz";
    if (n % 3 === 0) return "Fizz";
    if (n % 5 === 0) return "Buzz";
    return n;
  });
}

/** 6. Cuenta cuántas veces aparece cada palabra. */
function contarPalabras(frase) {
  const palabras = frase.toLowerCase().match(/\p{L}+/gu) ?? [];
  const conteo = new Map();
  for (const palabra of palabras) {
    conteo.set(palabra, (conteo.get(palabra) ?? 0) + 1);
  }
  return Object.fromEntries(conteo);
}

// ---------- Pruebas ----------
console.log("5. FizzBuzz:", fizzBuzz(15).join(", "));
console.log("6. Palabras:", contarPalabras("El sol y el mar"));
