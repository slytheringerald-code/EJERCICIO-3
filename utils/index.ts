/**
 * Módulo centralizado utils/index.ts
 * Re-exporta todas las funciones de utilidad
 */

// Re-exportar funciones matemáticas
export { add, subtract } from '../mathUtils';

// Re-exportar funciones de strings
export { capitalize, reverse } from '../stringUtils';

// Re-exportar función de usuario
export { default as createUser } from '../user';

// Re-exportar constantes
export { PI, E } from '../constants';

// Re-exportar funciones de orden superior
export { default as createMultiplier } from '../higherOrderFunctions';

// Re-exportar funciones de formas geométricas
export { circleArea, squareArea } from '../shapes';

// Re-exportar namespace de geometría
export { Geometry } from '../geometry';
