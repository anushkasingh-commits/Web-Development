function addTask() {
    let taskInput = document.getElementById("taskInput");
    let taskValue = taskInput.value.trim();

    if (taskValue === "") {
        return alert("Enter a task!");
    }

    let li = document.createElement("li");
    li.textContent = taskValue;

    li.onclick = function () {
        this.classList.toggle("completed");
    };

    let span = document.createElement("span");
    span.textContent = "x";
    span.onclick = function () {
        this.parentElement.remove();
    };

    li.appendChild(span);
    document.getElementById("taskList").appendChild(li);

    taskInput.value = "";
}
