{
  // 1. Datos del taller
  const vendedores = [
    { nombre: 'Camila', totalVendido: 4500000 },
    { nombre: 'Andrés', totalVendido: 2800000 },
    { nombre: 'Sofía', totalVendido: 6200000 }
  ];

  // 2. Generar nuevo arreglo con la propiedad 'comision' (8%)
  const vendedoresConComision = vendedores.map(vendedor => ({
    ...vendedor,
    comision: vendedor.totalVendido * 0.08
  }));

  // 3. Calcular la suma total de todas las comisiones
  const sumaTotalComisiones = vendedoresConComision.reduce((total, v) => total + v.comision, 0);

  // 4. Resultado en una sola línea de consola
  const nombresYComisiones = vendedoresConComision
    .map(v => `${v.nombre}: $${v.comision}`)
    .join(" - ");

  console.log(`Comisiones: ${nombresYComisiones} | Total General: $${sumaTotalComisiones}`);
}