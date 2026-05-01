// 1. Datos que nos da el taller
const pedidoA = [{ id: 1, cantidad: 2 }, { id: 2, cantidad: 1 }];
const pedidoB = [{ id: 1, cantidad: 2 }, { id: 2, cantidad: 0 }];

// 2. Definición de la función de validación
// Usamos .every() para verificar que cada producto tenga cantidad > 0
const validarPedido = (lista) => lista.every(producto => producto.cantidad > 0);

// 3. Guardamos los resultados en variables
const resA = validarPedido(pedidoA); // Debería dar true
const resB = validarPedido(pedidoB); // Debería dar false

// 4. Los mostramos todos en una sola línea de texto simple
console.log(`¿Pedido A es válido?: ${resA} - ¿Pedido B es válido?: ${resB}`);