/*
  Tarea 9 · DWEC · Christian Alvarez
  Laboratorio de eventos.

  Cómo usar esta plantilla:
  · El HTML ya está hecho. Escribe tu código donde pone TODO y, cuando termines, borra el TODO.
  · Los eventos, con addEventListener. El atributo onclick y la propiedad .onclick solo salen
    en el ejercicio 1, para compararlos.
  · Flechas en los callbacks; declaración, function nombre() { ... }, para las funciones con nombre.
    Dentro de una flecha, this NO es el elemento: usa e.target o e.currentTarget.
  · Los resultados se pintan en la página con createElement, textContent, classList y append.
    Nada de alert().
  · Cada ejercicio deja también su rastro en la consola con console.log().
  · let y const, nunca var. Compara siempre con ===. Comillas rectas.
  · El ejercicio 6 (cookies) solo funciona con Live Server, no abriendo el archivo con doble clic.
*/

console.log("app.js cargado");


// ============================================================
// Ejercicio 1 · Tres formas de enganchar un evento
// ============================================================

// Se prepara el lugar donde se escribirán los resultados.
const registro1 = document.querySelector("#registro1");

// Ya está hecha: escribe una línea en el registro del ejercicio 1
function anotar1(forma, texto) {
  const li = document.createElement("li");
  li.classList.add("list-group-item", "py-1");
  const negrita = document.createElement("strong");
  negrita.textContent = forma;
  li.append(negrita, `: ${texto}`);
  registro1.append(li);
  console.log(`${forma}: ${texto}`);
}

// Forma 1: el atributo onclick del HTML llama a esta función. Ya está hecha: es el modelo
function formaAtributo() {
  anotar1("Atributo onclick", "mezcla HTML y JavaScript, solo se ve en código antiguo");
}

// Se prueba cómo responde el botón cuando se usa la propiedad onclick.
//       Pulsa el botón: ¿cuántas líneas salen? ¿Por qué?
const btnPropiedad = document.querySelector("#btnPropiedad");
btnPropiedad.onclick = () => anotar1("propiedad .onclick", "primer manejador");
btnPropiedad.onclick = () => anotar1("propiedad .onclick", "segundo manejador");
// Sale una linea: segundo manejador, porque .onclick guarda un único manejador y la segunda asignacion pisa la primera.

// Se prueba cómo puede tener el botón varias respuestas.
const btnListener = document.querySelector("#btnListener");
btnListener.addEventListener("click", () => anotar1("addEventListener", "primer manejador"));
btnListener.addEventListener("click", () => anotar1("addEventListener", "segundo manejador"));


// Este botón solo se puede pulsar una vez.
const btnUnaVez = document.querySelector("#btnUnaVez");
btnUnaVez.addEventListener("click", (e) => {
  console.log("target:", e.target, "| currentTarget:", e.currentTarget);
  anotar1("once: true", "este botón solo responde una vez");
  e.currentTarget.textContent = "Ya no responde";
}, { once: true });
// Si se pulsa en el icono <i>, e.target es el <i> y cambiaría solo el icono o fallaría el texto completo, e.currentTarget es siempre el <button> que escucha.


// Ya está hecha: vacía el registro (también la usa el atajo del ejercicio 2)
function limpiarRegistro1() {
  registro1.textContent = "";
}

// #limpiar1 llama a limpiarRegistro1() al pulsarlo.
document.querySelector("#limpiar1").addEventListener("click", limpiarRegistro1);

// ============================================================
// Ejercicio 2 · Teclado
// ============================================================

// Se obtienen los elementos que muestran las teclas pulsadas.
const teclas = document.querySelector("#teclas");
const tecla = document.querySelector("#tecla");
const codigo = document.querySelector("#codigo");

// Ya está hecha: enciende (verde) o apaga la etiqueta de una tecla modificadora
function marcar(etiqueta, pulsada) {
  etiqueta.classList.toggle("text-bg-success", pulsada);
  etiqueta.classList.toggle("text-bg-light", !pulsada);
}

