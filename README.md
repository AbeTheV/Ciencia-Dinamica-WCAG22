# Ciencia Dinámica 2.0 — Aprende sin barreras

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Bootstrap](https://img.shields.io/badge/Bootstrap_5.3.3-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)
![WCAG](https://img.shields.io/badge/WCAG-2.2-286648?style=for-the-badge)

## 1. Información académica

| Campo | Información |
|---|---|
| Universidad | Universidad Técnica de Manabí |
| Facultad | Ciencias Informáticas |
| Carrera | Tecnologías de la Información en Línea |
| Asignatura | Interacción Humano-Computador |
| Actividad | 7. Construcción del front-end — Prototipo (Aplicación de tus sueños) acorde a principios WCAG 2.2 |
| Autor | Abrahan Isaac Velásquez Ferrín |
| Docente | Ing. Wilson Intriago |
| Semestre | Quinto |
| Año | 2026 |

## 2. Demostración pública

- [Aplicación en GitHub Pages](https://abethev.github.io/Ciencia-Dinamica-WCAG22/)
- [Repositorio del código fuente](https://github.com/AbeTheV/Ciencia-Dinamica-WCAG22)

## 3. Descripción y objetivos

Ciencia Dinámica 2.0 es un prototipo interactivo de plataforma educativa inclusiva que evoluciona a partir del portal desarrollado en la Actividad 6. Busca facilitar el acceso a oportunidades formativas y el seguimiento autónomo del aprendizaje mediante una interfaz adaptable, consistente y accesible.

**Objetivo general:** construir un front-end educativo aplicando los principios de accesibilidad WCAG 2.2 y diseño centrado en el usuario.

**Objetivos específicos:**

- Implementar seis pantallas clave conectadas entre sí.
- Incorporar opciones de personalización visual y navegación accesible.
- Simular el registro, acceso, matriculación y seguimiento del aprendizaje.
- Evaluar la interfaz mediante WAVE y pruebas manuales.
- Publicar el prototipo mediante GitHub Pages.

## 4. Público objetivo

Docentes, estudiantes y profesionales interesados en competencias digitales, inteligencia artificial e innovación educativa, incluyendo personas con distintas necesidades de acceso e interacción.

## 5. Pantallas del prototipo

| Archivo | Pantalla | Funcionalidad |
|---|---|---|
| index.html | Inicio | Presentación, carrusel, recursos, preguntas frecuentes y contacto |
| cursos.html | Catálogo | Seis cursos, búsqueda, filtros y mensajes de resultados |
| login.html | Inicio de sesión | Validación y cuenta de demostración |
| registro.html | Crear cuenta | Registro ficticio y retroalimentación de errores |
| dashboard.html | Mi aprendizaje | Cursos matriculados, avance y actividades pendientes |
| aula.html | Aula virtual | Matrícula, navegación por módulos y registro de progreso |

## 6. Arquitectura y tecnologías

HTML5 proporciona la estructura semántica; CSS3 y Bootstrap 5.3.3 permiten el diseño adaptable y la personalización; JavaScript controla las interacciones y los datos de demostración. Se emplean Bootstrap Icons, Visual Studio Code, Live Server, GitHub y GitHub Pages.

```text
Ciencia-Dinamica-WCAG22/
├── index.html
├── cursos.html
├── login.html
├── registro.html
├── dashboard.html
├── aula.html
├── css/
│   ├── styles.css
│   ├── accesibilidad.css
│   └── plataforma.css
├── js/
│   ├── script.js
│   ├── accesibilidad.js
│   └── plataforma.js
└── README.md
```

## 7. Flujo de navegación

```mermaid
flowchart TD
 A[Inicio] --> B[Catálogo de cursos]
 A --> C[Inicio de sesión]
 C --> D[Crear cuenta]
 D --> C
 C --> E[Mi aprendizaje]
 B --> F[Aula virtual]
 E --> F
 F --> G[Matrícula y módulos]
 G --> E
```

El acceso a las funciones de estudiante se simula mediante una sesión local. El aula permite incorporar cursos y actualizar el avance reflejado en Mi aprendizaje.

## 8. Accesibilidad y WCAG 2.2

El proyecto toma como referencia los cuatro principios de WCAG 2.2: perceptible, operable, comprensible y robusto. La siguiente matriz relaciona características implementadas con criterios pertinentes; no equivale a una auditoría exhaustiva de conformidad AA.

| Principio | Criterios de referencia | Aplicación en el prototipo |
|---|---|---|
| Perceptible | 1.3.1, 1.4.1, 1.4.3 | Estructura semántica, etiquetas, indicadores textuales y contraste |
| Perceptible | 1.4.4, 1.4.10, 1.4.11 | Ampliación de texto, diseño adaptable y controles distinguibles |
| Operable | 2.1.1, 2.2.2, 2.4.7 | Navegación por teclado, pausa del carrusel y foco visible |
| Operable | 2.4.11, 2.5.8 | Medidas para evitar ocultamiento del foco y facilitar interacción con controles |
| Comprensible | 3.1.1, 3.3.1, 3.3.2, 3.3.3 | Idioma español, etiquetas, instrucciones y mensajes de error |
| Comprensible | 3.3.8 | Posibilidad de pegar contraseñas y usar credenciales de demostración |
| Robusto | 4.1.2, 4.1.3 | Atributos ARIA, nombres accesibles y mensajes de estado |

### Panel de accesibilidad

- Modo oscuro.
- Alto contraste.
- Tamaño del texto entre 100 % y 200 %.
- Resaltado de enlaces.
- Reducción de movimiento y pausa del carrusel.
- Restablecimiento de preferencias.
- Persistencia de preferencias en el navegador.

Estas opciones complementan la accesibilidad base de la interfaz; no sustituyen el cumplimiento de los criterios WCAG.

## 9. Cuenta de demostración

- Correo: `estudiante@ejemplo.com`
- Contraseña: `Demo2026!`

También se puede crear un perfil ficticio desde la pantalla de registro, utilizando los datos de prueba disponibles. No se deben introducir credenciales personales.

## 10. Evaluación automatizada con WAVE

Resultados de las capturas de evaluación local realizadas durante el desarrollo:

| Pantalla | Errores | Errores de contraste | Alertas | AIM Score |
|---|---:|---:|---:|---:|
| Inicio | 0 | 0 | 2 | 10/10 |
| Catálogo | 0 | 0 | 1 | 10/10 |
| Inicio de sesión | 0 | 0 | 1 | 10/10 |
| Registro | 0 | 0 | 3 | 10/10 |
| Mi aprendizaje | 0 | 0 | 1 | 10/10 |
| Aula virtual | 0 | 0 | 2 | 10/10 |
| Total | 0 | 0 | 10 | — |

En la evaluación inicial de Inicio se identificaron dos errores de contraste asociados a los textos ocultos de los controles del carrusel. Se incorporaron nombres accesibles mediante `aria-label` y la evaluación posterior no detectó esos errores. Las alertas restantes corresponden principalmente a enlaces redundantes y posibles encabezados; requieren revisión contextual.

El AIM Score de WAVE no representa un porcentaje de cumplimiento de WCAG ni una certificación de accesibilidad.

## 11. Pruebas manuales y funcionales

Durante el desarrollo se realizaron pruebas manuales con resultados favorables reportados por el autor. Las evidencias incluyen navegación por teclado con foco visible, personalización visual, ampliación del texto al 200 %, búsqueda con y sin resultados, validación del registro e inicio de sesión, matriculación y actualización del progreso.

En una prueba del aula se completó uno de tres módulos (33 %). Tras añadir un cuarto curso, el panel presentó cuatro cursos matriculados, un módulo completado, 8 % de avance general y once actividades pendientes, coherentes con un total de doce módulos.

La página de inicio publicada se visualizó tanto en un ordenador como en un teléfono móvil real. La evaluación automatizada corresponde al entorno local; una auditoría completa del sitio publicado, con tecnologías de asistencia y múltiples estados de interacción, queda como mejora futura.

## 12. Ejecución local

1. Descargar el repositorio mediante **Code > Download ZIP**, o clonarlo:

   ```bash
   git clone https://github.com/AbeTheV/Ciencia-Dinamica-WCAG22.git
   ```

2. Abrir la carpeta del proyecto en Visual Studio Code.
3. Ejecutar `index.html` mediante Live Server.
4. Explorar el catálogo y utilizar la cuenta de demostración.

Se recomienda conexión a Internet para cargar las dependencias externas.

## 13. Alcance y limitaciones

El proyecto es un prototipo académico de front-end. El registro, la autenticación, las matrículas y el progreso son simulaciones locales. No existe autenticación segura de servidor, base de datos remota ni envío real de mensajes. Los contenidos y duraciones de los cursos son ilustrativos. No debe utilizarse para gestionar datos personales reales.

## 14. Mejoras futuras

- Integración con servicios de autenticación y almacenamiento seguro.
- Desarrollo de contenidos formativos completos.
- Evaluación con lectores de pantalla y usuarios con discapacidad.
- Auditoría integral de criterios WCAG 2.2 AA en todas las pantallas y estados.
- Integración con un entorno de aprendizaje real.

## 15. Referencias técnicas

- [W3C — Web Content Accessibility Guidelines 2.2](https://www.w3.org/TR/WCAG22/)
- [WebAIM — WAVE](https://wave.webaim.org/)
- [Bootstrap 5.3](https://getbootstrap.com/docs/5.3/)
- [MDN Web Docs](https://developer.mozilla.org/)
- [GitHub Pages](https://docs.github.com/en/pages)

## 16. Autor

**Abrahan Isaac Velásquez Ferrín** — Universidad Técnica de Manabí, 2026.

Proyecto académico: Ciencia Dinámica 2.0 — Educación, ciencia, tecnología e inclusión.
