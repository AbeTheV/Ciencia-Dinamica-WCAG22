
# Ciencia Dinámica – Portal Web con Bootstrap

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Bootstrap](https://img.shields.io/badge/Bootstrap_5.3.3-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)

## 1. Información académica

| Campo | Información |
|---|---|
| Universidad | Universidad Técnica de Manabí |
| Facultad | Ciencias Informáticas |
| Carrera | Tecnologías de la Información en Línea |
| Asignatura | Interacción Humano Computador |
| Actividad | Actividad #6 – Frameworks para el diseño de interfaces gráficas |
| Framework seleccionado | Bootstrap 5.3.3 |
| Autor | Abrahan Isaac Velásquez Ferrín |
| Docente | Ing. Wilson Intriago |
| Semestre | Quinto |
| Año | 2026 |

## 2. Descripción del proyecto

Ciencia Dinámica es un prototipo de portal web educativo
desarrollado como demostración práctica del framework
Bootstrap, en el contexto de la asignatura Interacción
Humano Computador.

El proyecto presenta una interfaz web responsiva,
personalizada e interactiva, orientada a la difusión
de cursos, recursos educativos y servicios relacionados
con la educación, la ciencia, la tecnología y la innovación.

La aplicación integra componentes reutilizables de
Bootstrap con HTML5, CSS3 y JavaScript, aplicando
principios de usabilidad, accesibilidad, consistencia
visual y diseño centrado en el usuario.

## 3. Objetivos

### 3.1. Objetivo general

Desarrollar una interfaz gráfica web funcional y
responsiva mediante Bootstrap 5.3.3, aplicando
componentes reutilizables, estilos personalizados
y principios de interacción humano-computador.

### 3.2. Objetivos específicos

- Integrar Bootstrap mediante una red de distribución
  de contenidos (CDN).
- Implementar componentes gráficos e interactivos.
- Aplicar el sistema de cuadrícula responsivo.
- Personalizar la interfaz mediante CSS.
- Incorporar funcionalidades mediante JavaScript.
- Implementar mecanismos de validación de formularios.
- Evaluar la adaptación a distintos tamaños de pantalla.
- Aplicar buenas prácticas de usabilidad y accesibilidad.

## 4. Tecnologías utilizadas

| Tecnología | Aplicación |
|---|---|
| HTML5 | Estructura semántica del portal |
| CSS3 | Personalización de la interfaz |
| JavaScript | Interactividad y validación |
| Bootstrap 5.3.3 | Framework front-end |
| Bootstrap Icons 1.11.3 | Iconografía |
| Visual Studio Code | Editor de código |
| Live Server | Servidor local de desarrollo |
| Mozilla Firefox | Ejecución y pruebas responsivas |
| Canva | Elaboración de la presentación académica |

## 5. Estructura del proyecto

    Ciencia-Dinamica-Bootstrap/
    |
    |-- index.html
    |-- README.md
    |
    |-- css/
    |   |-- styles.css
    |
    |-- js/
    |   |-- script.js
    |
    |-- img/

### Descripción de los archivos

- index.html: estructura principal del portal y
  componentes de Bootstrap.
- css/styles.css: estilos personalizados, identidad
  visual, media queries y mejoras de accesibilidad.
- js/script.js: control del carrusel, validación
  del formulario y navegación responsiva.
- img/: carpeta reservada para recursos gráficos.
- README.md: documentación técnica y académica.

## 6. Componentes de Bootstrap implementados

| Componente | Función |
|---|---|
| Navbar | Navegación principal responsiva |
| Carousel | Presentación interactiva de contenidos |
| Container | Organización del contenido |
| Grid System | Distribución adaptable de elementos |
| Cards | Presentación de cursos |
| Modal | Información detallada de cursos |
| Buttons | Ejecución de acciones |
| Badges | Identificación de categorías |
| Alerts | Retroalimentación al usuario |
| Accordion | Preguntas frecuentes |
| List Group | Recursos educativos |
| Forms | Captura y validación de datos |
| Collapse | Menú móvil y contenido desplegable |
| Utilities | Espaciado, alineación y tipografía |

## 7. Funcionalidades principales

### 7.1. Navegación responsiva

La barra de navegación permite acceder a las
secciones Inicio, Nosotros, Cursos, Recursos
y Contacto.

En pantallas pequeñas, los enlaces se agrupan
mediante un menú hamburguesa.

Se incorpora código JavaScript para actualizar
la opción activa y cerrar el menú móvil cuando
se selecciona un enlace.

### 7.2. Carrusel interactivo

El portal incorpora tres diapositivas:

1. Bienvenida a Ciencia Dinámica.
2. Inteligencia artificial en la educación.
3. Innovación y competencias digitales.

El carrusel incluye:

- Reproducción automática.
- Intervalo de seis segundos.
- Controles anterior y siguiente.
- Indicadores de posición.
- Botón para pausar y reanudar la reproducción.

### 7.3. Catálogo de cursos

Se presentan tres propuestas formativas:

- Competencia Digital Docente.
- Tutoría Académica con IA.
- Gamificación Educativa.

Cada curso se presenta mediante una tarjeta
que contiene iconografía, descripción, categoría
y un botón de información.

### 7.4. Ventanas modales

Cada tarjeta permite abrir una ventana modal
con información detallada sobre el curso.

Las ventanas incluyen:

- Título.
- Descripción.
- Contenidos propuestos.
- Alertas informativas.
- Botones de cierre.
- Acceso a la sección de contacto.

### 7.5. Recursos educativos

Se incorporan enlaces hacia plataformas y
fuentes de información educativa y tecnológica:

- Bootstrap.
- MDN Web Docs.
- W3C Web Accessibility Initiative.
- Moodle.
- Canva.

Los recursos se organizan mediante el componente
List Group de Bootstrap.

### 7.6. Preguntas frecuentes

Se implementa un acordeón con cinco preguntas
frecuentes relacionadas con Ciencia Dinámica.

El componente permite expandir y contraer
respuestas, manteniendo una sola sección
abierta a la vez.

### 7.7. Formulario de contacto

El formulario incorpora:

- Nombres y apellidos.
- Correo electrónico.
- Teléfono opcional.
- Curso de interés.
- Mensaje de hasta 500 caracteres.
- Casilla de consentimiento.
- Botón de envío simulado.
- Botón de limpieza.

La validación se realiza mediante HTML5 y
JavaScript, utilizando los estilos de Bootstrap.

El sistema muestra mensajes de error cuando
los datos no cumplen los requisitos y una
alerta de confirmación cuando son válidos.

IMPORTANTE: el formulario corresponde a una
demostración académica. No realiza envíos
reales ni almacena información en una base
de datos.

## 8. Identidad visual

La interfaz fue personalizada mediante una
hoja de estilos CSS independiente.

### Paleta de colores

| Color | Código hexadecimal |
|---|---|
| Rojo primario | #B74650 |
| Rojo oscuro | #96333D |
| Azul oscuro | #141827 |
| Azul complementario | #263550 |
| Fondo claro | #F8F9FC |
| Blanco | #FFFFFF |

### Características del diseño

- Fondos degradados.
- Bordes redondeados.
- Sombras suaves.
- Tipografía sans-serif.
- Transiciones visuales.
- Efectos de interacción.
- Jerarquía de títulos.
- Indicadores visuales de foco.
- Espaciado consistente.
- Adaptación a pantallas pequeñas.

## 9. Diseño responsivo

El portal utiliza el sistema de cuadrícula
de doce columnas de Bootstrap.

Para las tarjetas de cursos se aplican las clases:

    col-12 col-md-6 col-lg-4

Su comportamiento esperado es:

| Ancho de pantalla | Tarjetas por fila |
|---|---|
| Menor de 768 px | 1 |
| Desde 768 hasta menos de 992 px | 2 |
| Desde 992 px | 3 |

También se incorporan media queries propias
para optimizar la visualización del carrusel,
la navegación, los recursos y el formulario.

Se realizaron pruebas iniciales mediante el
modo de diseño responsivo de Mozilla Firefox,
incluyendo las dimensiones:

- Teléfono móvil: 320 x 480 px.
- Tableta: 820 x 1180 px.
- Computadora: visualización de escritorio.

Las pruebas iniciales permitieron identificar
oportunidades de mejora en pantallas pequeñas
y plantear ajustes adicionales de CSS y JavaScript.

## 10. Principios de interacción humano-computador

### Usabilidad

La interfaz presenta una navegación clara,
componentes reconocibles y una organización
estructurada de la información.

### Consistencia

Se mantiene una identidad visual uniforme
mediante colores, tipografía y estilos
reutilizables.

### Retroalimentación

El sistema proporciona respuestas visuales
mediante alertas, mensajes de validación
y estados de los componentes.

### Prevención de errores

El formulario incorpora mecanismos de
validación de campos obligatorios, formatos
y longitud de los mensajes.

### Accesibilidad

Se incorporan buenas prácticas como:

- Etiquetas asociadas a los campos.
- Atributos ARIA.
- Controles identificables.
- Indicadores de foco.
- Navegación mediante teclado.
- Control de reproducción del carrusel.
- Preferencias de movimiento reducido
  para las transiciones CSS.

Estas medidas favorecen la accesibilidad,
aunque no constituyen una certificación
formal de cumplimiento de WCAG.

## 11. Instalación y ejecución

### Requisitos

- Navegador web moderno.
- Conexión a Internet para cargar Bootstrap
  y Bootstrap Icons mediante CDN.
- Visual Studio Code, recomendado.
- Extensión Live Server, opcional.

### Procedimiento

1. Descargar o descomprimir el proyecto.
2. Abrir la carpeta en Visual Studio Code.
3. Seleccionar el archivo index.html.
4. Ejecutar la opción Open with Live Server.
5. Acceder a la dirección local:

       http://127.0.0.1:5500/index.html

También es posible abrir directamente
index.html desde el explorador de archivos.

No se requiere instalar Node.js, configurar
una base de datos ni utilizar un servidor
de procesamiento.

## 12. Pruebas funcionales

Durante el desarrollo se recopilaron
evidencias de las siguientes pruebas:

| Prueba | Resultado observado |
|---|---|
| Carga de Bootstrap | Correcta |
| Visualización de la interfaz | Correcta |
| Carrusel | Diapositivas visualizadas |
| Tarjetas de cursos | Correcta |
| Modal de Competencia Digital Docente | Apertura correcta |
| Modal de Tutoría Académica con IA | Apertura correcta |
| Modal de Gamificación Educativa | Apertura correcta |
| Recursos educativos | Visualización correcta |
| Acordeón | Expansión y contracción correctas |
| Formulario vacío | Mensajes de error |
| Formulario con datos válidos | Confirmación correcta |
| Contador de caracteres | Actualización visible |
| Restablecimiento tras validación | Correcto |
| Personalización CSS | Correcta |
| Diseño responsivo | Pruebas iniciales realizadas |

Las capturas de pantalla del proceso y
los resultados se incorporan como evidencias
en el informe académico correspondiente.

## 13. Limitaciones

- El portal es un prototipo académico front-end.
- No incorpora autenticación de usuarios.
- No utiliza una base de datos.
- El formulario no realiza envíos reales.
- No implementa inscripciones ni pagos.
- Los cursos presentados son propuestas
  informativas dentro del prototipo.
- Las dependencias CDN requieren conexión
  a Internet para su carga inicial.
- No se ha realizado una auditoría integral
  de accesibilidad, seguridad o rendimiento.

## 14. Posibles mejoras futuras

- Integración con una plataforma Moodle.
- Incorporación de autenticación de usuarios.
- Implementación de una base de datos.
- Desarrollo de un catálogo dinámico de cursos.
- Gestión de inscripciones.
- Emisión de certificados.
- Integración de servicios de mensajería.
- Incorporación de imágenes institucionales.
- Evaluación formal de usabilidad.
- Auditoría de accesibilidad WCAG.
- Publicación en un servidor web.

## 15. Referencias y documentación

- Bootstrap. Documentación oficial.
  https://getbootstrap.com/docs/5.3/

- Bootstrap. Grid System.
  https://getbootstrap.com/docs/5.3/layout/grid/

- Bootstrap. Accessibility.
  https://getbootstrap.com/docs/5.3/getting-started/accessibility/

- Bootstrap Icons.
  https://icons.getbootstrap.com/

- MDN Web Docs.
  https://developer.mozilla.org/es/

- World Wide Web Consortium. WCAG 2.2.
  https://www.w3.org/TR/WCAG22/

## 16. Conclusiones

El desarrollo del portal Ciencia Dinámica
permite aplicar los fundamentos de Bootstrap
en la construcción de una interfaz gráfica
web interactiva y responsiva.

La utilización de componentes reutilizables
facilita la organización y el desarrollo de
interfaces, mientras que la personalización
mediante CSS permite establecer una identidad
visual propia.

La incorporación de JavaScript complementa
las funcionalidades del framework y permite
implementar mecanismos de interacción,
validación y retroalimentación.

El proyecto constituye una demostración
académica de la aplicación de tecnologías
front-end y principios de interacción
humano-computador.

## 17. Autor

Abrahan Isaac Velásquez Ferrín

Estudiante de Tecnologías de la Información
Universidad Técnica de Manabí

Proyecto académico - 2026.

---

Ciencia Dinámica

Educación, Ciencia, Tecnología e Innovación.
