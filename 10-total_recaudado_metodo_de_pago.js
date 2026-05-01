{
  // 1. Datos de prueba
  const pagos = [
    { metodo: 'tarjeta', monto: 50000 },
    { metodo: 'efectivo', monto: 20000 },
    { metodo: 'tarjeta', monto: 75000 },
    { metodo: 'pse', monto: 100000 },
    { metodo: 'efectivo', monto: 150000 } // Corregido según lógica de suma
  ];

  // 2. Agrupamos los totales usando .reduce()
  const totalesPorMetodo = pagos.reduce((acumulador, pago) => {
    const { metodo, monto } = pago;
    
    // Si el método no existe en el acumulador, empezamos en 0 y sumamos el monto
    acumulador[metodo] = (acumulador[metodo] || 0) + monto;
    
    return acumulador;
  }, {}); // Empezamos con un objeto vacío {}

  // 3. Resultado simple en la consola
  console.log(`Totales por método de pago: Tarjeta: $${totalesPorMetodo.tarjeta} - Efectivo: $${totalesPorMetodo.efectivo} - PSE: $${totalesPorMetodo.pse}`);
}