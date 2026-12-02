class Producto {
    nombre;
    #stock;

    constructor(nombre, precio, stock){
        this.nombre = nombre;
        this.precio = precio;
        this.#stock = stock;
    }

set precio(precioNuevo) {
    if(precioNuevo <= 0){
        throw new Error("El precio tiene que ser mayor a 0");
    }
        this._precio = nuevoPrecio;
    }
    get precio(){
        return this._precio;
    }
    get stock(){
        return this.#stock;
    }
    static crear(nombre, precio, stock) {
        return new Producto(nombre, precio, stock);
    }

    vender(cantidad){
        if(cantidad > 0 && this.#stock >= cantidad){
            this.#stock -= cantidad;
            return true;
        } else {
            return false;
        }
    }
}

export default Producto;


