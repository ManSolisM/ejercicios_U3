// ============================================
// 1. some()
// Verifica si algún elemento del arreglo cumple cierta condición.
// ============================================

const numeros = [3, 7, 10, 18, 21];

// 1. Verifica si hay algún número mayor que 15
const hayMayorQue15 = numeros.some(num => num > 15);
console.log('¿Hay algún número mayor que 15?', hayMayorQue15); // true

// 2. Verifica si algún número es par
const hayPar = numeros.some(num => num % 2 === 0);
console.log('¿Hay algún número par?', hayPar); // true


// ============================================
// 2. every()
// Comprueba si todos los elementos cumplen una condición.
// ============================================

const edades = [18, 22, 30, 25, 19];

// 1. Verifica si todos son mayores o iguales a 18
const todosMayoresDeEdad = edades.every(edad => edad >= 18);
console.log('¿Todos son mayores o iguales a 18?', todosMayoresDeEdad); // true

// 2. Verifica si todos son números pares
const todosPares = edades.every(edad => edad % 2 === 0);
console.log('¿Todos son números pares?', todosPares); // false


// ============================================
// 3. fill()
// Rellena partes de un arreglo con un valor específico.
// ============================================

let letras = ['a', 'b', 'c', 'd', 'e'];

// 1. Rellena las tres primeras posiciones con 'x'
let letras1 = [...letras]; // Copia para no modificar el original
letras1.fill('x', 0, 3);
console.log('Primeras tres posiciones con x:', letras1); // ['x', 'x', 'x', 'd', 'e']

// 2. Rellena desde la posición 2 hasta la 4 con 'z'
let letras2 = [...letras];
letras2.fill('z', 2, 4);
console.log('Desde posición 2 hasta 4 con z:', letras2); // ['a', 'b', 'z', 'z', 'e']


// ============================================
// 4. filter()
// Crea un nuevo arreglo con los elementos que cumplen una condición.
// ============================================

const productos = [
  { nombre: 'Laptop', precio: 1200 },
  { nombre: 'Mouse', precio: 25 },
  { nombre: 'Teclado', precio: 75 },
  { nombre: 'Monitor', precio: 300 }
];

// 1. Filtra los productos que cuesten más de 100
const productosCaros = productos.filter(producto => producto.precio > 100);
console.log('Productos más de $100:', productosCaros);
// [{ nombre: 'Laptop', precio: 1200 }, { nombre: 'Monitor', precio: 300 }]

// 2. Filtra los productos cuyo nombre tenga más de 5 letras
const nombresLargos = productos.filter(producto => producto.nombre.length > 5);
console.log('Productos con nombre largo:', nombresLargos);
// [{ nombre: 'Laptop', precio: 1200 }, { nombre: 'Teclado', precio: 75 }, { nombre: 'Monitor', precio: 300 }]


// ============================================
// 5. find()
// Devuelve el primer elemento que cumpla la condición.
// ============================================

const alumnos = [
  { nombre: 'Ana', edad: 17 },
  { nombre: 'Luis', edad: 20 },
  { nombre: 'Carmen', edad: 19 }
];

// 1. Encuentra al primer alumno mayor de 18 años
const mayorDeEdad = alumnos.find(alumno => alumno.edad > 18);
console.log('Primer alumno mayor de 18:', mayorDeEdad); // { nombre: 'Luis', edad: 20 }

// 2. Encuentra al alumno cuyo nombre sea 'Luis'
const luis = alumnos.find(alumno => alumno.nombre === 'Luis');
console.log('Alumno llamado Luis:', luis); // { nombre: 'Luis', edad: 20 }


// ============================================
// 6. findIndex()
// Devuelve el índice del primer elemento que cumpla la condición.
// ============================================

const frutas = ['manzana', 'plátano', 'pera', 'fresa', 'uva'];

// 1. Encuentra el índice de 'pera'
const indicePera = frutas.findIndex(fruta => fruta === 'pera');
console.log('Índice de pera:', indicePera); // 2

// 2. Encuentra el índice de la primera fruta con más de 5 letras
const indiceFrutaLarga = frutas.findIndex(fruta => fruta.length > 5);
console.log('Índice de fruta con más de 5 letras:', indiceFrutaLarga); // 0 (manzana)


// ============================================
// 7. Set
// Estructura de datos que no permite valores duplicados.
// ============================================

const numerosDuplicados = [1, 2, 2, 3, 4, 4, 5];

// 1. Crea un Set para eliminar los duplicados
const numerosUnicos = new Set(numerosDuplicados);
console.log('Set sin duplicados:', numerosUnicos); // Set(5) { 1, 2, 3, 4, 5 }

// 2. Convierte el Set nuevamente a un arreglo sin duplicados
const arregloSinDuplicados = [...numerosUnicos];
// También puedes usar: Array.from(numerosUnicos)
console.log('Arreglo sin duplicados:', arregloSinDuplicados); // [1, 2, 3, 4, 5]

// 3. Agrega un nuevo número al Set y verifica si ya existe
numerosUnicos.add(6); // Número nuevo
numerosUnicos.add(3); // Número que ya existe (no se agregará duplicado)
console.log('Set después de agregar:', numerosUnicos); // Set(6) { 1, 2, 3, 4, 5, 6 }
console.log('¿Existe el 3?', numerosUnicos.has(3)); // true
console.log('¿Existe el 10?', numerosUnicos.has(10)); // false


// ============================================
// 8. PRÁCTICA COMPLETA
// Crea un arreglo de objetos llamado personas con propiedades nombre, edad, y ciudad.
// ============================================

// Crear el arreglo de personas
const personas = [
  { nombre: 'Ana', edad: 25, ciudad: 'Madrid' },
  { nombre: 'Carlos', edad: 17, ciudad: 'México' },
  { nombre: 'Luis', edad: 30, ciudad: 'Barcelona' },
  { nombre: 'María', edad: 22, ciudad: 'México' },
  { nombre: 'Pedro', edad: 16, ciudad: 'Madrid' }
];

// 1. Filtra las personas mayores de 18 años
const mayoresDe18 = personas.filter(persona => persona.edad > 18);
console.log('Mayores de 18 años:', mayoresDe18);

// 2. Usa some() para saber si hay alguien de "Madrid"
const hayDeMadrid = personas.some(persona => persona.ciudad === 'Madrid');
console.log('¿Hay alguien de Madrid?', hayDeMadrid); // true

// 3. Usa every() para verificar si todos son mayores de edad
const todosMayores = personas.every(persona => persona.edad >= 18);
console.log('¿Todos son mayores de edad?', todosMayores); // false

// 4. Usa find() para obtener la primera persona de "México"
const primeraDeMexico = personas.find(persona => persona.ciudad === 'México');
console.log('Primera persona de México:', primeraDeMexico);
// { nombre: 'Carlos', edad: 17, ciudad: 'México' }

// 5. Usa findIndex() para obtener la posición de alguien llamado "Ana"
const indiceAna = personas.findIndex(persona => persona.nombre === 'Ana');
console.log('Índice de Ana:', indiceAna); // 0


