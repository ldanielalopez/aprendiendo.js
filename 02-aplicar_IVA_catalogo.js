// 1. Datos proporcionados en el taller
const catalogo = [
    { id: 1, nombre: 'Silla', precio: 150000 },
    { id: 2, nombre: 'Mesa', precio: 350000 }
];

// 2. Sr crea la frase con los datos de ambos productos
const productosConIva = catalogo
    .map(p => `${p.nombre} : $${p.precio * 1.19}`)
    .join(" - ");

// 3. Imprimimos todo en una sola línea usando Template Literals
console.log(`Precios de productos con IVA: ${productosConIva}`);