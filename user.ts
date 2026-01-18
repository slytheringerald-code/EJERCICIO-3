/**
 * Interfaz para representar un usuario
 */
interface User {
  name: string;
  age: number;
}

/**
 * Crea un nuevo usuario
 * @param name - Nombre del usuario
 * @param age - Edad del usuario
 * @returns Objeto con la información del usuario
 */
export default function createUser(name: string, age: number): User {
  return {
    name,
    age
  };
}
