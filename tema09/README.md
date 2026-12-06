# Tarea 9 · Laboratorio de eventos

**Autor:** Christian Alvarez · Desarrollo Web en Entorno Cliente (DWEC) · 2.º DAW · Curso 2026-27

Esta carpeta contiene la práctica del Tema 9 sobre gestión de eventos, teclado, propagación (captura y burbujeo), delegación, expresiones regulares y cookies. Para visualizarla y probar todas sus funcionalidades (especialmente las cookies), debe abrirse en Visual Studio Code mediante **Live Server** (`Go Live`) y con las herramientas de desarrollador abiertas (`F12`) para revisar el rastro en consola.

## Capturas

### a) La página recién cargada

<img src="capturas/a-pagina.png" alt="La página recién cargada con mi nombre en la navbar" width="600">

Al cargar la aplicación por primera vez se muestra mi nombre en la barra de navegación superior, las seis tarjetas interactivas correspondientes a cada ejercicio, el tema claro activo por defecto y el ejercicio 6 indicando que todavía no hay preferencias guardadas (`document.cookie` vacío).

### b) Ejercicios 1 y 2: formas de enganchar un evento y teclado

<img src="capturas/b-ej1-ej2.png" alt="El registro de los cuatro botones y las teclas pulsadas" width="600">

- **`.onclick` frente a `addEventListener`:** Al pulsar el botón de propiedad `.onclick` solo aparece una línea («segundo manejador») porque esta propiedad almacena un único manejador y la segunda asignación sobrescribe a la primera. En cambio, `addEventListener` permite acumular múltiples escuchadores sobre el mismo elemento, ejecutándose ambos en orden. El botón «Solo una vez» utiliza `{ once: true }`, por lo que se desvincula automáticamente tras el primer clic.
- **Diferencia entre `e.key` y `e.code`:** `e.key` devuelve el carácter o valor lógico generado según la distribución del teclado y si está pulsada la tecla Mayús (por ejemplo, `"A"` o `"a"`), mientras que `e.code` identifica la tecla física pulsada en el teclado (`"KeyA"`), independientemente del idioma o de las teclas modificadoras.
- **Uso de `preventDefault()`:** En la casilla del código postal intercepta el evento `keydown` y, cuando la tecla pulsada es un carácter distinto de una cifra (`0-9`) y no se acompaña de `Ctrl`, cancela la acción por defecto del navegador evitando que el carácter llegue a escribirse en el `<input>`.

### c) Ejercicios 3 y 4: captura, burbujeo y delegación

<img src="capturas/c-ej3-ej4.png" alt="El orden de los manejadores al pulsar en interior y la lista de ideas" width="600">

- **Orden de propagación:** Al pulsar en la caja `interior` con la captura y «Parar en medio» activados, el evento desciende primero en fase de **captura** desde el exterior hacia el interior (`exterior` → `medio` → `interior`), alcanza el objetivo y comienza a subir en fase de **burbujeo** (`interior` → `medio`). Al llegar a `medio`, `e.stopPropagation()` detiene el recorrido del evento, por lo que nunca llega a ejecutarse el burbujeo de `exterior`.
- **`target` frente a `currentTarget`:** `e.target` es siempre el elemento exacto donde se originó el clic (`interior`), mientras que `e.currentTarget` cambia en cada paso para señalar al elemento que está escuchando el evento en ese momento (`exterior`, `medio` o `interior`).
- **Delegación de eventos:** En la lista de ideas (`#ideas`), las tareas nuevas creadas dinámicamente responden al tachado y al borrado sin asignarles ningún `addEventListener` individual porque hay un único manejador en el elemento padre `<ul>`. Gracias al burbujeo, los clics en los nuevos `<li>` suben hasta el `<ul>`, que localiza el elemento afectado mediante `e.target.closest("li")`.

### d) Ejercicio 5: expresiones regulares

<img src="capturas/d-ej5-regex.png" alt="Los cinco campos comprobados y el texto con los teléfonos ocultos" width="600">

