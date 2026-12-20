# Tarea 11 · Escribe menos: de JavaScript a jQuery

**Autor:** Christian Alvarez · Desarrollo Web en Entorno Cliente (DWEC) · 2.º DAW · Curso 2026-27

Esta carpeta contiene el tablón de avisos de 2.º DAW en dos versiones que funcionan igual: `vanilla.html` (con `js/vanilla.js`, JavaScript estándar) e `index.html` (con `js/app.js`, traducido a jQuery 3.8.0), compartiendo los mismos datos en `js/datos.js`. Se prueba abriendo `index.html` con Live Server.

| Bloque | Qué hace | Líneas en JavaScript | Líneas en jQuery |
|---|---|---|---|
| 0 (modelo) | Pintar los avisos | 37 | 12 |
| 1 | Contador y «Marcar todo como leído» | 12 | 8 |
| 2 | Tamaño del texto y buscador | 22 | 12 |
| 3 | Panel y formulario | 31 | 27 |
| 4 | Preguntas frecuentes | 16 | 9 |
| 5 | Borrar con efecto | 17 | 10 |
| **Total** | | **135** | **78** |

## Capturas

### a) La página con jQuery

<img src="capturas/a-pagina.png" alt="El tablón con jQuery recién cargado" width="600">

Se ve mi nombre en la navbar, los 5 avisos iniciales y el contador en `5`. Visualmente es idéntica a `vanilla.html`: la diferencia no está en lo que ve el usuario, sino en cómo está programada por dentro (con jQuery en lugar de DOM estándar).

### b) jQuery en la consola

<img src="capturas/b-consola.png" alt="La consola con jQuery.fn.jquery, $('.aviso') y document.querySelectorAll('.aviso')" width="600">

La página carga la versión **`3.8.0`** de jQuery.
- `$(".aviso")` devuelve un **objeto jQuery** (una colección con los 5 elementos y los métodos propios de jQuery, como `.addClass()`, `.hide()`, etc.).
- `document.querySelectorAll(".aviso")` devuelve un **`NodeList`** estándar del DOM, que contiene los elementos pero no tiene los métodos de jQuery (si se quiere cambiar todos, hay que recorrerlo con `forEach`).

### c) Ejercicio 2: eventos

<img src="capturas/c-eventos.png" alt="La lista con el texto grande y el buscador filtrando" width="600">

En jQuery he necesitado **un solo `on("click")`** para los tres botones de tamaño (`$(".tamano").on("click", ...)`) porque aplica el evento a toda la selección a la vez. En `vanilla.js` también hay una sola llamada a `addEventListener`, pero tiene que ir dentro de un `forEach` para engancharla botón por botón (en ejecución, se crean tres escuchadores distintos).

### d) Ejercicio 3: el formulario

<img src="capturas/d-formulario.png" alt="El panel del nuevo aviso abierto, con el error en el título vacío" width="600">

Al abrir el panel en `vanilla.html` aparece y desaparece de golpe porque simplemente añade o quita la clase `d-none`. En `index.html`, gracias a `.slideToggle()` y `.slideUp()` de jQuery (y usando `style="display: none"` en vez de `d-none`), el panel se despliega y se recoge con una animación suave tipo persiana.

### e) Ejercicio 4: las preguntas frecuentes

<img src="capturas/e-faq.png" alt="Las preguntas frecuentes con una abierta" width="600">

Antes de cerrar todas las respuestas, el código guarda en una variable si la pregunta pulsada estaba abierta comprobando su atributo HTML con `$(this).attr("aria-expanded") === "true"`. Después las cierra todas y, solo si esa variable era `false` (estaba cerrada), vuelve a abrir la pulsada.

## Reflexión

Donde más se nota jQuery es en el bloque 0 (crear y pintar elementos pasa de 37 a 12 líneas) y en los bloques 2, 4 y 5, gracias a la iteración implícita (actuar sobre varios elementos sin `forEach`), el encadenamiento de métodos y la delegación de eventos integrada en `on()`. En cambio, en el bloque 3 (el formulario) apenas se ahorran líneas porque la lógica de validación (`preventDefault`, comprobar el título vacío, crear el objeto aviso y hacer `unshift`) es exactamente la misma que en JavaScript normal. Donde más mejora la legibilidad es en los efectos: en lugar de usar `element.animate()` y esperar a `onfinish`, basta con una línea de `.slideToggle()` o `.fadeOut(300, callback)`.

## Fuentes

- [Documentación oficial de jQuery](https://api.jquery.com/)
- [Bootstrap 5.3 Documentation](https://getbootstrap.com/docs/5.3/getting-started/introduction/)
- [Apuntes Tema 11 · DWEC (Davante)](https://davante.es)

## Uso de IA

Se ha utilizado **Gemini** como apoyo para mejorar la claridad de los comentarios del código y redactar la estructura del `README.md`. Después se ha revisado el código en local con Live Server, comprobando que se usara `function` y `$(this)` en los manejadores y verificando el funcionamiento de cada bloque en el navegador y en la consola.