//keydown en #teclas: escribe e.key en #tecla y e.code en #codigo, y marca #mayus, #ctrl y #alt con
//       marcar() según e.shiftKey, e.ctrlKey y e.altKey. Rastro en la consola con los dos valores.
const mayus = document.querySelector("#mayus");
const ctrl = document.querySelector("#ctrl");
const alt = document.querySelector("#alt");

// Al pulsar una tecla se actualiza la información que se muestra.
teclas.addEventListener("keydown", (e) => {
  tecla.textContent = e.key;
  codigo.textContent = e.code;
  marcar(mayus, e.shiftKey);
  marcar(ctrl, e.ctrlKey);
  marcar(alt, e.altKey);
  console.log(`Key: ${e.key}, code: ${e.code}`);
});

//keydown en #soloCifras. Si la tecla es un carácter (e.key.length === 1), no es una cifra y no se está
//       pulsando Ctrl (e.ctrlKey), se cancélala con e.preventDefault() y explica en #aviso2 qué ha pasado,
//       por ejemplo: «a» no es una cifra: no se escribe. Si no, vacía #aviso2.
//       Las teclas especiales (Backspace, Tab, las flechas) tienen nombres largos: así siguen funcionando.
const soloCifras = document.querySelector("#soloCifras");
const aviso2 = document.querySelector("#aviso2");

// Solo deja escribir números en el campo del código postal.
soloCifras.addEventListener("keydown", (e) => {
  if (e.key.length === 1 && !/^[0-9]$/.test(e.key) && !e.ctrlKey) {
    e.preventDefault();
    aviso2.textContent = `«${e.key}» no es una cifra: no se escribe.`;
    console.log(`Bloqueada tecla: ${e.key}`);
  } else {
    aviso2.textContent = "";
  }
});


// Si e.key es "Escape", limpia los registros de los ejercicios 1 y 3,
//       la casilla #teclas y las etiquetas #tecla y #codigo (vuelven a «–»).
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    limpiarRegistro1();
    registro3.textContent = "";
    teclas.value = "";
    tecla.textContent = "–";
    codigo.textContent = "–";
    marcar(mayus, false);
    marcar(ctrl, false);
    marcar(alt, false);
    console.log("Atajo Escape ejecutado");
  }
});

// ============================================================
// Ejercicio 3 · Captura y burbujeo
// ============================================================

// Se toman las cajas y los controles usados en este ejercicio.
const registro3 = document.querySelector("#registro3");
const verCaptura = document.querySelector("#verCaptura");
const pararEnMedio = document.querySelector("#pararEnMedio");
let ultimoEvento = null;

// Ya está hecha: escribe en #registro3 la fase y la caja que está escuchando (e.currentTarget).
// El MISMO objeto event viaja por las tres cajas: si llega otro, es un clic nuevo y la lista empieza de cero.
function anotar3(e, fase) {
  if (e !== ultimoEvento) {
    registro3.textContent = "";
    ultimoEvento = e;
  }
  const li = document.createElement("li");
  li.textContent = `${fase} en ${e.currentTarget.id} (target: ${e.target.id})`;
  registro3.append(li);
  console.log(` ${li.textContent}`);
}

// Las cajas muestran por dónde pasa el clic en el recorrido.
document.querySelectorAll("#exterior, #medio, #interior").forEach((caja) => {
  caja.addEventListener("click", (e) => {
    if (verCaptura.checked) {
      anotar3(e, "captura");
    }
  }, true);

  caja.addEventListener("click", (e) => {
    anotar3(e, "burbujeo");
    if (pararEnMedio.checked && e.currentTarget.id === "medio") {
      e.stopPropagation();
      registro3.lastElementChild.append(" → stopPropagation()");
    }
  });
});


// ============================================================
// Ejercicio 4 · Delegación: un solo manejador para toda la lista
// ============================================================

// Se obtienen la lista y el campo para escribir nuevas ideas.
const ideas = document.querySelector("#ideas");
const idea = document.querySelector("#idea");

// Ya está hecha: cuenta las ideas tachadas y escribe «1 de 3» en #totalIdeas
function actualizarTotal() {
  const hechas = ideas.querySelectorAll(".text-decoration-line-through").length;
  document.querySelector("#totalIdeas").textContent = `${hechas} de ${ideas.children.length}`;
}

