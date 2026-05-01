// 1. Cambiamos el nombre a 'carritoDescuento' para evitar el error
const carritoDescuento = [
  { nombre: 'Vaso', precio: 2000, cantidad: 10 },
  { nombre: 'Plato', precio: 5000, cantidad: 3 }
];

// 2. Cálculo del total con la lógica de booleano
const totalPagar = carritoDescuento.reduce((acc, prod) => {
  const aplicaDescuento = prod.cantidad > 5;
  const subtotal = (prod.precio * prod.cantidad) * (1 - (0.15 * aplicaDescuento));
  return acc + subtotal;
}, 0);

// 3. Mostrar el resultado
console.log(`Total con descuentos: $${totalPagar}`);