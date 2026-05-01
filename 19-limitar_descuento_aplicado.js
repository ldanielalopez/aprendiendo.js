{
  // 1. Datos de prueba proporcionados por el ejercicio
  const precioOriginal = 100000;

  // 2. Función de cálculo utilizando Math.min y Math.max
  const aplicarDescuento = (precio, porcentaje) => {
    // Primero, limitamos que el porcentaje no sea menor a 0 usando Math.max
    // Luego, limitamos que no supere 50 usando Math.min
    // Esto crea un rango "seguro" entre 0 y 50
    const porcentajeLimitado = Math.min(Math.max(porcentaje, 0), 50);

    // Calculamos el precio final restando el descuento aplicado
    return precio - (precio * (porcentajeLimitado / 100));
  };

  // 3. Pruebas y resultados
  const caso1 = aplicarDescuento(precioOriginal, 20); // Resultado: 80000
  const caso2 = aplicarDescuento(precioOriginal, 80); // Tope en 50%: 50000
  const caso3 = aplicarDescuento(precioOriginal, -5); // Tope en 0%: 100000

  console.log(`Resultados: 
    Normal (20%): ${caso1} 
    Exceso (80% -> 50%): ${caso2} 
    Negativo (-5% -> 0%): ${caso3}`);
}