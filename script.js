document.addEventListener("DOMContentLoaded", () => {
    loadTasks();

    document.getElementById("themeToggle").addEventListener("click", toggleTheme);
    document.getElementById("addTaskBtn").addEventListener("click", addTask);
    document.getElementById("searchBar").addEventListener("keyup", filterTasks);
});

function addTask() {
    let taskInput = document.getElementById("taskInput");
    let category = document.getElementById("category").value;
    let taskValue = taskInput.value.trim();

    if (taskValue === "") {
        alert("Please enter a task!");
        return;
    }

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.push({ text: taskValue, category: category, completed: false });
    localStorage.setItem("tasks", JSON.stringify(tasks));

    taskInput.value = "";
    loadTasks();
}

function loadTasks() {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    let taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    let total = tasks.length;
    let completedCount = tasks.filter(t => t.completed).length;
    let pendingCount = total - completedCount;

    document.getElementById("taskCounter").innerText =
        `Total: ${total} | Completed: ${completedCount} | Pending: ${pendingCount}`;

    tasks.forEach((task, index) => {
        let li = document.createElement("li");
        li.textContent = `${task.text} (${task.category})`;

        if (task.completed) li.classList.add("completed");

        li.addEventListener("click", () => toggleTask(index));

        let editBtn = document.createElement("button");
        editBtn.textContent = "✏";
        editBtn.style.marginLeft = "5px";
        editBtn.onclick = (e) => {
            e.stopPropagation();
            let newText = prompt("Edit task:", task.text);
            if (newText) {
                tasks[index].text = newText;
                localStorage.setItem("tasks", JSON.stringify(tasks));
                loadTasks();
            }
        };

        let delBtn = document.createElement("button");
        delBtn.textContent = "❌";
        delBtn.style.background = "red";
        delBtn.style.color = "white";
        delBtn.style.border = "none";
        delBtn.style.marginLeft = "5px";
        delBtn.onclick = (e) => {
            e.stopPropagation();
            deleteTask(index);
        };

        li.appendChild(editBtn);
        li.appendChild(delBtn);
        taskList.appendChild(li);
    });
}

function toggleTask(index) {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks[index].completed = !tasks[index].completed;
    localStorage.setItem("tasks", JSON.stringify(tasks));
    loadTasks();
}

function deleteTask(index) {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.splice(index, 1);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    loadTasks();
}

function toggleTheme() {
    document.body.classList.toggle("dark-mode");
}

function filterTasks() {
    let filter = document.getElementById("searchBar").value.toLowerCase();
    let li = document.querySelectorAll("#taskList li");
    li.forEach(item => {
        if (item.textContent.toLowerCase().includes(filter)) {
            item.style.display = "";
        } else {
            item.style.display = "none";
        }
    });
}
