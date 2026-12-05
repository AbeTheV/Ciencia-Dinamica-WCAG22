
/* ==================================================
   CIENCIA DINÁMICA 2.0
   Funcionalidades globales de la plataforma
   ================================================== */

document.addEventListener("DOMContentLoaded", function () {

    const menu = document.getElementById("menuPrincipal");

    if (!menu || !window.bootstrap) {
        return;
    }

    const enlaces = menu.querySelectorAll("a[href]");

    enlaces.forEach(function (enlace) {

        enlace.addEventListener("click", function (evento) {

            const destino = new URL(
                enlace.href,
                window.location.href
            );

            const mismaPagina =
                destino.origin === window.location.origin &&
                destino.pathname === window.location.pathname;

            if (
                mismaPagina &&
                destino.hash &&
                menu.classList.contains("show")
            ) {

                const objetivo = document.getElementById(
                    decodeURIComponent(destino.hash.slice(1))
                );

                if (!objetivo) {
                    return;
                }

                evento.preventDefault();

                menu.addEventListener(
                    "hidden.bs.collapse",
                    function () {

                        window.location.hash = destino.hash;

                        objetivo.setAttribute("tabindex", "-1");

                        objetivo.focus({
                            preventScroll: true
                        });

                        objetivo.scrollIntoView({
                            block: "start"
                        });

                    },
                    { once: true }
                );

                bootstrap.Collapse
                    .getOrCreateInstance(menu, {
                        toggle: false
                    })
                    .hide();

            }

        });

    });

});


/* ==================================================
   CATÁLOGO DE CURSOS
   ================================================== */

const cursosCD = [

    {
        id: 1,
        titulo: "Competencia Digital Docente",
        categoria: "digital",
        etiqueta: "Educación digital",
        descripcion: "Desarrolla competencias digitales para los procesos de enseñanza y aprendizaje.",
        duracion: 40,
        nivel: "Inicial",
        icono: "bi-laptop"
    },

    {
        id: 2,
        titulo: "Tutoría Académica con IA",
        categoria: "ia",
        etiqueta: "Inteligencia artificial",
        descripcion: "Integra herramientas de inteligencia artificial en la tutoría académica.",
        duracion: 30,
        nivel: "Intermedio",
        icono: "bi-robot"
    },

    {
        id: 3,
        titulo: "Gamificación Educativa",
        categoria: "innovacion",
        etiqueta: "Innovación educativa",
        descripcion: "Diseña experiencias educativas mediante dinámicas y mecánicas de juego.",
        duracion: 40,
        nivel: "Inicial",
        icono: "bi-controller"
    },

    {
        id: 4,
        titulo: "Diseño de Recursos Educativos",
        categoria: "digital",
        etiqueta: "Educación digital",
        descripcion: "Crea materiales educativos digitales, visuales e interactivos.",
        duracion: 30,
        nivel: "Inicial",
        icono: "bi-palette"
    },

    {
        id: 5,
        titulo: "Inteligencia Artificial Generativa",
        categoria: "ia",
        etiqueta: "Inteligencia artificial",
        descripcion: "Explora herramientas de IA generativa y sus aplicaciones educativas.",
        duracion: 40,
        nivel: "Intermedio",
        icono: "bi-cpu"
    },

    {
        id: 6,
        titulo: "Aprendizaje Basado en Proyectos",
        categoria: "innovacion",
        etiqueta: "Innovación educativa",
        descripcion: "Implementa metodologías activas mediante proyectos de aprendizaje.",
        duracion: 30,
        nivel: "Intermedio",
        icono: "bi-clipboard-check"
    }

];


