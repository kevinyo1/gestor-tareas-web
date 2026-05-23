// Cargar tareas guardadas al iniciar
window.onload = function () {
    let tareas = JSON.parse(localStorage.getItem("tareas")) || [];

    tareas.forEach(function (t) {
        crearTarea(t.texto, t.completada);
    });
};

function agregarTarea() {
    let input = document.getElementById("tareaInput");
    let texto = input.value.trim();

    if (texto === "") return;

    crearTarea(texto, false);
    guardarTareas();

    input.value = "";
}

function crearTarea(texto, completada) {
    let li = document.createElement("li");
    li.textContent = texto;

    if (completada) {
        li.classList.add("completada");
    }

    // Marcar como completada
    li.onclick = function () {
        li.classList.toggle("completada");
        guardarTareas();
    };

    // Botón eliminar
    let btnEliminar = document.createElement("button");
    btnEliminar.textContent = "X";
    btnEliminar.onclick = function (e) {
        e.stopPropagation(); // evita que se marque como completada
        li.remove();
        guardarTareas();
    };

    li.appendChild(btnEliminar);
    document.getElementById("listaTareas").appendChild(li);
}

// esto guarda todo para que no se pierda
function guardarTareas() {
    let lista = document.querySelectorAll("#listaTareas li");
    let tareas = [];

    lista.forEach(function (li) {
        tareas.push({
            texto: li.firstChild.textContent,
            completada: li.classList.contains("completada")
        });
    });

    localStorage.setItem("tareas", JSON.stringify(tareas));
}