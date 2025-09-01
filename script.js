const taskInput = document.querySelector("#newtask input");
const taskSection = document.querySelector(".tasks"); // FIXED: matches HTML

// Add task when pressing Enter
taskInput.addEventListener("keyup", (e) => {
    if (e.key === "Enter") createTask();
});

// Add task when clicking button
document.querySelector("#push").onclick = function () {
    createTask();
};

function createTask() {
    if (taskInput.value.trim().length === 0) {
        alert("The task field is blank. Enter a task name and try again");
    } else {
        // add new task
        taskSection.insertAdjacentHTML(
            "beforeend",
            `
            <div class="task">
                <label id="taskname"> 
                    <input onclick="updateTask(this)" type="checkbox" id="check-task">
                    <p>${taskInput.value}</p>
                </label>
                <div class="delete">
                    <button class="delete-btn">🗑</button>
                </div>
            </div>
            `
        );

        // Attach delete button handler
        let deleteButtons = taskSection.querySelectorAll(".delete-btn");
        deleteButtons.forEach((btn) => {
            btn.onclick = function () {
                this.closest(".task").remove();
            };
        });

        // Scroll handling
        taskSection.offsetHeight >= 300
            ? taskSection.classList.add("overflow")
            : taskSection.classList.remove("overflow");

        // Clear input
        taskInput.value = "";
    }
}

function updateTask(task) {
    let taskItem = task.parentElement.querySelector("p");
    if (task.checked) {
        taskItem.classList.add("checked");
    } else {
        taskItem.classList.remove("checked");
    }
}