document.addEventListener("DOMContentLoaded", function () {

    const catalogo = document.getElementById(
        "catalogoCursos"
    );

    // Ejecutar únicamente en la página del catálogo

    if (!catalogo) {
        return;
    }

    const buscador = document.getElementById(
        "buscarCurso"
    );

    const categoria = document.getElementById(
        "filtroCategoria"
    );

    const contador = document.getElementById(
        "contadorCursos"
    );

    const mensajeVacio = document.getElementById(
        "sinResultados"
    );

    const limpiar = document.getElementById(
        "limpiarFiltros"
    );


    // Normalizar textos para facilitar la búsqueda

    function normalizar(texto) {

        return texto
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .toLowerCase()
            .trim();

    }


    // Generar las tarjetas de cursos

    function mostrarCursos(lista) {

        catalogo.innerHTML = lista.map(function (curso) {

            return `

                <div class="col-12 col-md-6 col-lg-4">

                    <article class="card platform-card
                                    catalog-course h-100">

                        <div class="course-banner
                                    categoria-${curso.categoria}">

                            <i class="bi ${curso.icono}"
                               aria-hidden="true"></i>

                        </div>

                        <div class="card-body d-flex flex-column">

                            <p class="course-category">

                                ${curso.etiqueta}

                            </p>

                            <h3 class="h5 fw-bold">

                                ${curso.titulo}

                            </h3>

                            <p class="text-secondary">

                                ${curso.descripcion}

                            </p>

                            <p class="mb-2">

                                <i class="bi bi-clock me-2"
                                   aria-hidden="true"></i>

                                ${curso.duracion} horas

                            </p>

                            <p class="mb-4">

                                <i class="bi bi-bar-chart me-2"
                                   aria-hidden="true"></i>

                                Nivel: ${curso.nivel}

                            </p>

                            <a href="aula.html?curso=${curso.id}"
                               class="btn btn-primary mt-auto"
                               aria-label="Explorar curso: ${curso.titulo}">

                                Explorar curso

                            </a>

                        </div>

                    </article>

                </div>

            `;

        }).join("");

        contador.textContent =
            lista.length === 1
                ? "1 curso encontrado"
                : lista.length + " cursos encontrados";

        mensajeVacio.hidden = lista.length !== 0;

    }


    // Aplicar filtros simultáneos

    function filtrarCursos() {

        const texto = normalizar(buscador.value);

        const seleccion = categoria.value;

        const resultados = cursosCD.filter(function (curso) {

            const contenido = normalizar(

                curso.titulo + " " +
                curso.descripcion + " " +
                curso.etiqueta

            );

            const coincideTexto =
                contenido.includes(texto);

            const coincideCategoria =
                seleccion === "todos" ||
                curso.categoria === seleccion;

            return coincideTexto && coincideCategoria;

        });

        mostrarCursos(resultados);

    }


    // Eventos

    buscador.addEventListener("input", filtrarCursos);

    categoria.addEventListener("change", filtrarCursos);

    limpiar.addEventListener("click", function () {

        buscador.value = "";

        categoria.value = "todos";

        mostrarCursos(cursosCD);

        buscador.focus();

    });


    // Carga inicial

    mostrarCursos(cursosCD);

});


/* ==================================================
   INICIO DE SESIÓN ACCESIBLE
   ================================================== */

