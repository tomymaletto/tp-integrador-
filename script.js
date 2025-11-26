class Cliente {
    constructor(nombre, apellido, dni) {
        this.nombre = nombre;
        this.apellido = apellido;
        this.dni = dni;
    }

    getNombreCompleto() {
        return this.nombre + " " + this.apellido;
    }

    getDni() {
        return this.dni;
    }
}

class Producto {
    constructor(nombre, precio, stock) {
        this.nombre = nombre;
        this.precio = precio;
        this.stock = stock;
    }

    getNombre() {
        return this.nombre;
    }

    getPrecio() {
        return this.precio;
    }

    getStock() {
        return this.stock;
    }
}

class Tienda {
    constructor() {
        this.listaClientes = [];
        this.listaProductos = [];
    }

    agregarCliente(cliente) {
        this.listaClientes.push(cliente);
    }

    buscarClientePorDni(dni) {
        for (var i = 0; i < this.listaClientes.length; i++) {
            if (this.listaClientes[i].getDni() == dni) {
                return this.listaClientes[i];
            }
        }
        return "No existe un cliente con ese DNI";
    }

    getTodosLosClientes() {
        return this.listaClientes;
    }

  
    agregarProducto(producto) {
        this.listaProductos.push(producto);
    }

    buscarProductoPorNombre(nombre) {
        for (var i = 0; i < this.listaProductos.length; i++) {
            if (this.listaProductos[i].getNombre() == nombre) {
                return this.listaProductos[i];
            }
        }
        return "Producto no encontrado";
    }

    buscarProductoPorPrecio(precio) {
        return this.listaProductos.filter(p => p.getPrecio() == precio);
    }

    getTodosLosProductos() {
        return this.listaProductos;
    }
}

var tienda = new Tienda();



function menuClientes() {
    document.getElementById("clientes").style.display = "block";
    document.getElementById("productos").style.display = "none";
    document.getElementById("buscar").style.display = "none";
}

function menuProductos() {
    document.getElementById("clientes").style.display = "none";
    document.getElementById("productos").style.display = "block";
    document.getElementById("buscar").style.display = "none";
}

function menuBuscar() {
    document.getElementById("clientes").style.display = "none";
    document.getElementById("productos").style.display = "none";
    document.getElementById("buscar").style.display = "block";

    ocultarBusquedas();
}



function ocultarBusquedas() {
    document.getElementById("busquedaDni").style.display = "none";
    document.getElementById("busquedaNombre").style.display = "none";
    document.getElementById("busquedaPrecio").style.display = "none";
}

function mostrarBuscarDni() {
    ocultarBusquedas();
    document.getElementById("busquedaDni").style.display = "block";
}

function mostrarBuscarProductoNombre() {
    ocultarBusquedas();
    document.getElementById("busquedaNombre").style.display = "block";
}

function mostrarBuscarProductoPrecio() {
    ocultarBusquedas();
    document.getElementById("busquedaPrecio").style.display = "block";
}



function crearCliente() {
    let nombre = document.getElementById("cNombre").value;
    let apellido = document.getElementById("cApellido").value;
    let dni = document.getElementById("cDni").value;

    let cliente = new Cliente(nombre, apellido, dni);
    tienda.agregarCliente(cliente);

    alert("Cliente agregado");
}

function listarClientes() {
    let lista = tienda.getTodosLosClientes();
    let contenedor = document.getElementById("listaClientes");
    contenedor.innerHTML = "";

    if (lista.length == 0) {
        contenedor.innerHTML = "<p>No hay clientes cargados.</p>";
        return;
    }

    lista.forEach(c => {
        contenedor.innerHTML += `<p>${c.getNombreCompleto()} - DNI: ${c.getDni()}</p>`;
    });
}

function buscarCliente() {
    let dni = document.getElementById("buscarDni").value;
    let resultado = tienda.buscarClientePorDni(dni);
    let contenedor = document.getElementById("clienteEncontrado");

    if (typeof resultado === "string") {
        contenedor.innerHTML = "<p>No existe.</p>";
    } else {
        contenedor.innerHTML = `
            <p><strong>${resultado.getNombreCompleto()}</strong><br>
            DNI: ${resultado.getDni()}</p>
        `;
    }
}


function crearProducto() {
    let nombre = document.getElementById("pNombre").value;
    let precio = parseFloat(document.getElementById("pPrecio").value);
    let stock = parseInt(document.getElementById("pStock").value);

    let producto = new Producto(nombre, precio, stock);
    tienda.agregarProducto(producto);

    alert("Producto agregado");
}

function listarProductos() {
    let lista = tienda.getTodosLosProductos();
    let contenedor = document.getElementById("listaProductos");
    contenedor.innerHTML = "";

    if (lista.length == 0) {
        contenedor.innerHTML = "<p>No hay productos cargados.</p>";
        return;
    }

    lista.forEach(p => {
        contenedor.innerHTML += `
            <p>${p.getNombre()} - Precio: $${p.getPrecio()} - Stock: ${p.getStock()}</p>
        `;
    });
}

function buscarProducto() {
    let nombre = document.getElementById("buscarProductoNombre").value;
    let resultado = tienda.buscarProductoPorNombre(nombre);
    let contenedor = document.getElementById("productoEncontrado");

    if (typeof resultado === "string") {
        contenedor.innerHTML = "<p>Producto no encontrado.</p>";
    } else {
        contenedor.innerHTML = `
            <p><strong>${resultado.getNombre()}</strong><br>
            Precio: $${resultado.getPrecio()}<br>
            Stock: ${resultado.getStock()}</p>
        `;
    }
}

function buscarProductoPorPrecio() {
    let precioBuscado = parseFloat(document.getElementById("buscarProductoPrecio").value);
    let contenedor = document.getElementById("productosPorPrecio");

    let encontrados = tienda.buscarProductoPorPrecio(precioBuscado);
    contenedor.innerHTML = "";

    if (encontrados.length == 0) {
        contenedor.innerHTML = "<p>No hay productos con ese precio.</p>";
        return;
    }

    encontrados.forEach(p => {
        contenedor.innerHTML += `
            <p><strong>${p.getNombre()}</strong><br>
            Precio: $${p.getPrecio()}<br>
            Stock: ${p.getStock()}</p>
        `;
    });
}

