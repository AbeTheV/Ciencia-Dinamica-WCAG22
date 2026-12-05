
/* ==================================================
   CONTROL ACCESIBLE DEL CARRUSEL
   ================================================== */

document.addEventListener("DOMContentLoaded", function () {

    const elemento = document.getElementById(
        "carouselPrincipal"
    );

    const boton = document.getElementById(
        "controlCarrusel"
    );

    if (!elemento || !boton || !window.bootstrap) {
        return;
    }

    const carrusel = bootstrap.Carousel.getOrCreateInstance(
        elemento,
        {
            interval: 6000,
            ride: false,
            pause: false,
            wrap: true
        }
    );

    let reproduciendo = false;

    function actualizarBoton() {

        boton.textContent = reproduciendo
            ? "Pausar carrusel"
            : "Reanudar carrusel";

    }

    function detenerCarrusel() {

        carrusel.pause();

        reproduciendo = false;

        actualizarBoton();

    }

    function iniciarCarrusel() {

        if (
            document.documentElement.classList.contains(
                "reducir-movimiento"
            )
        ) {
            detenerCarrusel();
            return;
        }

        carrusel.cycle();

        reproduciendo = true;

        actualizarBoton();

    }

    boton.addEventListener("click", function () {

        if (reproduciendo) {

            detenerCarrusel();

        } else {

            iniciarCarrusel();

        }

    });

    // Sincronizar con el sistema de accesibilidad

    const observador = new MutationObserver(function () {

        const movimientoReducido =
            document.documentElement.classList.contains(
                "reducir-movimiento"
            );

        if (movimientoReducido) {

            detenerCarrusel();

        }

        boton.disabled = movimientoReducido;

    });

    observador.observe(document.documentElement, {

        attributes: true,
        attributeFilter: ["class"]

    });

    // Estado inicial

    detenerCarrusel();

});


// =============================================
// FORMULARIO DE CONTACTO
// =============================================

document.addEventListener("DOMContentLoaded", function () {

    const formulario = document.getElementById("formContacto");
    const alerta = document.getElementById("alertaFormulario");
    const mensaje = document.getElementById("mensaje");
    const nombre = document.getElementById("nombre");

    const contador = document.getElementById(
        "contadorCaracteres"
    );

    // CONTADOR DE CARACTERES

    mensaje.addEventListener("input", function () {

        contador.textContent =
            mensaje.value.length + " / 500 caracteres";

    });


    // VALIDACIÓN Y ENVÍO SIMULADO

    formulario.addEventListener("submit", function (evento) {

        evento.preventDefault();

        alerta.classList.add("d-none");
        alerta.textContent = "";

        nombre.value = nombre.value.trim();
        mensaje.value = mensaje.value.trim();

        nombre.setCustomValidity(
            nombre.value.length < 3
                ? "Ingrese un nombre válido."
                : ""
        );

        mensaje.setCustomValidity(
            mensaje.value.length < 10
                ? "Escriba al menos 10 caracteres."
                : ""
        );

        formulario.classList.add("was-validated");

        if (!formulario.checkValidity()) {

            const primerError =
                formulario.querySelector(":invalid");

            if (primerError) {
                primerError.focus();
            }

            return;

        }

        const nombreUsuario = nombre.value;

        formulario.reset();

        // CONFIRMACIÓN DE LA DEMOSTRACIÓN

        alerta.textContent =
            "¡Gracias, " + nombreUsuario +
            "! Su formulario fue validado correctamente. " +
            "Esta es una demostración académica; " +
            "no se ha enviado ningún mensaje real.";

        alerta.classList.remove("d-none");

        alerta.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    });


    // LIMPIAR ESTADOS DE VALIDACIÓN AL EDITAR

    nombre.addEventListener("input", function () {
        nombre.setCustomValidity("");
    });

    mensaje.addEventListener("input", function () {
        mensaje.setCustomValidity("");
    });


    // REINICIAR FORMULARIO

    formulario.addEventListener("reset", function () {

        formulario.classList.remove("was-validated");

        nombre.setCustomValidity("");
        mensaje.setCustomValidity("");

        contador.textContent = "0 / 500 caracteres";

        alerta.classList.add("d-none");
        alerta.textContent = "";

    });

});

