let draggedTask = null;

document.querySelectorAll(".task-list").forEach(list => {

    list.addEventListener("dragover", e => {
        e.preventDefault();
    });

    list.addEventListener("drop", e => {
        if (draggedTask) {
            list.appendChild(draggedTask);
            saveBoard();
        }
    });

});

function addTask(columnId) {

    const text = prompt("Enter task");

    if (!text) return;

    const task = createTask(text);

    document.querySelector(`#${columnId} .task-list`).appendChild(task);

    saveBoard();

}

function createTask(text) {

    const task = document.createElement("div");
    task.className = "task";
    task.draggable = true;

    task.innerHTML = `
<span>${text}</span>
<button class="delete">X</button>
`;

    task.addEventListener("dragstart", () => {
        draggedTask = task;
    });

    task.querySelector(".delete").onclick = () => {
        task.remove();
        saveBoard();
    };

    return task;

}

function saveBoard() {

    const board = {};

    document.querySelectorAll(".column").forEach(column => {

        const id = column.id;

        const tasks = [];

        column.querySelectorAll(".task span").forEach(task => {
            tasks.push(task.textContent);
        });

        board[id] = tasks;

    });

    localStorage.setItem("kanbanBoard", JSON.stringify(board));

}

function loadBoard() {

    const data = JSON.parse(localStorage.getItem("kanbanBoard"));

    if (!data) return;

    for (const column in data) {

        data[column].forEach(taskText => {

            const task = createTask(taskText);

            document.querySelector(`#${column} .task-list`).appendChild(task);

        });

    }

}

loadBoard();