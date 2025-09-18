const formularioTareas = document.getElementById('taskForm');

formularioTareas.addEventListener('submit', function (event) {
    event.preventDefault();

    const tarea = document.getElementById('taskInput').value;
    const descripcion = document.getElementById('AreaInput').value;
    const today = new Date();
    const fecha = today.getFullYear() + "-" + (today.getMonth() + 1) + "-" + today.getDate();

    const task = {
        tarea,
        descripcion,
        fecha,
    };
    saveTask(task);
    addTask(task);
});

function saveTask(object_task) {
    const tareasGuardadas = JSON.parse(localStorage.getItem('tareas')) || [];
    tareasGuardadas.push(object_task);
    localStorage.setItem('tareas', JSON.stringify(tareasGuardadas));
    document.getElementById('taskInput').value = "";
    document.getElementById('AreaInput').value = "";
}


function addDeleteBtn() {
    const deleteBtn = document.createElement('button');

    deleteBtn.textContent = 'X';
    deleteBtn.className = 'delete-btn';

    deleteBtn.addEventListener('click', function () {
        const tareaDiv = this.closest('.tarea');
        if (!tareaDiv) return;

        tareaDiv.remove();
        updateTasksInLocalStorage();
    });
    return deleteBtn;
}


function addEditBtn() {
    const editBtn = document.createElement('button');

    editBtn.textContent = "✏️"
    editBtn.className = 'edit-btn';

    editBtn.addEventListener("click", function () {
        const tareaDiv = this.closest(".tarea");
        if (!tareaDiv) return;

        if (this.textContent === "✅") {

            const inputTitulo = tareaDiv.querySelector(".edit-title");
            const inputDescripcion = tareaDiv.querySelector(".edit-description");

            if (!inputTitulo || !inputDescripcion) {
                this.textContent = "✏️";
                return;
            };

            const tituloNuevo = inputTitulo.value;
            const nuevaDescripcion = inputDescripcion.value;

            const tituloElem = document.createElement("h3");
            tituloElem.textContent = tituloNuevo;

            const descripcionElem = document.createElement("p");
            descripcionElem.textContent = nuevaDescripcion;

            inputTitulo.replaceWith(tituloElem);
            inputDescripcion.replaceWith(descripcionElem);


            this.textContent = "✏️";
            updateTasksInLocalStorage();

        } else {

            const titulo = tareaDiv.querySelector("h3");
            const descripcion = tareaDiv.querySelector("p");

            if (!titulo || !descripcion) return;

            const inputTitulo = document.createElement("input");
            inputTitulo.type = "text";
            inputTitulo.value = titulo.textContent;
            inputTitulo.className = "edit-title";

            const inputDescripcion = document.createElement("textarea");
            inputDescripcion.value = descripcion.textContent;
            inputDescripcion.className = "edit-description";

            titulo.replaceWith(inputTitulo);
            descripcion.replaceWith(inputDescripcion);

            this.textContent = "✅";
        }
    });

    return editBtn;
}

function addTask(object_task) {
    const seccionTareas = document.getElementById('seccion-tareas');
    const tareaDiv = document.createElement('div');
    tareaDiv.classList.add('tarea');
    tareaDiv.innerHTML = `
        <h3>${object_task.tarea}</h3>
        <p>${object_task.descripcion}</p>
        <div class="tarea-footer">
            <span class="fecha">${object_task.fecha}</span>
            <div class="acciones"></div>
        </div>
    `;

    const editBtn = addEditBtn();
    const deleteBtn = addDeleteBtn();

    tareaDiv.querySelector('.acciones').appendChild(editBtn);
    tareaDiv.querySelector('.acciones').appendChild(deleteBtn);

    seccionTareas.appendChild(tareaDiv);
}

function loadTasks() {
    const tareasGuardadas = JSON.parse(localStorage.getItem('tareas')) || [];

    if (tareasGuardadas.length === 0) return;

    tareasGuardadas.forEach(tarea => {
        addTask(tarea);
    });
}


function updateTasksInLocalStorage() {
    const tareasDivs = document.querySelectorAll('.tarea');
    const tareasActualizadas = [];

    tareasDivs.forEach(div => {
        const titulo = div.querySelector('h3').textContent;
        const descripcion = div.querySelector('p').textContent;
        const fecha = div.querySelector('span').textContent;

        tareasActualizadas.push({ tarea: titulo, descripcion, fecha });
    });

    localStorage.setItem('tareas', JSON.stringify(tareasActualizadas));
}

window.addEventListener('load', loadTasks);