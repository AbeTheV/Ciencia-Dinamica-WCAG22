
/* ==================================================
   CIENCIA DINÁMICA 2.0
   Control global de accesibilidad
   Actividad 7 - WCAG 2.2
   ================================================== */

document.addEventListener("DOMContentLoaded", function () {

    const raiz = document.documentElement;

    const CLAVE = "cienciaDinamicaAccesibilidad";

    const configuracionInicial = {
        oscuro: false,
        contraste: false,
        texto: 100,
        enlaces: false,
        movimiento: window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches
    };

    let preferencias = { ...configuracionInicial };

    // 1. RECUPERAR PREFERENCIAS

    try {

        const datos = localStorage.getItem(CLAVE);

        if (datos) {
            preferencias = {
                ...configuracionInicial,
                ...JSON.parse(datos)
            };
        }

    } catch (error) {
        console.warn("Preferencias no disponibles.");
    }

    preferencias.texto = Math.min(
        200,
        Math.max(100, Number(preferencias.texto) || 100)
    );


    // 2. CREAR ENLACE DE SALTO

    const contenido = document.querySelector("main");

    if (contenido) {

        if (!contenido.id) {
            contenido.id = "contenidoPrincipal";
        }

        contenido.setAttribute("tabindex", "-1");

        const salto = document.createElement("a");

        salto.className = "skip-link";
        salto.href = "#" + contenido.id;
        salto.textContent = "Saltar al contenido principal";

        salto.addEventListener("click", function (evento) {

            evento.preventDefault();

            contenido.focus();

            contenido.scrollIntoView({
                block: "start"
            });

        });

        document.body.prepend(salto);

    }


    // 3. CREAR EL PANEL DE ACCESIBILIDAD

    const interfaz = `

        <button id="accesibilidadBoton"
                type="button"
                data-bs-toggle="offcanvas"
                data-bs-target="#panelAccesibilidad"
                aria-controls="panelAccesibilidad">

            <i class="bi bi-universal-access"
               aria-hidden="true"></i>

            Accesibilidad

        </button>

        <div class="offcanvas offcanvas-end"
             tabindex="-1"
             id="panelAccesibilidad"
             aria-labelledby="tituloAccesibilidad">

            <div class="offcanvas-header">

                <h2 class="offcanvas-title fs-5"
                    id="tituloAccesibilidad">

                    <i class="bi bi-universal-access me-2"
                       aria-hidden="true"></i>

                    Accesibilidad

                </h2>

                <button type="button"
                        class="btn-close btn-close-white"
                        data-bs-dismiss="offcanvas"
                        aria-label="Cerrar panel de accesibilidad">
                </button>

            </div>

            <div class="offcanvas-body">

                <p>
                    Personaliza la interfaz según tus
                    necesidades y preferencias.
                </p>

                <!-- MODO OSCURO -->

                <div class="a11y-option">

                    <div class="form-check form-switch">

                        <input class="form-check-input"
                               type="checkbox"
                               role="switch"
                               id="modoOscuro">

                        <label class="form-check-label"
                               for="modoOscuro">

                            Modo oscuro

                        </label>

                    </div>

                    <p class="a11y-description mb-0">
                        Utiliza fondos oscuros y textos claros.
                    </p>

                </div>

                <!-- ALTO CONTRASTE -->

                <div class="a11y-option">

                    <div class="form-check form-switch">

                        <input class="form-check-input"
                               type="checkbox"
                               role="switch"
                               id="altoContraste">

                        <label class="form-check-label"
                               for="altoContraste">

                            Alto contraste

                        </label>

                    </div>

                    <p class="a11y-description mb-0">
                        Refuerza la diferencia visual entre
                        textos, fondos y controles.
                    </p>

                </div>

                <!-- TAMAÑO DEL TEXTO -->

                <div class="a11y-option">

                    <h3 class="h6 fw-bold">
                        Tamaño del texto
                    </h3>

                    <p class="a11y-description">
                        Ajusta el tamaño entre 100 % y 200 %.
                    </p>

                    <div class="a11y-font-controls">

                        <button type="button"
                                id="disminuirTexto"
                                class="btn btn-outline-primary"
                                aria-label="Disminuir tamaño del texto">

                            A−

                        </button>

                        <output id="valorTexto"
                                aria-live="polite">

                            100 %

                        </output>

                        <button type="button"
                                id="aumentarTexto"
                                class="btn btn-outline-primary"
                                aria-label="Aumentar tamaño del texto">

                            A+

                        </button>

                    </div>

                </div>

                <!-- RESALTAR ENLACES -->

                <div class="a11y-option">

                    <div class="form-check form-switch">

                        <input class="form-check-input"
                               type="checkbox"
                               role="switch"
                               id="resaltarEnlaces">

                        <label class="form-check-label"
                               for="resaltarEnlaces">

                            Resaltar enlaces

                        </label>

                    </div>

                    <p class="a11y-description mb-0">
                        Facilita la identificación de
                        los hipervínculos.
                    </p>

                </div>

                <!-- REDUCIR MOVIMIENTO -->

                <div class="a11y-option">

                    <div class="form-check form-switch">

                        <input class="form-check-input"
                               type="checkbox"
                               role="switch"
                               id="reducirMovimiento">

                        <label class="form-check-label"
                               for="reducirMovimiento">

                            Reducir movimiento

                        </label>

                    </div>

                    <p class="a11y-description mb-0">
                        Reduce las animaciones y detiene
                        la reproducción del carrusel.
                    </p>

                </div>

                <!-- RESTABLECER -->

                <button type="button"
                        id="restablecerAccesibilidad"
                        class="btn btn-primary w-100 mt-4">

                    <i class="bi bi-arrow-counterclockwise me-2"
                       aria-hidden="true"></i>

                    Restablecer configuración

                </button>

                <div id="estadoAccesibilidad"
                     class="visually-hidden"
                     role="status"
                     aria-live="polite">
                </div>

                <p class="small mt-4">

                    Las preferencias se guardan únicamente
                    en este navegador.

                </p>

            </div>

        </div>

    `;

    document.body.insertAdjacentHTML(
        "beforeend",
        interfaz
    );


    // 4. REFERENCIAS A LOS CONTROLES

    const modoOscuro =
        document.getElementById("modoOscuro");

    const altoContraste =
        document.getElementById("altoContraste");

    const resaltarEnlaces =
        document.getElementById("resaltarEnlaces");

    const reducirMovimiento =
        document.getElementById("reducirMovimiento");

    const valorTexto =
        document.getElementById("valorTexto");

    const aumentarTexto =
        document.getElementById("aumentarTexto");

    const disminuirTexto =
        document.getElementById("disminuirTexto");

    const estado =
        document.getElementById("estadoAccesibilidad");


    // 5. GUARDAR PREFERENCIAS

    function guardarPreferencias() {

        try {

            localStorage.setItem(
                CLAVE,
                JSON.stringify(preferencias)
            );

        } catch (error) {
            console.warn("No fue posible guardar preferencias.");
        }

    }


    // 6. APLICAR PREFERENCIAS

    function aplicarPreferencias() {

        raiz.setAttribute(
            "data-bs-theme",
            preferencias.oscuro || preferencias.contraste
                ? "dark"
                : "light"
        );

        raiz.classList.toggle(
            "alto-contraste",
            preferencias.contraste
        );

        raiz.classList.toggle(
            "resaltar-enlaces",
            preferencias.enlaces
        );

        raiz.classList.toggle(
            "reducir-movimiento",
            preferencias.movimiento
        );

        raiz.classList.toggle(
            "texto-ampliado",
            preferencias.texto > 100
        );

        raiz.style.fontSize =
            preferencias.texto + "%";

        modoOscuro.checked =
            preferencias.oscuro;

        altoContraste.checked =
            preferencias.contraste;

        resaltarEnlaces.checked =
            preferencias.enlaces;

        reducirMovimiento.checked =
            preferencias.movimiento;

        valorTexto.textContent =
            preferencias.texto + " %";

        aumentarTexto.disabled =
            preferencias.texto >= 200;

        disminuirTexto.disabled =
            preferencias.texto <= 100;


        // Controlar el carrusel existente

        const elementoCarrusel =
            document.getElementById("carouselPrincipal");

        const controlCarrusel =
            document.getElementById("controlCarrusel");

        if (elementoCarrusel && window.bootstrap) {

            const carrusel =
                bootstrap.Carousel.getOrCreateInstance(
                    elementoCarrusel
                );

            if (preferencias.movimiento) {
                carrusel.pause();
            }

            if (controlCarrusel) {
                controlCarrusel.disabled =
                    preferencias.movimiento;
            }

        }

        guardarPreferencias();

    }


    // 7. EVENTOS DEL PANEL

    modoOscuro.addEventListener("change", function () {

        preferencias.oscuro = this.checked;
        aplicarPreferencias();

    });

    altoContraste.addEventListener("change", function () {

        preferencias.contraste = this.checked;
        aplicarPreferencias();

    });

    resaltarEnlaces.addEventListener("change", function () {

        preferencias.enlaces = this.checked;
        aplicarPreferencias();

    });

    reducirMovimiento.addEventListener(
        "change",
        function () {

            preferencias.movimiento = this.checked;
            aplicarPreferencias();

            estado.textContent =
                this.checked
                    ? "Movimiento reducido activado."
                    : "Movimiento reducido desactivado.";

        }
    );

    aumentarTexto.addEventListener("click", function () {

        preferencias.texto = Math.min(
            200,
            preferencias.texto + 10
        );

        aplicarPreferencias();

    });

    disminuirTexto.addEventListener("click", function () {

        preferencias.texto = Math.max(
            100,
            preferencias.texto - 10
        );

        aplicarPreferencias();

    });


    // 8. RESTABLECER CONFIGURACIÓN

    document.getElementById(
        "restablecerAccesibilidad"
    ).addEventListener("click", function () {

        preferencias = { ...configuracionInicial };

        aplicarPreferencias();

        estado.textContent =
            "Configuración de accesibilidad restablecida.";

    });


    // 9. IMPEDIR REPRODUCCIÓN AUTOMÁTICA
    // SI SE SOLICITA MOVIMIENTO REDUCIDO

    window.addEventListener("load", function () {

        if (preferencias.movimiento) {

            const elemento =
                document.getElementById("carouselPrincipal");

            if (elemento && window.bootstrap) {

                bootstrap.Carousel
                    .getOrCreateInstance(elemento)
                    .pause();

            }

        }

    });


    // 10. INICIALIZACIÓN

    aplicarPreferencias();

});
