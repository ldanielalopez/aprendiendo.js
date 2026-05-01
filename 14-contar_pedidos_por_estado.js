{
  // 1. Datos del taller
  const pedidos = [
    { id: 1, estado: 'pendiente' },
    { id: 2, estado: 'entregado' },
    { id: 3, estado: 'pendiente' },
    { id: 4, estado: 'cancelado' },
    { id: 5, estado: 'en_proceso' },
    { id: 6, estado: 'entregado' }
  ];

  // 2. Contamos los pedidos por estado usando .reduce()
  const conteoEstados = pedidos.reduce((acumulador, pedido) => {
    const est = pedido.estado;
    
    // Si el estado no existe en el acumulador, empezamos en 0 y sumamos 1
    acumulador[est] = (acumulador[est] || 0) + 1;
    
    return acumulador;
  }, {});

  // 3. Resultado
  console.log(`Conteo de pedidos: Pendiente: ${conteoEstados.pendiente} - Entregado: ${conteoEstados.entregado} - Cancelado: ${conteoEstados.cancelado} - En Proceso: ${conteoEstados.en_proceso}`);
}