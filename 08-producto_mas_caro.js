// 1. Datos proporcionados de el taller
const listaCatalogo = [
    { nombre: 'Mouse', precio: 45000 },
    { nombre: 'Teclado', precio: 120000 },
    { nombre: 'Audífonos', precio: 85000 }
];

// 2. Lógica para encontrar el más caro (usando sort para evitar el operador ternario prohibido)
// Creamos una copia con [...] para no afectar el original, ordenamos y tomamos el primero
const masCaro = [...catalogo].sort((a, b) => b.precio - a.precio)[0];

// 3. Impresión en una sola línea
// Accedemos a las propiedades nombre y precio dentro del texto
console.log(`El producto más caro es: ${masCaro.nombre} con un precio de $${masCaro.precio}`);