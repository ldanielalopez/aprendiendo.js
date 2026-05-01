// 1. Datos proporciondos el taller
const carrito = [
  { nombre: 'Arroz', precio: 4500, cantidad: 2 },
  { nombre: 'Aceite', precio: 12000, cantidad: 1 },
  { nombre: 'Leche', precio: 3800, cantidad: 3 }
];

// 2. Cálculo del total usando el método 'reduce'
// 'acc' es el acumulador que empieza en 0.
// 'prod' representa cada producto de la lista.
const total = carrito.reduce((acc, prod) => {

  // Multiplicamos precio por cantidad y lo sumamos a lo que ya tenemos
  return acc + (prod.precio * prod.cantidad);
}, 0);

// 3. Impresión del resultado en la consola con el formato solicitado
console.log("Total a pagar del carrito: $",total);