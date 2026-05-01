// 1. Datos que nos da el taller
const clientes = [
  { nombre: 'Ana', totalCompras: 1500000 },
  { nombre: 'Luis', totalCompras: 800000 },
  { nombre: 'Marta', totalCompras: 2300000 }
];

// 2. Filtramos y creamos los saludos en un solo paso
// .filter selecciona a los VIP (compras > 1000000)
// .map crea el mensaje de texto personalizado
const saludosVIP = clientes
  .filter(cliente => cliente.totalCompras > 1000000)
  .map(cliente => `Hola ${cliente.nombre}, gracias por ser cliente VIP`);

// 3. Mostramos los saludos en la consola
// Usamos join para que aparezca como texto simple en una sola línea
console.log( saludosVIP.join(" - "));