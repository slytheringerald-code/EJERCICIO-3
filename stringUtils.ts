/**
 * Capitaliza la primera letra de un string
 * @param str - Cadena de texto a capitalizar
 * @returns El string con la primera letra en mayúscula
 */
export function capitalize(str: string): string {
  if (str.length === 0) return str;
  return str.charAt(0).toUpperCase() + str.slice(1);
}

/**
 * Invierte una cadena de texto
 * @param str - Cadena de texto a invertir
 * @returns El string invertido
 */
export function reverse(str: string): string {
  return str.split('').reverse().join('');
}
