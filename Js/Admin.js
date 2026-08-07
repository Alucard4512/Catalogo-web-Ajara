/* =========================================
   ELEMENTOS PRINCIPALES
========================================= */

const tbody =
    document.getElementById("adminProducts");

const newProductButton =
    document.getElementById("newProductButton");

const cancelProductButton =
    document.getElementById("cancelProductButton");

const productFormContainer =
    document.getElementById("productFormContainer");

const productForm =
    document.getElementById("productForm");

const productName =
    document.getElementById("productName");

const productDescription =
    document.getElementById("productDescription");

const productImage =
    document.getElementById("productImage");

const productActive =
    document.getElementById("productActive");

let productoEditandoId = null;


/* =========================================
   CARGAR PRODUCTOS
========================================= */

async function cargarProductosAdmin() {

    if (!tbody) {
        return;
    }

    try {

        const response =
            await fetch("/api/admin/productos");

        if (!response.ok) {
            throw new Error(
                "No fue posible obtener los productos."
            );
        }

        const productos =
            await response.json();

        tbody.innerHTML = "";

        productos.forEach((producto) => {

            const estaActivo =
                Boolean(producto.activo);

            tbody.innerHTML += `
                <tr>

                    <td>
                        ${producto.id}
                    </td>

                    <td>
                        <img
                            src="img/${producto.imagen}"
                            alt="${producto.nombre}">
                    </td>

                    <td>
                        ${producto.nombre}
                    </td>

                    <td>
                        <span class="${
                            estaActivo
                                ? "status status--visible"
                                : "status status--hidden"
                        }">
                            ${
                                estaActivo
                                    ? "Visible"
                                    : "Oculto"
                            }
                        </span>
                    </td>

                    <td>

                        <button
                            type="button"
                            class="admin-edit-button"
                            data-id="${producto.id}">
                            Editar
                        </button>

                        <button
                            type="button"
                            class="admin-action-button ${
                                estaActivo
                                    ? "admin-action-button--hide"
                                    : "admin-action-button--show"
                            }"
                            data-estado-id="${producto.id}"
                            data-nuevo-estado="${!estaActivo}">
                            ${
                                estaActivo
                                    ? "Ocultar"
                                    : "Mostrar"
                            }
                        </button>

                    </td>

                </tr>
            `;
        });

        /* BOTONES EDITAR */

        document
            .querySelectorAll(".admin-edit-button")
            .forEach((button) => {

                button.addEventListener("click", () => {

                    const id =
                        Number(button.dataset.id);

                    const producto =
                        productos.find(
                            (item) => item.id === id
                        );

                    if (producto) {
                        editarProducto(producto);
                    }

                });

            });


        /* BOTONES MOSTRAR / OCULTAR */

        document
            .querySelectorAll(
                "[data-estado-id]"
            )
            .forEach((button) => {

                button.addEventListener(
                    "click",
                    () => {

                        const id =
                            Number(
                                button.dataset.estadoId
                            );

                        const nuevoEstado =
                            button.dataset.nuevoEstado ===
                            "true";

                        cambiarEstadoProducto(
                            id,
                            nuevoEstado
                        );

                    }
                );

            });

    } catch (error) {

        console.error(error);

        tbody.innerHTML = `
            <tr>
                <td colspan="5">
                    No fue posible cargar los productos.
                </td>
            </tr>
        `;
    }
}


/* =========================================
   EDITAR PRODUCTO
========================================= */

function editarProducto(producto) {

    productoEditandoId =
        producto.id;

    productName.value =
        producto.nombre || "";

    productDescription.value =
        producto.descripcion || "";

    productImage.value =
        producto.imagen || "";

    productActive.checked =
        Boolean(producto.activo);

    productFormContainer.classList.add(
        "admin-form--visible"
    );

    const titulo =
        productFormContainer.querySelector("h2");

    if (titulo) {
        titulo.textContent =
            "Editar producto";
    }

    productName.focus();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


/* =========================================
   MOSTRAR U OCULTAR PRODUCTO
========================================= */

async function cambiarEstadoProducto(
    productoId,
    nuevoEstado
) {

    const accion =
        nuevoEstado
            ? "mostrar"
            : "ocultar";

    const confirmar =
        window.confirm(
            `¿Deseas ${accion} este producto?`
        );

    if (!confirmar) {
        return;
    }

    try {

        const response =
            await fetch(
                `/api/admin/productos/${productoId}/estado`,
                {
                    method: "PATCH",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body: JSON.stringify({
                        activo: nuevoEstado
                    })
                }
            );

        const resultado =
            await response.json();

        if (!response.ok) {
            throw new Error(
                resultado.mensaje ||
                "No fue posible cambiar el estado."
            );
        }

        await cargarProductosAdmin();

    } catch (error) {

        console.error(error);

        alert(error.message);

    }
}


/* =========================================
   NUEVO PRODUCTO
========================================= */

if (
    newProductButton &&
    productFormContainer
) {

    newProductButton.addEventListener(
        "click",
        () => {

            productoEditandoId = null;

            productForm.reset();

            productActive.checked = true;

            const titulo =
                productFormContainer
                    .querySelector("h2");

            if (titulo) {
                titulo.textContent =
                    "Agregar producto";
            }

            productFormContainer.classList.add(
                "admin-form--visible"
            );

            productName.focus();

        }
    );
}


/* =========================================
   CANCELAR
========================================= */

if (
    cancelProductButton &&
    productFormContainer
) {

    cancelProductButton.addEventListener(
        "click",
        () => {

            productoEditandoId = null;

            productForm.reset();

            productActive.checked = true;

            productFormContainer.classList.remove(
                "admin-form--visible"
            );

            const titulo =
                productFormContainer
                    .querySelector("h2");

            if (titulo) {
                titulo.textContent =
                    "Agregar producto";
            }

        }
    );
}


/* =========================================
   GUARDAR PRODUCTO
========================================= */

if (productForm) {

    productForm.addEventListener(
        "submit",
        async (event) => {

            event.preventDefault();

            const producto = {

                nombre:
                    productName.value.trim(),

                descripcion:
                    productDescription.value.trim(),

                imagen:
                    productImage.value.trim(),

                activo:
                    productActive.checked
            };


            /* Decide si crea o edita */

            const url =
                productoEditandoId
                    ? `/api/admin/productos/${productoEditandoId}`
                    : "/api/admin/productos";

            const method =
                productoEditandoId
                    ? "PUT"
                    : "POST";


            try {

                const response =
                    await fetch(
                        url,
                        {
                            method,

                            headers: {
                                "Content-Type":
                                    "application/json"
                            },

                            body:
                                JSON.stringify(
                                    producto
                                )
                        }
                    );

                const resultado =
                    await response.json();

                if (!response.ok) {
                    throw new Error(
                        resultado.mensaje ||
                        "No fue posible guardar el producto."
                    );
                }


                if (productoEditandoId) {

                    alert(
                        "Producto actualizado correctamente."
                    );

                } else {

                    alert(
                        "Producto agregado correctamente."
                    );

                }


                productoEditandoId = null;

                productForm.reset();

                productActive.checked = true;

                productFormContainer.classList.remove(
                    "admin-form--visible"
                );

                const titulo =
                    productFormContainer
                        .querySelector("h2");

                if (titulo) {
                    titulo.textContent =
                        "Agregar producto";
                }

                await cargarProductosAdmin();

            } catch (error) {

                console.error(error);

                alert(error.message);

            }

        }
    );
}


/* =========================================
   INICIAR PANEL
========================================= */

cargarProductosAdmin();