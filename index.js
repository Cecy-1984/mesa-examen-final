import Producto  from "./classes/Producto.js";

const nombreDelProducto = document.getElementById("nombreDelProducto");
const productoStock = document.getElementById("productoStock");
const cantidadInput = document.getElementById("cantidad");
const botondeCompra = document.getElementById("botondeCompra");

const producto = Producto.crear("Notebook", 1500, 10);
nombreDelProducto.textContent = "Producto: " + producto.nombre;
productoStock.textContent = "Cantidad de productos en stock: " + producto.stock;

botondeCompra.addEventListener("click", () => {
    const cantidad = Number(cantidadInput.value);
    const resultado = producto.vender(cantidad);

    if(resultado === true){
        alert("Compra exitosa");
        productoStock.textContent = "Aún hay stock, quedan: " + producto.stock + " productos disponibles para la compra";
        cantidadInput.value = "";
    } else {
        alert("Stock insuficiente");
    }
});

