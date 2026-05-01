// 1. Datos de prueba
const ventas = [450000, 620000, 300000, 510000, 790000, 680000, 400000];

// 2. Calculamos la suma total usando .reduce()
// El acumulador (acc) guarda la suma y el valorActual (v) es cada venta del arreglo.
const sumaTotal = ventas.reduce((acc, v) => acc + v, 0);

// 3. Calculamos el promedio y redondeamos al entero más cercano
// Usamos Math.round() que está en tu lista de permitidos.
const promedioVentas = Math.round(sumaTotal / ventas.length);

// 4. Mostramos el resultado
console.log(`El promedio de ventas diarias es: $${promedioVentas}`);