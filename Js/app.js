/* =========================================
   CONFIGURACIÓN
========================================= */

// Número sin espacios, guiones ni símbolo +
const whatsappNumber = "56979947585";


/* =========================================
   MENÚ MÓVIL
========================================= */

const menuButton = document.getElementById("menuButton");
const navigation = document.getElementById("mainNavigation");

function closeMobileMenu() {
    if (!menuButton || !navigation) {
        return;
    }

    navigation.classList.remove("navigation--open");
    document.body.classList.remove("menu-open");

    menuButton.setAttribute("aria-expanded", "false");

    const menuIcon =
        menuButton.querySelector(".material-symbols-rounded");

    if (menuIcon) {
        menuIcon.textContent = "menu";
    }
}

if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
        const menuIsOpen =
            navigation.classList.toggle("navigation--open");

        document.body.classList.toggle(
            "menu-open",
            menuIsOpen
        );

        menuButton.setAttribute(
            "aria-expanded",
            menuIsOpen.toString()
        );

        const menuIcon =
            menuButton.querySelector(
                ".material-symbols-rounded"
            );

        if (menuIcon) {
            menuIcon.textContent =
                menuIsOpen ? "close" : "menu";
        }
    });

    navigation
        .querySelectorAll(".navigation__link")
        .forEach((link) => {
            link.addEventListener(
                "click",
                closeMobileMenu
            );
        });
}


/* =========================================
   WHATSAPP
========================================= */

function configurarEnlacesWhatsApp() {
    const whatsappLinks =
        document.querySelectorAll(".whatsapp-link");

    whatsappLinks.forEach((link) => {
        const customMessage =
            link.dataset.message?.trim();

        const productName =
            link.dataset.product?.trim();

        let message = customMessage;

        if (!message && productName) {
            message =
                `Hola, me interesa el producto ${productName}. ` +
                "¿Podrían entregarme más información?";
        }

        if (!message) {
            message =
                "Hola, quisiera recibir más información " +
                "sobre los productos de Comercializadora Ajara.";
        }

        link.href =
            `https://wa.me/${whatsappNumber}` +
            `?text=${encodeURIComponent(message)}`;
    });
}

// Configura los botones que ya existen en el HTML.
configurarEnlacesWhatsApp();


/* =========================================
   HEADER AL HACER SCROLL
========================================= */

const header = document.querySelector(".header");

function updateHeader() {
    if (!header) {
        return;
    }

    header.classList.toggle(
        "header--scrolled",
        window.scrollY > 40
    );
}

window.addEventListener("scroll", updateHeader);
updateHeader();


/* =========================================
   BOTÓN VOLVER ARRIBA
========================================= */

const scrollTopButton =
    document.getElementById("scrollTopButton");

function updateScrollTopButton() {
    if (!scrollTopButton) {
        return;
    }

    scrollTopButton.style.display =
        window.scrollY > 500 ? "grid" : "none";
}

if (scrollTopButton) {
    scrollTopButton.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

window.addEventListener(
    "scroll",
    updateScrollTopButton
);

updateScrollTopButton();


/* =========================================
   AÑO AUTOMÁTICO
========================================= */

const currentYear =
    document.getElementById("currentYear");

if (currentYear) {
    currentYear.textContent =
        new Date().getFullYear();
}


/* =========================================
   CERRAR MENÚ AL CAMBIAR TAMAÑO
========================================= */

window.addEventListener("resize", () => {
    if (window.innerWidth > 900) {
        closeMobileMenu();
    }
});


/* =========================================
   CARGAR PRODUCTOS DESDE MYSQL
========================================= */

const catalogGrid =
    document.getElementById("catalog-grid");

async function cargarProductos() {
    if (!catalogGrid) {
        return;
    }

    try {
        const response =
            await fetch("/api/productos");

        if (!response.ok) {
            throw new Error(
                "No fue posible obtener los productos."
            );
        }

        const productos = await response.json();

        if (!Array.isArray(productos)) {
            throw new Error(
                "La respuesta de productos no es válida."
            );
        }

        if (productos.length === 0) {
            catalogGrid.innerHTML = `
                <p class="catalog__empty">
                    Por el momento no hay productos disponibles.
                </p>
            `;

            return;
        }

        catalogGrid.innerHTML = productos
            .map((producto) => {
                const nombre =
                    escaparHTML(producto.nombre);

                const imagen =
                    escaparHTML(producto.imagen);

                return `
                    <article class="catalog-card">

                        <img
                            src="img/${imagen}"
                            alt="${nombre}"
                            loading="lazy"
                        >

                        <div class="catalog-card__content">

                            <h3>
                                ${nombre}
                            </h3>

                            <a
                                class="catalog-card__button whatsapp-link"
                                href="#"
                                data-product="${nombre}"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <span class="material-symbols-rounded">
                                    chat
                                </span>

                                Consultar
                            </a>

                        </div>

                    </article>
                `;
            })
            .join("");

        // Los enlaces fueron creados después de cargar la página.
        configurarEnlacesWhatsApp();

    } catch (error) {
        console.error(
            "Error al cargar el catálogo:",
            error
        );

        catalogGrid.innerHTML = `
            <p class="catalog__error">
                No fue posible cargar los productos.
                Inténtalo nuevamente más tarde.
            </p>
        `;
    }
}


/* =========================================
   SEGURIDAD BÁSICA PARA TEXTO HTML
========================================= */

function escaparHTML(valor) {
    return String(valor ?? "")
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}


cargarProductos();