let tareas = [];


const form = document.getElementById("taskForm");
const taskIdInput = document.getElementById("taskId");
const fechaInput = document.getElementById("fecha");
const materiaInput = document.getElementById("materia");
const prioridadInput = document.getElementById("prioridad");
const tituloInput = document.getElementById("titulo");
const descripcionInput = document.getElementById("descripcion");
const tasksContainer = document.getElementById("tasksContainer");


document.addEventListener("DOMContentLoaded", () => {
    const data = localStorage.getItem("tareas");
    if (data) {
        tareas = JSON.parse(data);
        mostrarTareas();
    }
});


function guardarLocalStorage() {
    localStorage.setItem("tareas", JSON.stringify(tareas));
}


form.addEventListener("submit", function (e) {
    e.preventDefault();

    if (taskIdInput.value === "") {

        const nuevaTarea = {
            id: Date.now(),
            fecha: fechaInput.value,
            materia: materiaInput.value,
            prioridad: prioridadInput.value,
            titulo: tituloInput.value,
            descripcion: descripcionInput.value
        };
        tareas.push(nuevaTarea);
    } else {
        // EDITAR
        const id = Number(taskIdInput.value);
        const tarea = tareas.find(t => t.id === id);

        tarea.fecha = fechaInput.value;
        tarea.materia = materiaInput.value;
        tarea.prioridad = prioridadInput.value;
        tarea.titulo = tituloInput.value;
        tarea.descripcion = descripcionInput.value;
    }

    guardarLocalStorage();
    mostrarTareas();
    form.reset();
    taskIdInput.value = "";
});


function mostrarTareas() {
    tasksContainer.innerHTML = "";

    tareas.forEach(tarea => {
        const div = document.createElement("div");

        div.innerHTML = `
            <p><strong>Fecha:</strong> ${tarea.fecha}</p>
            <p><strong>Materia:</strong> ${tarea.materia}</p>
            <p><strong>Prioridad:</strong> ${tarea.prioridad}</p>
            <h3>${tarea.titulo}</h3>
            <p>${tarea.descripcion}</p>
            <button onclick="editarTarea(${tarea.id})">Editar</button>
            <button onclick="eliminarTarea(${tarea.id})">Eliminar</button>
        `;

        tasksContainer.appendChild(div);
    });
}


function editarTarea(id) {
    const tarea = tareas.find(t => t.id === id);

    taskIdInput.value = tarea.id;
    fechaInput.value = tarea.fecha;
    materiaInput.value = tarea.materia;
    prioridadInput.value = tarea.prioridad;
    tituloInput.value = tarea.titulo;
    descripcionInput.value = tarea.descripcion;
}


function eliminarTarea(id) {
    const confirmar = confirm("¿Seguro que deseas eliminar esta tarea?");
    if (!confirmar) return;

    tareas = tareas.filter(t => t.id !== id);
    guardarLocalStorage();
    mostrarTareas();
}
