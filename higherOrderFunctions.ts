/**
 * Módulo higherOrderFunctions.ts - Funciones de orden superior
 */

/**
 * Crea una función multiplicadora
 * @param factor - Factor por el cual multiplicar
 * @returns Una función que multiplica un número por el factor
 */
export default function createMultiplier(factor: number): (num: number) => number {
  return function(num: number): number {
    return num * factor;
  };
}
