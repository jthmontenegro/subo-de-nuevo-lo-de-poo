class Producto {
    constructor(nombre, precio) {
        this.nombre = nombre;
        this.precio = precio;
    }
}

class Pedido {
    constructor() {
        this.productos = [];
    }
    agregarProducto(producto) {
        this.productos.push(producto);
    }
    calcularTotal() {
        return this.productos.reduce((suma, p) => suma + p.precio, 0);
    }
}

let pedido = new Pedido();
pedido.agregarProducto(new Producto('Pan', 2000));
pedido.agregarProducto(new Producto('Leche', 3000));
console.log('Total pedido:', pedido.calcularTotal());