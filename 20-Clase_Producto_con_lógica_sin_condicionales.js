{
  // 1. Definición de la clase Producto usando solo herramientas permitidas
  class Producto {
    constructor(nombre, precio, stock) {
      this.nombre = nombre;
      this.precio = precio;
      this.stock = stock;
    }

    // Devuelve true o false directamente de la comparación (sin if)
    hayStock() {
      // Las comparaciones devuelven booleanos por naturaleza
      return this.stock > 0;
    }

    // Resta cantidad usando Math.max para evitar números negativos
    vender(cantidad) {
      // Math.max elige el mayor: si el resultado es < 0, elige 0
      this.stock = Math.max(this.stock - cantidad, 0);
    }

    // Calcula precio con descuento limitado al 50% usando Math.min
    precioFinal(porcentaje) {
      // Math.min asegura que el descuento no pase de 50
      const descuentoAplicado = Math.min(porcentaje, 50);
      return this.precio - (this.precio * (descuentoAplicado / 100));
    }
  }

  // 2. Creación de una instancia para pruebas
  const miProducto = new Producto('Laptop', 1000, 5);

  // 3. Ejecución de pruebas y resultados
  const stockInicial = miProducto.hayStock(); // true
  
  miProducto.vender(10); // Intentamos vender más de lo que hay
  const stockPostVenta = miProducto.stock; // Debe ser 0, no -5
  
  const precioConOferta = miProducto.precioFinal(80); // 80% -> topa en 50%

  console.log(`Pruebas Clase Producto:
    - ¿Hay stock inicial?: ${stockInicial}
    - Stock tras vender exceso: ${stockPostVenta} (Topado en 0)
    - Precio final (80% desc): ${precioConOferta} (Topado en 500)`);
}