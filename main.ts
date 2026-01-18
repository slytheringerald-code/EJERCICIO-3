import { 
  add, 
  subtract, 
  capitalize, 
  reverse, 
  createUser, 
  PI, 
  E, 
  createMultiplier,
  circleArea,
  squareArea,
  Geometry
} from './utils';

// Actividad 1: Modularización Básica
console.log('===== ACTIVIDAD 1: Modularización Básica =====');
const num1 = 527100.00; // Pesos colombianos
const num2 = 198450.00; // Pesos colombianos

const suma = add(num1, num2);
const resta = subtract(num1, num2);

console.log(`Suma de $${num1.toLocaleString('es-CO')} + $${num2.toLocaleString('es-CO')} = $${suma.toLocaleString('es-CO')} COP`);
console.log(`Resta de $${num1.toLocaleString('es-CO')} - $${num2.toLocaleString('es-CO')} = $${resta.toLocaleString('es-CO')} COP`);

// Actividad 2: Exportaciones Nombradas
console.log('\n===== ACTIVIDAD 2: Exportaciones Nombradas =====');
const texto = 'typescript';

const capitalizado = capitalize(texto);
const invertido = reverse(texto);

console.log(`Texto original: ${texto}`);
console.log(`Capitalizado: ${capitalizado}`);
console.log(`Invertido: ${invertido}`);

// Actividad 3: Exportación por Defecto
console.log('\n===== ACTIVIDAD 3: Exportación por Defecto =====');
const usuario = createUser('Juan Pérez', 28);

console.log(`Usuario creado:`);
console.log(`  Nombre: ${usuario.name}`);
console.log(`  Edad: ${usuario.age} años`);

// Actividad 4: Tipos de Exportaciones
console.log('\n===== ACTIVIDAD 4: Tipos de Exportaciones =====');
console.log(`Constante PI (π): ${PI}`);
console.log(`Constante E (e): ${E}`);
console.log(`Área de un círculo con radio 5: ${PI * (5 ** 2)}`);
console.log(`Exponencial (e^2): ${Math.pow(E, 2)}`);

// Actividad 5: Re-exportación de Módulos
console.log('\n===== ACTIVIDAD 5: Re-exportación de Módulos =====');
console.log('Importando desde index.ts:');
const precioProducto1 = 2309959.00; // Laptop profesional en COP (549.99 USD × 4200)
const precioProducto2 = 1052100.00; // Accesorio en COP (250.50 USD × 4200)
const resultado1 = add(precioProducto1, precioProducto2);
const nombreProducto = 'laptop profesional';
const resultado2 = capitalize(nombreProducto);
console.log(`Suma de precios: $${precioProducto1.toLocaleString('es-CO')} + $${precioProducto2.toLocaleString('es-CO')} = $${resultado1.toLocaleString('es-CO')} COP`);
console.log(`Producto capitalizado: ${resultado2}`);

// Actividad 6: Uso de Namespaces
console.log('\n===== ACTIVIDAD 6: Uso de Namespaces =====');
const radioPiscina = 5.5; // metros
const ladoTerraza = 6.8; // metros

const areaCirculo = Geometry.areaOfCircle(radioPiscina);
const areaCuadrado = Geometry.areaOfSquare(ladoTerraza);

console.log(`Área de la piscina circular (radio ${radioPiscina}m): ${areaCirculo.toFixed(2)} m²`);
console.log(`Área de la terraza cuadrada (lado ${ladoTerraza}m): ${areaCuadrado.toFixed(2)} m²`);

// Actividad 7: Cálculo de Áreas
console.log('\n===== ACTIVIDAD 7: Cálculo de Áreas =====');
const radioPlanta = 3.2; // metros - área de plantación circular
const ladoParcela = 15.5; // metros - parcela cuadrada

const areaCirculo7 = circleArea(radioPlanta);
const areaCuadrado7 = squareArea(ladoParcela);

