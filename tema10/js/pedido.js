/*
  Tarea 10 · DWEC · Christian Alvarez
  pedido.js: el MODELO del pedido, con dos patrones:
  · SINGLETON: un solo pedido para toda la página, el que devuelve Pedido.obtener();
  · OBSERVADOR: quien quiera enterarse de los cambios se suscribe, y el pedido le avisa.
  El pedido no sabe nada de la página: en este archivo no hay ni un querySelector.
  Escribe tu código donde pone TODO y, cuando termines, borra el TODO.
*/

// Modelo del pedido, para guardar las bebidas y avisa cuando hay cambios.
export class Pedido {

  // ============================================================
  // Singleton (viene hecho): pida quien lo pida, siempre el mismo pedido
  // ============================================================

  static instancia = null;                     // propiedad de la clase, no de cada pedido

  static obtener() {
    if (Pedido.instancia === null) {
      Pedido.instancia = new Pedido();         // solo la primera vez
    }
    return Pedido.instancia;
  }
  
// Inicializa las bebidas y los observadores.
  constructor() {
    this.bebidas = [];
    this.observadores = [];                    // las funciones a las que hay que avisar
  }


  // ============================================================
  // Ejercicio 3 · Observador
  // ============================================================

  suscribir(observador) {
    // Guarda la función que recibirá las actualizaciones.
    this.observadores.push(observador);
  }

  notificar() {
    // Recorrer cada observador y enviarle el pedido actual.
    this.observadores.forEach((observador) => observador(this));
  }


  // Ya están hechos: los cambios del pedido. Cada uno avisa al terminar
  anadir(bebida) {
    this.bebidas.push(bebida);
    this.notificar();
  }

  // Elimina una bebida según su posición.
  quitar(posicion) {
    this.bebidas.splice(posicion, 1);
    this.notificar();
  }

  // Vacía el pedido.
  vaciar() {
    this.bebidas = [];
    this.notificar();
  }

  // Calcula el precio total sumando todas las bebidas.
  total() {
    return this.bebidas.reduce((suma, bebida) => suma + bebida.precio(), 0);
  }
}