document.addEventListener("DOMContentLoaded", function () {

    const formulario = document.getElementById(
        "formularioLogin"
    );

    // Ejecutar únicamente en login.html

    if (!formulario) {
        return;
    }

    const correo = document.getElementById(
        "correoLogin"
    );

    const contrasena = document.getElementById(
        "contrasenaLogin"
    );

    const mostrar = document.getElementById(
        "mostrarContrasena"
    );

    const demo = document.getElementById(
        "cuentaDemo"
    );

    const mensaje = document.getElementById(
        "mensajeLogin"
    );

    const errorCorreo = document.getElementById(
        "errorCorreoLogin"
    );

    const errorContrasena = document.getElementById(
        "errorContrasenaLogin"
    );


    // Credenciales exclusivamente demostrativas

    const CORREO_DEMO = "estudiante@ejemplo.com";

    const CONTRASENA_DEMO = "Demo2026!";


    // 1. MOSTRAR U OCULTAR CONTRASEÑA

    mostrar.addEventListener("click", function () {

        const visible =
            contrasena.type === "password";

        contrasena.type =
            visible ? "text" : "password";

        mostrar.setAttribute(
            "aria-label",
            visible
                ? "Ocultar contraseña"
                : "Mostrar contraseña"
        );

        mostrar.innerHTML = visible

            ? '<i class="bi bi-eye-slash" aria-hidden="true"></i>'

            : '<i class="bi bi-eye" aria-hidden="true"></i>';

    });


    // 2. LIMPIAR MENSAJES DE ERROR

    function limpiarCampo(campo) {

        campo.classList.remove(
            "is-invalid",
            "is-valid"
        );

        campo.removeAttribute("aria-invalid");

    }

    function limpiarErrores() {

        limpiarCampo(correo);

        limpiarCampo(contrasena);

        mensaje.textContent = "";

        mensaje.className = "mb-3";

    }


    // 3. MOSTRAR ERRORES DESCRIPTIVOS

    function marcarError(campo, elemento, texto) {

        campo.classList.remove("is-valid");

        campo.classList.add("is-invalid");

        campo.setAttribute("aria-invalid", "true");

        elemento.textContent = texto;

    }

    function marcarValido(campo) {

        campo.classList.remove("is-invalid");

        campo.classList.add("is-valid");

        campo.setAttribute("aria-invalid", "false");

    }

    function mostrarMensaje(texto, tipo) {

        mensaje.className =
            "alert alert-" + tipo + " mb-3";

        mensaje.textContent = texto;

    }


    // 4. CUENTA DE DEMOSTRACIÓN

    demo.addEventListener("click", function () {

        limpiarErrores();

        correo.value = CORREO_DEMO;

        contrasena.value = CONTRASENA_DEMO;

        mostrarMensaje(

            "Credenciales de demostración cargadas. " +
            "Presiona Iniciar sesión para continuar.",

            "info"

        );

        formulario.querySelector(
            'button[type="submit"]'
        ).focus();

    });


    // 5. VALIDACIÓN DE CAMPOS

    correo.addEventListener("input", function () {

        limpiarCampo(correo);

        mensaje.textContent = "";

        mensaje.className = "mb-3";

    });

    contrasena.addEventListener("input", function () {

        limpiarCampo(contrasena);

        mensaje.textContent = "";

        mensaje.className = "mb-3";

    });


    // 6. INICIAR SESIÓN

    formulario.addEventListener("submit", function (evento) {

        evento.preventDefault();

        limpiarErrores();

        let primerError = null;

        const email = correo.value.trim().toLowerCase();


        // Validar correo

        if (
            !email ||
            correo.validity.typeMismatch
        ) {

            marcarError(

                correo,
                errorCorreo,
                "Introduce un correo electrónico válido."

            );

            primerError = correo;

        } else {

            marcarValido(correo);

        }


        // Validar contraseña

        if (!contrasena.value) {

            marcarError(

                contrasena,
                errorContrasena,
                "Introduce la contraseña de demostración."

            );

            if (!primerError) {
                primerError = contrasena;
            }

        } else {

            marcarValido(contrasena);

        }


        // Detener si existen campos incorrectos

        if (primerError) {

            mostrarMensaje(

                "Revisa los campos indicados " +
                "antes de continuar.",

                "danger"

            );

            primerError.focus();

            return;

        }

        
        // COMPROBAR LAS CUENTAS DE DEMOSTRACIÓN

        let perfiles = [];

        try {

            perfiles = JSON.parse(

                localStorage.getItem(
                    "cienciaDinamicaUsuariosDemo"
                ) || "[]"

            );

            if (!Array.isArray(perfiles)) {
                perfiles = [];
            }

        } catch (error) {

            perfiles = [];

        }


        // Buscar el usuario registrado

        const usuarioRegistrado = perfiles.find(

            perfil => perfil && perfil.correo === email

        );


        // Identificar la cuenta original de demostración

        const esCuentaDemo = email === CORREO_DEMO;


        // Validar las credenciales

        if (

            (!esCuentaDemo && !usuarioRegistrado) ||

            contrasena.value !== CONTRASENA_DEMO

        ) {

            limpiarCampo(correo);

            limpiarCampo(contrasena);

            mostrarMensaje(

                "Las credenciales no coinciden. " +
                "Utiliza una cuenta de demostración " +
                "o registra un perfil nuevo.",

                "danger"

            );

            mensaje.focus();

            return;

        }


        // 7. CREAR SESIÓN SIMULADA

        const usuario = {

            nombre: esCuentaDemo

                ? "Estudiante Demo"

                : usuarioRegistrado.nombre,

            correo: email,

            rol: "estudiante",

            inicio: new Date().toISOString()

        };

        try {

            sessionStorage.setItem(

                "cienciaDinamicaSesion",

                JSON.stringify(usuario)

            );

        } catch (error) {

            mostrarMensaje(

                "No se pudo iniciar la sesión local. " +
                "Verifica la configuración del navegador.",

                "danger"

            );

            mensaje.focus();

            return;

        }


        // No almacenar la contraseña

        contrasena.value = "";


        // 8. ACCEDER AL PANEL DEL ESTUDIANTE

        window.location.href = "dashboard.html";

    });

});



/* ==================================================
   REGISTRO ACCESIBLE DE NUEVOS USUARIOS
   Ciencia Dinámica 2.0
   ================================================== */

