{
  // 1. Datos de prueba
  const productos = [
    { nombre: 'Manzana', categoria: 'Frutas' },
    { nombre: 'Zanahoria', categoria: 'Verduras' },
    { nombre: 'Pera', categoria: 'Frutas' },
    { nombre: 'Lechuga', categoria: 'Verduras' }
  ];

  // 2. Agrupamos usando .reduce()
  const agrupados = productos.reduce((acumulador, producto) => {
    const cat = producto.categoria;
    
    // Si la categoría no existe en el acumulador, la creamos como un arreglo vacío []
    acumulador[cat] = acumulador[cat] || [];
    
    // Agregamos el nombre del producto al arreglo de su categoría
    acumulador[cat].push(producto.nombre);
    
    return acumulador;
  }, {}); // Empezamos con un objeto vacío

  // 3. Resultado
  console.log(`Productos por categoría: Frutas: ${agrupados.Frutas.join(", ")} - Verduras: ${agrupados.Verduras.join(", ")}`);
}