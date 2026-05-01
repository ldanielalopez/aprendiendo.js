{
  // 1. Datos de prueba proporcionados (según el ejercicio 18)
  const pedidos = [
    { idPedido: 10, productos: [{ nombre: 'A' }, { nombre: 'B' }] },
    { idPedido: 11, productos: [{ nombre: 'C' }] }
  ];

  // 2. Proceso de aplanado sin bucles, if, ni ternarios
  // .reduce recorre los pedidos y acumula los resultados en un solo arreglo
  const productosPlanos = pedidos.reduce((acumulador, pedidoActual) => {
    
    // .concat une el arreglo acumulado con el nuevo arreglo de productos
    // Ambos métodos (reduce y concat) están en la lista de PERMITIDOS
    return acumulador.concat(pedidoActual.productos);
    
  }, []); // El acumulador inicia como un arreglo vacío []

  // 3. Resultado final formateado
  // Usamos Template Literals y métodos de arreglos para mostrar los nombres (A, B y C)
  const nombresProductos = productosPlanos.map(p => p.nombre).join(', ');

  console.log(`Productos aplanados: ${nombresProductos}`); 
  // Salida esperada: "Productos aplanados: A, B, C"
}