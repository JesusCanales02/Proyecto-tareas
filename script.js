let pendingTasks = [];
let completedTasks = [];

// cambiar tabs
function showTab(tabId, event) {

    document.querySelectorAll('.tab-section').forEach(tab => {
        tab.classList.add('d-none');
    });

    document.getElementById(tabId).classList.remove('d-none');

    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });

    event.target.classList.add('active');
}

// AGREGAR TAREA (con título + descripción)
function addTask() {

    const title = document.getElementById('taskTitle').value.trim();
    const desc = document.getElementById('taskDesc').value.trim();

    if(title === '') return;

    pendingTasks.push({
        title,
        desc
    });

    document.getElementById('taskTitle').value = '';
    document.getElementById('taskDesc').value = '';

    renderPendingTasks();
    updateStats();
}

// mostrar pendientes
function renderPendingTasks() {

    const list = document.getElementById('pendingList');
    list.innerHTML = '';

    pendingTasks.forEach((task, index) => {

        list.innerHTML += `
        
        <li class="list-group-item d-flex justify-content-between align-items-center">

            <div>
                <strong>${task.title}</strong><br>
                <small>${task.desc}</small>
            </div>

            <button class="btn btn-success btn-sm" onclick="completeTask(${index})">
                Complete
            </button>

        </li>
        `;
    });
}

// completar tarea
function completeTask(index) {

    const completed = pendingTasks.splice(index, 1);

    completedTasks.push(completed[0]);

    renderPendingTasks();
    renderCompletedTasks();
    updateStats();

    showDashboard();
}

// mostrar completadas + botón eliminar
function renderCompletedTasks() {

    const list = document.getElementById('completedList');
    list.innerHTML = '';

    completedTasks.forEach((task, index) => {

        list.innerHTML += `
        
        <li class="list-group-item d-flex justify-content-between align-items-center">

            <span>✅ ${task.title}</span>

            <button class="btn btn-danger btn-sm" onclick="deleteCompleted(${index})">
                Eliminar
            </button>

        </li>
        `;
    });
}

// ELIMINAR COMPLETADA
function deleteCompleted(index) {

    completedTasks.splice(index, 1);

    renderCompletedTasks();
    updateStats();
}

// stats
function updateStats() {

    document.getElementById('totalTasks').textContent =
        pendingTasks.length + completedTasks.length;

    document.getElementById('completedTasks').textContent =
        completedTasks.length;

    document.getElementById('pendingTasks').textContent =
        pendingTasks.length;
}

// dashboard
function showDashboard() {

    document.querySelectorAll('.tab-section').forEach(tab => {
        tab.classList.add('d-none');
    });

    document.getElementById('dashboard').classList.remove('d-none');
}