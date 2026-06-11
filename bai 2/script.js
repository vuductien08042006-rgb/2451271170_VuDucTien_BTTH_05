const btnAdd = document.getElementById("btnAdd");
const btnClose = document.getElementById("btnClose");
const modal = document.getElementById("modal");
const taskForm = document.getElementById("taskForm");
const taskList = document.getElementById("taskList");
const formTitle = document.getElementById("formTitle");
const message = document.getElementById("message");

const totalTasks =
document.getElementById("totalTasks");

const completedTasks =
document.getElementById("completedTasks");

const pendingTasks =
document.getElementById("pendingTasks");

let tasks = [];
let editIndex = -1;

loadTasks();

btnAdd.addEventListener("click", () => {

    formTitle.innerText =
    "Thêm Công Việc";

    modal.style.display = "block";
});

btnClose.addEventListener("click", closeForm);

window.addEventListener("click", (e) => {

    if (e.target === modal) {

        closeForm();

    }

});

taskForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const task = {

        title:
        document.getElementById("title").value,

        description:
        document.getElementById("description").value,

        deadline:
        document.getElementById("deadline").value,

        priority:
        document.getElementById("priority").value,

        completed:false
    };

    if(editIndex === -1){

        tasks.push(task);

        showMessage(
        "Thêm công việc thành công");

    }
    else{

        task.completed =
        tasks[editIndex].completed;

        tasks[editIndex] = task;

        editIndex = -1;

        showMessage(
        "Cập nhật công việc thành công");
    }

    saveTasks();

    renderTasks();

    closeForm();

});

taskList.addEventListener("click", function (e) {

    const index = e.target.dataset.index;

    if (
        e.target.classList.contains(
        "edit-btn")
    ) {

        editTask(index);

    }

    if (
        e.target.classList.contains(
        "delete-btn")
    ) {

        deleteTask(index);

    }

});

taskList.addEventListener("change", function (e) {

    const index = e.target.dataset.index;

    if (
        e.target.classList.contains(
        "status-checkbox")
    ) {

        tasks[index].completed =
        e.target.checked;

        saveTasks();

        renderTasks();
    }

});

function renderTasks() {

    taskList.innerHTML = "";

    if(tasks.length === 0){

        taskList.innerHTML =
        "<p>Chưa có công việc nào</p>";

        updateSummary();

        return;
    }

    tasks.forEach((task,index)=>{

        taskList.innerHTML += `

        <div class="
        task-card
        ${task.completed ? "completed" : ""}
        ">

            <h3>${task.title}</h3>

            <p>
                ${task.description}
            </p>

            <p>
                Hạn:
                ${task.deadline}
            </p>

            <p>
                Ưu tiên:
                ${task.priority}
            </p>

            <label>

                <input
                    type="checkbox"

                    class="status-checkbox"

                    data-index="${index}"

                    ${task.completed ?
                    "checked" : ""}>

                Hoàn thành

            </label>

            <br><br>

            <button
                class="
                btn
                btn-edit
                edit-btn"

                data-index="${index}">
                Sửa
            </button>

            <button
                class="
                btn
                btn-delete
                delete-btn"

                data-index="${index}">
                Xóa
            </button>

        </div>
        `;
    });

    updateSummary();
}

function editTask(index){

    const task = tasks[index];

    document.getElementById("title")
    .value = task.title;

    document.getElementById(
    "description")
    .value = task.description;

    document.getElementById(
    "deadline")
    .value = task.deadline;

    document.getElementById(
    "priority")
    .value = task.priority;

    editIndex = index;

    formTitle.innerText =
    "Cập Nhật Công Việc";

    modal.style.display = "block";
}

function deleteTask(index){

    const result =
    confirm(
    "Bạn có chắc muốn xóa?"
    );

    if(!result) return;

    tasks.splice(index,1);

    saveTasks();

    renderTasks();

    showMessage(
    "Xóa công việc thành công"
    );
}

function updateSummary(){

    totalTasks.innerText =
    tasks.length;

    const completed =
    tasks.filter(
    task => task.completed
    ).length;

    completedTasks.innerText =
    completed;

    pendingTasks.innerText =
    tasks.length - completed;
}

function saveTasks(){

    localStorage.setItem(
    "tasks",
    JSON.stringify(tasks)
    );
}

function loadTasks(){

    const data =
    localStorage.getItem("tasks");

    if(data){

        tasks = JSON.parse(data);

    }

    renderTasks();
}

function showMessage(text){

    message.innerText = text;

    setTimeout(()=>{

        message.innerText = "";

    },3000);
}

function closeForm(){

    modal.style.display = "none";

    taskForm.reset();

    editIndex = -1;
}