// 1. Datos proporcionados por el taller
{
  const productos = [
    { nombre: 'A', vendidos: 120 },
    { nombre: 'B', vendidos: 45 },
    { nombre: 'C', vendidos: 200 },
    { nombre: 'D', vendidos: 80 },
    { nombre: 'E', vendidos: 150 }
  ];

  // 2. Ordenamos de mayor a menor, cortamos los 3 primeros y extraemos los nombres
  const top3 = productos
    .sort((a, b) => b.vendidos - a.vendidos)
    .slice(0, 3)
    .map(p => p.nombre);

  // 3. Línea de consola simple y legible usando .join()
  console.log(`El top 3 de los productos más vendidos son: ${top3.join(", ")}`);
}