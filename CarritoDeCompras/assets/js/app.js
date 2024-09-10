console.log("hello world!");
// Crea una clase Producto con los atributos ‘nombre’ y ‘precio’.
class Producto {
    constructor(nombre, precio) {
        this.nombre = nombre;
        this.precio = precio;
    }
};

const producto1 = new Producto("Leche", 1000);
const producto2 = new Producto("Pan de Molde", 2000);
const producto3 = new Producto("Queso", 1200);
const producto4 = new Producto("Mermelada", 890);
const producto5 = new Producto("Azucar", 1300);

console.log(producto1);
console.log(producto2);
console.log(producto3);
console.log(producto4);
console.log(producto5);

// Crea la clase Carrito que tenga como atributo un arreglo para almacenar los productos seleccionados. 
class Carrito {
    constructor(){
        this.productos = [];
    }

    // Crea una función que permita agregar productos al carrito.
    agregarProductosAlCarrito(producto){
        this.productos.push(producto);
    }

    // Crea una función que permita calcular el total de la compra
    calcularTotalCompra(){
        return this.productos.reduce((total, producto)=> total + producto.precio, 0);
    }

    // Crea una función que permita finalizar la compra.
    finalizarCompra(){
        const total = this.calcularTotalCompra();
        if(total > 0){
            console.log("Compra finalizada con éxito. Total: $" + total);
            this.productos = [];
        }else {
            console.log("No hay productos en el carrito.");
        }
    }
}

const carrito = new Carrito();
carrito.agregarProductosAlCarrito(producto1);
carrito.agregarProductosAlCarrito(producto2);
carrito.agregarProductosAlCarrito(producto3);

console.log(carrito.finalizarCompra());

