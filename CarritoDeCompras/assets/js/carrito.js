class Producto {
    constructor(nombre, precio) {
      this._nombre = nombre;
      this._precio = precio;
    }

    get nombre() { 
      return this._nombre; 
    }

    get precio() {
      return this._precio;
    }
  }
  
  class Carrito {
    constructor() {
      this._productos = [];
    }
  
    // Agrega un producto al carrito
    agregarProducto(producto, cantidad) {
      //Buscar si el producto ya existe en el carrito
      const productoYaAgregado = this._productos.find(item => item.producto.nombre === producto.nombre);

      if (productoYaAgregado) {
        // Si el producto ya está en el carrito, suma la cantidad
        productoYaAgregado.cantidad += cantidad;
        alert(`Has agregado ${cantidad} más de ${producto.nombre}. Ahora tienes ${productoYaAgregado.cantidad}.`);
      } else {
      this._productos.push({ producto, cantidad });
      alert(`Has agregado ${cantidad} de ${producto.nombre}`);
      }
    }
  
    // Calcula el total de la compra
    calcularTotal() {
      return this._productos.reduce((total, item) => total + (item.producto.precio * item.cantidad), 0);
    }
  
    // Muestrar los detalles de la compra
    mostrarDetallesCompra() {
      let detalles = "Detalles de tu compra:\n";
      this._productos.forEach(item => {
          let totalProducto = (item.producto.precio * item.cantidad).toLocaleString('es-CL', { style: 'currency', currency: 'CLP' });
          detalles += `${item.cantidad}  ${item.producto.nombre} = ${totalProducto}\n`;
      });
      
      let totalCompra = this.calcularTotal().toLocaleString('es-CL', { style: 'currency', currency: 'CLP' });
      detalles += `Total de la compra: ${totalCompra}`;
      alert(detalles);
    }
  

    // Función que finaliza la compra
    finalizarCompra(carrito) {
      // Mostrar detalles y total de la compra
      carrito.mostrarDetallesCompra();
      alert(`Gracias por tu compra, Vuelve pronto`);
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
    carrito.finalizarCompra(carrito);
  }
  
  // Iniciar el proceso de compra
  iniciarCompra(); 