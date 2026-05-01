{
  // 1. Datos de prueba proporcionados
  const clientes = [
    { nombre: 'Ana', correo: 'ana@mail.com' },
    { nombre: 'Luis', correo: 'luis@mail.com' }
  ];

  // 2. Función de búsqueda sin if ni ternarios
  const buscarCliente = (lista, correoBusqueda) => {
    // .find devuelve el objeto si lo encuentra, o 'undefined' si no
    const resultado = lista.find(cliente => cliente.correo === correoBusqueda);
    
    // Si resultado es undefined, el operador || toma el texto de la derecha
    return resultado || "Cliente no encontrado";
  };

  // 3. Pruebas y resultado en una sola línea
  const busqueda1 = buscarCliente(clientes, 'ana@mail.com');
  const busqueda2 = buscarCliente(clientes, 'pedro@mail.com');

  console.log(`Búsquedas: Encontrado: ${busqueda1.nombre} - No encontrado: ${busqueda2}`);
}