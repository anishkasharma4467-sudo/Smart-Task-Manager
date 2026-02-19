let tasks = [];

function addTask(){
    let input = document.getElementById("taskInput");
    let message = document.getElementById("msg");

    if(input.value === ""){
        message.innerText = "Please enter a task!";
        return;
    }

    message.innerText = "";

    tasks.push({
        text: input.value,
        completed: false
    });

    input.value = "";
    displayTasks();
}

function displayTasks(){
    let list = document.getElementById("taskList");
    let count = document.getElementById("count");

    list.innerHTML = "";

    for(let i = 0; i < tasks.length; i++){
        let li = document.createElement("li");

        let span = document.createElement("span");
        span.innerText = tasks[i].text;

        if(tasks[i].completed){
            span.style.textDecoration = "line-through";
        }

        span.onclick = function(){
            tasks[i].completed = !tasks[i].completed;
            displayTasks();
        }

        let delBtn = document.createElement("button");
        delBtn.innerText = "Delete";
        delBtn.onclick = function(){
            tasks.splice(i,1);
            displayTasks();
        }

        li.appendChild(span);
        li.appendChild(delBtn);
        list.appendChild(li);
    }

    count.innerText = tasks.length === 0 
        ? "No tasks available" 
        : "Total Tasks: " + tasks.length;
}
