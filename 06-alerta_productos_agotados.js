// 1. Datos de prueba del inventario
const inventario = [
    { nombre: 'Pan', stock: 12 },
    { nombre: 'Café', stock: 0 },
    { nombre: 'Azúcar', stock: 5 }
];

// 2. Verificamos si existe al menos un producto con stock igual a cero
// .some() recorre el arreglo y devuelve true en cuanto encuentra una coincidencia
const hayProductosAgotados = inventario.some(producto => producto.stock === 0);

// 3. Mostramos el resultado en la consola
console.log(`¿Hay productos agotados en el sistema?: ${hayProductosAgotados}`);