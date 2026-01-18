/**
 * Namespace Geometry - Contiene funciones para cálculos geométricos
 */
export namespace Geometry {
  const PI = 3.14159265359;

  /**
   * Calcula el área de un círculo
   * @param radius - Radio del círculo
   * @returns Área del círculo
   */
  export function areaOfCircle(radius: number): number {
    return PI * (radius ** 2);
  }

  /**
   * Calcula el área de un cuadrado
   * @param side - Lado del cuadrado
   * @returns Área del cuadrado
   */
  export function areaOfSquare(side: number): number {
    return side * side;
  }
}
