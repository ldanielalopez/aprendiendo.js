{
  // 1. Datos que nos da el taller (usamos el ejercicio 2)
  const catalogo = [
    { nombre: 'Silla', precio: 150000 },
    { nombre: 'Mesa', precio: 350000 },
    { nombre: 'Lampara', precio: 80000 },
    { nombre: 'Escritorio', precio: 200000 }
  ];

  // 2. Función solicitada
  const filtrarPorRango = (lista, min, max) => {
    return lista
      .filter(p => p.precio >= min && p.precio <= max) // Filtra el rango
      .sort((a, b) => a.precio - b.precio);           // Ordena de menor a mayor
  };

  // 3. Ejecución y formato simple para la consola
  const productosFiltrados = filtrarPorRango(catalogo, 100000, 250000);

  // Convertimos a texto simple para que se vea como en tu imagen
  const resultadoTexto = productosFiltrados
    .map(p => `${p.nombre} ($${p.precio})`)
    .join(" - ");

  console.log(`Productos entre $100000 y $250000 ordenados: ${resultadoTexto}`);
}