// Crea un <li> como los del HTML (copia sus clases) con un <span class="flex-grow-1"> para el texto y un
//       <button type="button" class="btn-close" aria-label="Borrar">, y se añáde a #ideas.
function crearIdea(texto) {
  const li = document.createElement("li");
  li.classList.add("list-group-item", "d-flex", "align-items-center", "gap-2");

  const span = document.createElement("span");
  span.classList.add("flex-grow-1");
  span.textContent = texto;

  const btnBorrar = document.createElement("button");
  btnBorrar.type = "button";
  btnBorrar.classList.add("btn-close");
  btnBorrar.setAttribute("aria-label", "Borrar");

  li.append(span, btnBorrar);
  ideas.append(li);
  console.log(`Idea añadida: ${texto}`);
}

const formIdea = document.querySelector("#formIdea");

// Cuando se añade una idea se crea un nuevo elemento en la lista.
formIdea.addEventListener("submit", (e) => {
  e.preventDefault();
  const texto = idea.value.trim();

  if (texto === "") {
    idea.classList.add("is-invalid");
    return;
  }

  idea.classList.remove("is-invalid");
  crearIdea(texto);
  e.target.reset();
  actualizarTotal();
});

idea.addEventListener("input", () => {
  idea.classList.remove("is-invalid");
});

// Un solo control escucha los clics de todas las ideas.
ideas.addEventListener("click", (e) => {
  const li = e.target.closest("li");
  if (li === null) {
    return;
  }

  if (e.target.classList.contains("btn-close")) {
    console.log(`Idea borrada: ${li.querySelector("span").textContent}`);
    li.remove();
  } else {
    li.classList.toggle("text-decoration-line-through");
    li.classList.toggle("text-body-secondary");
    console.log(`Idea alternada: ${li.querySelector("span").textContent}`);
  }

  actualizarTotal();
});

actualizarTotal();


// ============================================================
// Ejercicio 5 · Comprobador con expresiones regulares
// ============================================================

// Aquí se define cómo debe escribirse cada dato.
// ^ y $: la expresión tiene que cubrir el texto entero, no solo un trozo
const REGLAS = {
  dni: /^[0-9]{8}[A-Z]$/i,                                    // ya está hecha: es el modelo
  cp: /^(0[1-9]|[1-4][0-9]|5[0-2])[0-9]{3}$/,
  // Telefono: nueve cifras
  telefono: /^[6789][0-9]{8}$/,
  // Matricula: cuatro cifras, un espacio opcional (?) y tres consonantes, sin vocales, Ñ ni Q.
  matricula: /^[0-9]{4} ?[BCDFGHJKLMNPRSTVWXYZ]{3}$/i,
  // Correo: algo, una @, algo, un punto y al menos dos letras al final ({2,}, no {2,4}).
  correo: /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i
};

const comprobador = document.querySelector("#comprobador");
const patron = document.querySelector("#patron");

// Comprueba cada campo mientras el usuario escribe.
comprobador.addEventListener("input", (e) => {
  const campo = e.target;
  const regla = REGLAS[campo.id];
  if (!regla) {
    return;
  }

  patron.textContent = String(regla);
  const valor = campo.value.trim();

  if (valor === "") {
    campo.classList.remove("is-valid", "is-invalid");
    return;
  }

  const esValido = regla.test(valor);
  campo.classList.toggle("is-valid", esValido);
  campo.classList.toggle("is-invalid", !esValido);
  console.log(`${campo.id} ("${valor}") -> ${esValido}`);
});

// ¿qué cambia?
// Si se quita la bandera g (/[6789][0-9]{8}/), el motor se detiene en la primera coincidencia:
// · replace() solo oculta el primer teléfono (612345678) y deja visibles los demás;
// · match() devuelve un array con 1 solo elemento (y datos extra de esa única coincidencia), por lo que el contador marca 1 en lugar de 3.
const btnOcultar = document.querySelector("#ocultar");
const texto5 = document.querySelector("#texto5");
const resultado5 = document.querySelector("#resultado5");
const aviso5 = document.querySelector("#aviso5");

