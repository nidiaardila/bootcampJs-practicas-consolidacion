class Producto {
    constructor(nombre, precio) {
      this.nombre = nombre;
      this.precio = precio;
    }
  }
  
  class Carrito {
    constructor() {
      this.productos = [];
    }
  
    // Agrega un producto al carrito
    agregarProducto(producto, cantidad) {
      this.productos.push({ producto, cantidad });
      alert(`Has agregado ${cantidad} de ${producto.nombre}`);
    }
  
    // Calcula el total de la compra
    calcularTotal() {
      return this.productos.reduce((total, item) => total + (item.producto.precio * item.cantidad), 0);
    }
  
    // Muestra los detalles de la compra
    mostrarDetallesCompra() {
      let detalles = "Detalles de tu compra:\n";
      this.productos.forEach(item => {
        detalles += `${item.cantidad} x ${item.producto.nombre} - $${item.producto.precio * item.cantidad}\n`;
      });
      detalles += `Total de la compra: $${this.calcularTotal()}`;
      alert(detalles);
    }
  }
  
  // Función para iniciar la compra
  function iniciarCompra() {
    const productosDisponibles = [
        new Producto("Leche", 1000),
        new Producto("Pan de Molde", 2000),
        new Producto("Queso", 1200),
        new Producto("Mermelada", 890),
        new Producto("Azucar", 1300)
    ];
  
    const carrito = new Carrito();
    let continuar = true;
  
    // Mensaje de bienvenida
    alert(`Bienvenido al supermercado\nProductos disponibles:\n1. Leche - $1.000\n2. Pan de Molde - $2.000\n3. Queso - $1.200\n4. Mermelada - $890\n5. Azucar - $1.300`);
  
    while (continuar) {
      // Selección de producto
      let seleccionProducto = prompt(`Ingrese el número del producto que desea agregar:\n1. Leche - $1.000\n2. Pan de Molde - $2.000\n3. Queso - $1.200\n4. Mermelada - $890\n5. Azucar - $1.300`);
      
      // Validar selección
      let productoSeleccionado;
      switch (seleccionProducto) {
        case "1":
          productoSeleccionado = productosDisponibles[0];
          break;
        case "2":
          productoSeleccionado = productosDisponibles[1];
          break;
        case "3":
          productoSeleccionado = productosDisponibles[2];
          break;
        case "4":
          productoSeleccionado = productosDisponibles[3];
          break;
        case "5":
            productoSeleccionado = productosDisponibles[4];
          break;
        default:
          alert("Opción no válida, intente nuevamente.");
          continue;
      }
  
      // Cantidad del producto
      let cantidad = parseInt(prompt(`¿Cuántos de ${productoSeleccionado.nombre} deseas agregar? `), 10);
      if (isNaN(cantidad) || cantidad <= 0) {
        alert("Cantidad no válida. Intenta nuevamente.");
        continue;
      }
  
      carrito.agregarProducto(productoSeleccionado, cantidad);
  
      // Preguntar si desea agregar más productos
      continuar = confirm("¿Deseas agregar más productos?");
    }
  
    // Mostrar detalles y finalizar la compra
    carrito.mostrarDetallesCompra();
  }
  
  // Iniciar el proceso de compra
  iniciarCompra();
  