console.log(`Área de plantación circular (radio ${radioPlanta}m): ${areaCirculo7.toFixed(2)} m²`);
console.log(`Área de parcela cuadrada (lado ${ladoParcela}m): ${areaCuadrado7.toFixed(2)} m²`);

// Actividad 8: Funciones de Orden Superior
console.log('\n===== ACTIVIDAD 8: Funciones de Orden Superior =====');
const precioUnitario = 528150.00; // precio unitario en pesos colombianos (125.75 USD × 4200)
const cantidad = 8; // cantidad de unidades

// Crear multiplicadores para diferentes escenarios
const duplicar = createMultiplier(2);
const triplicar = createMultiplier(3);
const aplicarDescuento = createMultiplier(0.85); // 15% de descuento

const precioDoble = duplicar(precioUnitario);
const precioTriple = triplicar(precioUnitario);
const precioConDescuento = aplicarDescuento(precioUnitario * cantidad);

console.log(`Precio unitario: $${precioUnitario.toLocaleString('es-CO')} COP`);
console.log(`Precio duplicado: $${precioDoble.toLocaleString('es-CO')} COP`);
console.log(`Precio triplicado: $${precioTriple.toLocaleString('es-CO')} COP`);
console.log(`Precio total (${cantidad} unidades) con descuento (15%): $${precioConDescuento.toLocaleString('es-CO')} COP`);

// Actividad 10: Consolidación de Módulos
console.log('\n===== ACTIVIDAD 10: Consolidación de Módulos =====');
console.log('Flujo de trabajo integrado usando módulos centralizados:\n');

// Paso 1: Operaciones matemáticas en presupuesto
const presupuestoPorPersona = 350000; // COP
const cantidadPersonas = 15;
const presupuestoTotal = presupuestoPorPersona * cantidadPersonas;

console.log(`📊 Presupuesto:`);
console.log(`  - Por persona: $${presupuestoPorPersona.toLocaleString('es-CO')} COP`);
console.log(`  - Cantidad de personas: ${cantidadPersonas}`);
console.log(`  - Presupuesto total: $${presupuestoTotal.toLocaleString('es-CO')} COP`);

// Paso 2: Crear usuarios con descuentos
const usuarios = [
  { nombre: 'carlos rodriguez', presupuesto: presupuestoPorPersona },
  { nombre: 'maria garcia', presupuesto: presupuestoPorPersona },
  { nombre: 'juan martinez', presupuesto: presupuestoPorPersona }
];

console.log(`\n👥 Usuarios registrados:`);
const aplicarDescuentoPromocion = createMultiplier(0.90); // 10% descuento
usuarios.forEach((usuario, index) => {
  const usuarioCapitalizado = capitalize(usuario.nombre);
  const presupuestoConDescuento = aplicarDescuentoPromocion(usuario.presupuesto);
  const usuario_obj = createUser(usuarioCapitalizado, 25 + index);
  console.log(`  ${index + 1}. ${usuario_obj.name} (${usuario_obj.age} años) - Presupuesto con descuento: $${presupuestoConDescuento.toLocaleString('es-CO')} COP`);
});

// Paso 3: Calcular espacios requeridos
console.log(`\n📐 Cálculos de espacios:`);
const radioAuditorio = 8.5; // metros
const ladoSalones = 7.5; // metros

const areaAuditorio = circleArea(radioAuditorio);
const areaSalon = squareArea(ladoSalones);

console.log(`  - Área auditorio circular (radio ${radioAuditorio}m): ${areaAuditorio.toFixed(2)} m²`);
console.log(`  - Área salón cuadrado (lado ${ladoSalones}m): ${areaSalon.toFixed(2)} m²`);
console.log(`  - Área total: ${(areaAuditorio + areaSalon).toFixed(2)} m²`);

console.log(`\n✅ Consolidación de módulos completada exitosamente.`);
