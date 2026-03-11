
function addTask(){

let taskInput = document.getElementById("task");

let taskText = taskInput.value;

if(taskText === ""){
alert("Please enter a task");
return;
}

let li = document.createElement("li");

li.innerHTML = `${taskText} <button class="delete">X</button>`;

document.getElementById("taskList").appendChild(li);

taskInput.value = "";

/* Mark as completed */

li.addEventListener("click",function(){

li.classList.toggle("completed");

});

/* Delete task */

li.querySelector(".delete").addEventListener("click",function(e){

e.stopPropagation();

li.remove();

});

}