document.addEventListener("DOMContentLoaded", function () {

    const formulario = document.getElementById(
        "formularioRegistro"
    );

    if (!formulario) {
        return;
    }

    const nombre = document.getElementById("nombreRegistro");
    const correo = document.getElementById("correoRegistro");
    const aceptar = document.getElementById("aceptarRegistro");
    const mensaje = document.getElementById("mensajeRegistro");
    const botonDemo = document.getElementById("datosRegistroDemo");
    const botonEnviar = document.getElementById("enviarRegistro");
    const aviso = document.getElementById("avisoRegistroPendiente");


    // 1. HABILITAR EL FORMULARIO

    botonEnviar.disabled = false;

    botonDemo.disabled = false;

    if (aviso) {
        aviso.hidden = true;
    }


    // 2. MOSTRAR MENSAJES

    function mostrarMensaje(texto, tipo) {

        mensaje.className =
            "alert alert-" + tipo + " mb-4";

        mensaje.textContent = texto;

    }


    // 3. LIMPIAR VALIDACIONES

    function limpiarCampo(campo) {

        campo.classList.remove(
            "is-valid",
            "is-invalid"
        );

        campo.removeAttribute("aria-invalid");

    }


    // 4. VALIDAR CAMPOS

    function marcarCampo(campo, valido) {

        limpiarCampo(campo);

        campo.classList.add(
            valido ? "is-valid" : "is-invalid"
        );

        campo.setAttribute(
            "aria-invalid",
            String(!valido)
        );

    }


    // 5. LIMPIAR ERRORES AL EDITAR

    [nombre, correo, aceptar].forEach(function (campo) {

        campo.addEventListener("input", function () {

            limpiarCampo(campo);

            mensaje.textContent = "";

            mensaje.className = "";

        });

    });


    // 6. COMPLETAR DATOS DE DEMOSTRACIÓN

    botonDemo.addEventListener("click", function () {

        nombre.value = "Estudiante de prueba";

        correo.value = "nuevo@ejemplo.com";

        aceptar.checked = false;

        [nombre, correo, aceptar].forEach(
            limpiarCampo
        );

        mostrarMensaje(

            "Datos ficticios cargados correctamente. " +
            "Acepta la demostración para continuar.",

            "info"

        );

        aceptar.focus();

    });


    // 7. PROCESAR EL REGISTRO

    formulario.addEventListener("submit", function (evento) {

        evento.preventDefault();

        const email = correo.value.trim().toLowerCase();

        const nombreValido =
            nombre.value.trim().length >= 3 &&
            nombre.value.trim().length <= 80;

        const correoValido =
            correo.validity.valid &&
            /^[^\s@]+@ejemplo\.com$/i.test(email) &&
            email !== "estudiante@ejemplo.com";

        const consentimientoValido = aceptar.checked;


        marcarCampo(nombre, nombreValido);

        marcarCampo(correo, correoValido);

        marcarCampo(aceptar, consentimientoValido);


        // Mensaje específico para el correo

        const errorCorreo = document.getElementById(
            "errorCorreoRegistro"
        );

        errorCorreo.textContent =
            email === "estudiante@ejemplo.com"

                ? "Este correo está reservado para la cuenta demo."

                : "Utiliza un correo ficticio terminado en @ejemplo.com.";


        // Detener el registro si existen errores

        if (
            !nombreValido ||
            !correoValido ||
            !consentimientoValido
        ) {

            mostrarMensaje(

                "Revisa los campos indicados " +
                "antes de crear tu cuenta.",

                "danger"

            );

            if (!nombreValido) {

                nombre.focus();

            } else if (!correoValido) {

                correo.focus();

            } else {

                aceptar.focus();

            }

            return;

        }


        // 8. CREAR EL PERFIL

        const usuario = {

            nombre: nombre.value.trim(),

            correo: email,

            rol: "estudiante",

            fechaRegistro: new Date().toISOString()

        };


        // 9. ALMACENAMIENTO LOCAL

        try {

            const perfiles = JSON.parse(

                localStorage.getItem(
                    "cienciaDinamicaUsuariosDemo"
                ) || "[]"

            );

            if (!Array.isArray(perfiles)) {
                throw new Error("Perfiles no válidos");
            }


            const existe = perfiles.some(

                perfil => perfil.correo === email

            );


            if (existe) {

                mostrarMensaje(

                    "Este perfil ya se encuentra registrado. " +
                    "Puedes acceder desde Iniciar sesión.",

                    "danger"

                );

                mensaje.focus();

                return;

            }


            perfiles.push(usuario);


            localStorage.setItem(

                "cienciaDinamicaUsuariosDemo",

                JSON.stringify(perfiles)

            );


            sessionStorage.setItem(

                "cienciaDinamicaSesion",

                JSON.stringify(usuario)

            );


        } catch (error) {

            mostrarMensaje(

                "No fue posible guardar el perfil local. " +
                "Verifica la configuración del navegador.",

                "danger"

            );

            mensaje.focus();

            return;

        }


        // 10. CONFIRMAR EL REGISTRO

        formulario.reset();

        [nombre, correo, aceptar].forEach(
            limpiarCampo
        );

        mostrarMensaje(

            "¡Bienvenido, " + usuario.nombre + "! " +
            "Tu cuenta de demostración ha sido creada correctamente.",

            "success"

        );

        mensaje.focus();

    });

});