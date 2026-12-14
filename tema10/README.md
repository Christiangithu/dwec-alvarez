# Tarea 10 · Cafetería con patrones

**Autor:** Christian Alvarez · Desarrollo Web en Entorno Cliente (DWEC) · 2.º DAW · Curso 2026-27

Aplicación web de una cafetería organizada bajo el patrón MVC que implementa los patrones de diseño **Módulo, Factoría, Decorador, Singleton y Observador**. Para probarla, se debe abrir `index.html` a través de un servidor local (como Live Server) para que el navegador cargue correctamente los módulos ES.

## Capturas

### a) Ejercicio 1: los módulos

<img src="capturas/a-modulos.png" alt="La cafetería con mi nombre y la consola con el error de crearBebida" width="600">

Al ejecutar `crearBebida("cafe")` en la consola aparece el error `Uncaught ReferenceError: crearBebida is not defined`. Esto ocurre porque cada módulo ES (`type="module"`) tiene su propio ámbito privado y nada se declara de forma global en el objeto `window`; aunque la función se exporta desde `bebidas.js` y se importa dentro de `app.js`, la consola del navegador evalúa el código en el ámbito global, donde `crearBebida` no existe.

### b) Ejercicio 2: mi bebida y mi extra

<img src="capturas/b-especial.png" alt="La carta con mi bebida especial y mi extra, y un pedido con ellas" width="600">

Mi bebida especial (**Especial Christian**) cuesta **1,90 €**, ya que el precio base es de 1,00 € más 0,10 € por cada letra de mi primer nombre («Christian» tiene 9 letras: $1,00 + 0,90 = 1,90\text{ €}$). Al envolverla con el decorador de mi extra (**Canela**, que suma 0,30 €), el precio pasa a ser **2,20 €**.

### c) Ejercicio 3: el pedido avisa

<img src="capturas/c-firma.png" alt="El pedido después de quitar una bebida, con mi firma y el registro" width="600">

Al pulsar el botón `×` para quitar una bebida, el modelo (`pedido`) ejecuta `notificar()` y avisa a los cuatro observadores suscritos:
- **`pintarPedido`:** elimina la fila de la bebida quitada en la lista (`#lineas`), reasigna las posiciones `data-posicion` restantes y recalcula el importe en `#total`.
- **`pintarContador`:** actualiza la insignia de la cabecera (`#contador`) con el nuevo número de bebidas.
- **`anotar`:** inserta una nueva línea en la parte superior del historial (`#registro`) con la hora actual, la cantidad de bebidas y el nuevo total.
- **`firmar`:** actualiza el pie de la tarjeta (`#firma`) mostrando «Te atiende Christian» junto con el número actualizado de bebidas.

## Uso de IA

He utilizado Gemini como apoyo para revisar la redacción del archivo `README.md`. Posteriormente, he probado cada ejercicio en el navegador con Live Server y he tomado las capturas correspondientes.