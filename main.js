const IMPUESTO_IVA = 0.19; // IVA del 19%
const productos = [
    { id: 1, nombre: "Limpieza Facial", precio: 18000, stock: 5 },
    { id: 2, nombre: "Extensiones Clásicas", precio: 23000, stock: 4 },
    { id: 3, nombre: "Lifting de Pestañas", precio: 15000, stock: 6 }
];

const carrito = [];

/* ==========================
   Funciones de soporte
========================== */

function mostrarTitulo(titulo) {
    console.log("\n==============================");
    console.log(titulo);
    console.log("==============================");
}

function mostrarProductos() {
    mostrarTitulo("Catálogo de Servicios");
    for (const producto of productos) {
        console.log(
            `#${producto.id} | ${producto.nombre} | $${producto.precio} | Stock: ${producto.stock}`
        );
    }
}

function mostrarCarrito() {
    mostrarTitulo("Carrito");
    if (carrito.length === 0) {
        console.log("El carrito está vacío.");
        return;
    }
    for (const item of carrito) {
        console.log(
            `${item.nombre} x${item.cantidad} | $${item.precio} c/u | Subtotal $${item.precio * item.cantidad}`
        );
    }
}

/* ==========================
   Funciones de negocio
========================== */

function buscarProductoPorId(id) {
    for (const producto of productos) {
        if (producto.id === id) {
            return producto;
        }
    }
    return null;
}

function agregarAlCarrito(idProducto, cantidad) {
    const producto = buscarProductoPorId(idProducto);

    if (!producto) {
        alert("Producto inexistente.");
        return false;
    }

    if (cantidad <= 0 || Number.isNaN(cantidad)) {
        alert("Cantidad inválida.");
        return false;
    }

    if (cantidad > producto.stock) {
        alert(`No hay stock suficiente. Stock disponible: ${producto.stock}`);
        return false;
    }

    const indiceExistente = carrito.findIndex((item) => item.id === producto.id);

    if (indiceExistente !== -1) {
        carrito[indiceExistente].cantidad += cantidad;
    } else {
        carrito.push({
            id: producto.id,
            nombre: producto.nombre,
            precio: producto.precio,
            cantidad: cantidad
        });
    }

    alert(`Agregado: ${producto.nombre} x${cantidad}`);
    return true;
}

function calcularSubtotal() {
    let subtotal = 0;
    for (const item of carrito) {
        subtotal += item.precio * item.cantidad;
    }
    return subtotal;
}

function aplicarDescuento(subtotal, codigo) {
    if (!codigo || codigo.trim() === "") return subtotal;

    const codigoNormalizado = codigo.trim().toUpperCase();

    if (codigoNormalizado === "BIENVENIDA10") {
        return Math.round(subtotal * 0.9); // 10% dto
    } else if (codigoNormalizado === "CHIAZZARO5") {
        return Math.round(subtotal * 0.95); // 5% dto
    } else {
        alert("Código inválido, no se aplica descuento.");
        return subtotal;
    }
}

function finalizarCompra() {
    if (carrito.length === 0) {
        alert("El carrito está vacío.");
        return null;
    }

    const subtotal = calcularSubtotal();
    const quiereDescuento = confirm("¿Tienes un código de descuento?");
    let subtotalConDescuento = subtotal;

    if (quiereDescuento) {
        const codigo = prompt("Ingresa código (BIENVENIDA10 / CHIAZZARO5):");
        subtotalConDescuento = aplicarDescuento(subtotal, codigo);
    }

    const iva = Math.round(subtotalConDescuento * IMPUESTO_IVA);
    const total = subtotalConDescuento + iva;

    const confirmar = confirm(
        `Resumen de compra:\n` +
        `Subtotal: $${subtotal}\n` +
        `Subtotal c/descuento: $${subtotalConDescuento}\n` +
        `IVA 19%: $${iva}\n` +
        `TOTAL: $${total}\n\n` +
        "¿Confirmas la compra?"
    );

    if (!confirmar) {
        alert("Compra cancelada.");
        return null;
    }

    for (const item of carrito) {
        const producto = buscarProductoPorId(item.id);
        producto.stock -= item.cantidad;
    }

    carrito.length = 0;
    alert("¡Compra realizada con éxito! ✨");
    return total;
}

/* ==========================
   Menú
========================== */

function pedirOpcionMenu() {
    return prompt(
        "1) Ver catálogo\n" +
        "2) Agregar al carrito\n" +
        "3) Ver carrito\n" +
        "4) Finalizar compra\n" +
        "5) Salir\n\n" +
        "Elige una opción:"
    );
}

function iniciarTienda() {
    alert("Bienvenida/o a la Tienda. Abre la consola para ver información detallada (F12).");

    let opcion = "";

    do {
        opcion = pedirOpcionMenu();
        if (opcion === null) {
            opcion = "5";
        }

        switch (opcion) {
            case "1":
                mostrarProductos();
                break;

            case "2":
                mostrarProductos();
                const id = Number(prompt("ID del producto:"));
                const cantidad = Number(prompt("Cantidad:"));
                agregarAlCarrito(id, cantidad);
                mostrarCarrito();
                break;

            case "3":
                mostrarCarrito();
                console.log(`Subtotal actual: $${calcularSubtotal()}`);
                break;

            case "4":
                const total = finalizarCompra();
                if (total !== null) {
                    console.log(`Total abonado: $${total}`);
                    mostrarProductos(); // ver nuevo stock
                }
                break;

            case "5":
                alert("Gracias por tu compra. ¡Hasta pronto!");
                break;

            default:
                alert("Opción inválida.");
        }
    } while (opcion !== "5");
}

// Inicia el programa
iniciarTienda();