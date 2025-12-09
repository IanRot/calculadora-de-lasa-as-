const TIEMPO_ESTANDAR = 40;

function calcular() {

    let capas = prompt("¿Cuántas capas tiene la lasaña?");
    let minutos = prompt("¿Cuántos minutos lleva en el horno?");

    // Validación simple
    if (capas == "" || minutos == "" || capas < 0 || minutos < 0) {
        alert("No se permiten valores vacíos o negativos.");
        return;
    }

    capas = Number(capas);
    minutos = Number(minutos);

    let tiempoPreparacion = capas * 2;
    let tiempoRestante = TIEMPO_ESTANDAR - minutos;
    let tiempoTotal = tiempoPreparacion + minutos;

    if (tiempoRestante < 0) {
        tiempoRestante = 0;
    }

    document.getElementById("resultado").innerText =
        "Tiempo restante en el horno: " + tiempoRestante +
        " minutos\nTiempo total de preparación: " + tiempoPreparacion +
        " minutos\nTiempo total de trabajo: " + tiempoTotal + " minutos";
}
