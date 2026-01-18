/**
 * Módulo shapes.ts - Funciones para calcular áreas de formas geométricas
 */

/**
 * Calcula el área de un círculo
 * @param radius - Radio del círculo
 * @returns Área del círculo
 */
export function circleArea(radius: number): number {
  const PI = 3.14159265359;
  return PI * (radius ** 2);
}

/**
 * Calcula el área de un cuadrado
 * @param side - Lado del cuadrado
 * @returns Área del cuadrado
 */
export function squareArea(side: number): number {
  return side * side;
}
