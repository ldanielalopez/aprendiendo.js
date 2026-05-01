{
  // 1. Datos de prueba proporcionados
  const carrito = [
    { nombre: 'Pan', precio: 3000, cantidad: 2 },
    { nombre: 'Queso', precio: 8500, cantidad: 1 }
  ];

  // 2. Generamos el arreglo de cadenas (strings)
  // Usamos .map() para crear el formato "NOMBRE x CANTIDAD = SUBTOTAL"
  const lineasFactura = carrito.map((item) => {
    const subtotal = item.precio * item.cantidad;
    return `${item.nombre} x ${item.cantidad} = ${subtotal}`;
  });

// 3. Resultado
console.log(`Líneas de factura: ${lineasFactura.join(" - ")}`);
}