// Busca los teléfonos del texto y los tapa al pulsar el botón.
btnOcultar.addEventListener("click", () => {
  const regexTelefonos = /[6789][0-9]{8}/g;
  const textoOriginal = texto5.value;
  const coincidencias = textoOriginal.match(regexTelefonos);
  const total = coincidencias === null ? 0 : coincidencias.length;

  resultado5.textContent = textoOriginal.replace(regexTelefonos, "*********");
  aviso5.textContent = `Teléfonos ocultados: ${total}.`;
  console.log(`Teléfonos ocultados: ${total}`);
});


// ============================================================
// Ejercicio 6 · Preferencias en cookies
// ============================================================

// Se preparan las preferencias y el tiempo que deben durar.
const TREINTA_DIAS = 60 * 60 * 24 * 30;                      // max-age va en segundos
const formPrefs = document.querySelector("#formPrefs");
const nombre6 = document.querySelector("#nombre6");

// Ya está hecha: crea o cambia UNA cookie (las demás siguen ahí). Es el modelo para escribirlas
function guardarCookie(nombre, valor) {
  document.cookie = `${nombre}=${encodeURIComponent(valor)}; max-age=${TREINTA_DIAS}; path=/; SameSite=Lax`;
}

// Busca el dato guardado dentro de las cookies.
function leerCookie(nombre) {
  const par = document.cookie
    .split("; ")
    .find((trozo) => trozo.startsWith(`${nombre}=`));

  if (par === undefined) {
    return null;
  }

  return decodeURIComponent(par.substring(nombre.length + 1));
}

// Vuelve a escribir la cookie vacía, con max-age=0 y el mismo path=/.
function borrarCookie(nombre) {
  document.cookie = `${nombre}=; max-age=0; path=/`;
}

// Ya está hecha: pone toda la página en tema claro u oscuro (el atributo data-bs-theme de Bootstrap)
function aplicarTema(tema) {
  document.documentElement.setAttribute("data-bs-theme", tema === "oscuro" ? "dark" : "light");
}

// Recupera las preferencias y las muestra en la página.
function mostrarPreferencias() {
  const nombreGuardado = leerCookie("nombre");
  const temaGuardado = leerCookie("tema");
  const temaActual = temaGuardado === "oscuro" ? "oscuro" : "claro";

  aplicarTema(temaActual);
  document.querySelector("#temaClaro").checked = (temaActual === "claro");
  document.querySelector("#temaOscuro").checked = (temaActual === "oscuro");

  nombre6.value = nombreGuardado !== null ? nombreGuardado : "";

  const saludo = document.querySelector("#saludo");
  if (nombreGuardado !== null && temaGuardado !== null) {
    saludo.textContent = `Hola, ${nombreGuardado}. Tu tema es el ${temaGuardado}.`;
  } else {
    saludo.textContent = "No hay preferencias guardadas.";
  }

  document.querySelector("#verCookies").textContent = document.cookie !== "" ? document.cookie : "(vacío)";
  console.log("Cookies actuales:", document.cookie || "(vacío)");
}

// Guarda el nombre y el tema elegidos al enviar el formulario.
formPrefs.addEventListener("submit", (e) => {
  e.preventDefault();
  const nombre = nombre6.value.trim();

  if (nombre === "") {
    nombre6.classList.add("is-invalid");
    return;
  }

  nombre6.classList.remove("is-invalid");
  const temaSeleccionado = formPrefs.querySelector("[name='tema']:checked").value;

  guardarCookie("nombre", nombre);
  guardarCookie("tema", temaSeleccionado);
  mostrarPreferencias();
});

nombre6.addEventListener("input", () => {
  nombre6.classList.remove("is-invalid");
});

// Al borrar se eliminan las preferencias y se actualiza la página.
document.querySelector("#borrarPrefs").addEventListener("click", () => {
  borrarCookie("nombre");
  borrarCookie("tema");
  formPrefs.reset();
  nombre6.classList.remove("is-invalid");
  mostrarPreferencias();
});

// Al cargar la página: lo que haya guardado de la otra vez
mostrarPreferencias();