- **Validación de los campos:** Se han probado los cinco campos con valores válidos (como el DNI `12345678Z`, el código postal `18220` o el correo `nombre@dominio.es`) e inválidos (por ejemplo, un teléfono empezando por `5` en lugar de `6, 7, 8 o 9`, o una matrícula con vocales o la letra `Ñ`/`Q`, que están excluidas del patrón `[BCDFGHJKLMNPRSTVWXYZ]{3}`).
- **Anclas `^` y `$`:** En JavaScript, el método `.test()` comprueba si el patrón aparece en cualquier subcadena del texto. Colocar `^` al principio y `$` al final obliga a que la cadena completa coincida con la expresión regular de principio a fin, evitando que se den por válidos textos que contengan basura antes o después del dato.
- **La bandera `g` al ocultar teléfonos:** Con la bandera global `g` (`/[6789][0-9]{8}/g`), tanto `.match()` como `.replace()` buscan y sustituyen todas las coincidencias del texto (los 3 teléfonos). Si se quita la `g`, el motor se detiene en la primera coincidencia: `.replace()` solo oculta el primer número (`612345678`) dejando visibles los demás, y `.match()` devuelve un array de un solo elemento.

### e) Ejercicio 6: preferencias en cookies

<img src="capturas/e-ej6-cookies.png" alt="La página en tema oscuro con el saludo leído de las cookies" width="600">

- **Contenido de `document.cookie`:** Al guardar las preferencias y recargar la página (servida desde Live Server), `document.cookie` devuelve una cadena con los pares clave-valor activos separados por punto y coma (`nombre=Chris; tema=oscuro`), con los caracteres especiales codificados mediante `encodeURIComponent()`.
- **Atributos utilizados:**
  - `max-age=2592000`: indica el tiempo de vida de la cookie en segundos (30 días); sin este atributo sería una cookie de sesión y se borraría al cerrar el navegador.
  - `path=/`: hace que la cookie sea accesible desde cualquier ruta del dominio.
  - `SameSite=Lax`: restringe el envío de la cookie en peticiones entre sitios distintos para proteger frente a ataques CSRF, permitiéndolo al seguir enlaces normales.
- **Borrado de cookies:** JavaScript no dispone de un método directo para eliminar cookies; para borrarlas se vuelven a escribir con el mismo nombre y el mismo `path=/`, asignándoles un valor vacío y `max-age=0` para que el navegador las considere caducadas al instante.

## Reflexión

El burbujeo es la base que hace posible la delegación de eventos: como los eventos suben por el árbol DOM desde el elemento pulsado hasta sus ancestros, basta con colocar un único escuchador en el contenedor padre para gestionar cientos de hijos o elementos creados dinámicamente, ahorrando memoria y simplificando el código. Por otro lado, validar un formulario con expresiones regulares en el navegador mejora la experiencia de usuario al dar respuesta inmediata, pero nunca es suficiente por sí solo porque cualquier usuario puede desactivar JavaScript o modificar el código desde el inspector; el servidor debe volver a validar siempre todos los datos recibidos. Finalmente, en una cookie guardaría preferencias no sensibles de interfaz (como el tema oscuro, el idioma o el consentimiento de cookies), pero nunca almacenaría contraseñas, datos personales críticos ni tokens de sesión accesibles desde JavaScript (`document.cookie`), ya que quedarían expuestos ante un ataque XSS.

## Fuentes

- [MDN Web Docs · Introducción a los eventos](https://developer.mozilla.org/es/docs/Learn_web_development/Core/Scripting/Events)
- [MDN Web Docs · Expresiones regulares en JavaScript](https://developer.mozilla.org/es/docs/Web/JavaScript/Guide/Regular_expressions)
- [MDN Web Docs · Document.cookie](https://developer.mozilla.org/es/docs/Web/API/Document/cookie)
- [Regex101 · Probador de expresiones regulares (ECMAScript)](https://regex101.com/)

## Uso de IA

- **Herramienta utilizada:** Gemini.
- **Para qué se ha utilizado:** Para resolver dudas puntualizadas durante el desarrollo de `js/app.js`  comportamiento de `document.cookie` bajo protocolo `file://` frente a Live Server, redactar explicaciones técnicas del `README.md`.
- **Qué se hizo después con su respuesta:** Se probó todo el código en el navegador con la consola abierta y Live Server activo, verificando cada caso límite en los formularios, adaptando los comentarios al estilo pedido en la plantilla y comprobando las expresiones regulares antes de realizar los commits finales.