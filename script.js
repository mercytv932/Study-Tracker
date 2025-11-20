//accessing the html elements first before writing them in JS

const addTask = document.querySelector("#addTask");
const clearAll = document.querySelector("#clearAll");
const taskList = document.querySelector(".task-list");

const subjectInput = document.querySelector(".subject");
const assignmentInput = document.querySelector(".assignment");
const dueDateInput = document.querySelector(".due-date");

//Tasks stay saved even after windows are refreshed

window.addEventListener("load", ()=>{
  const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
  savedTasks.forEach (task=>createTaskItem(task));
});


//click the add-task button, and this code is triggered, adds the task to the page

addTask.addEventListener("click", ()=>{
  const subject = subjectInput.value.trim();
  const assignment = assignmentInput.value.trim();
  const dueDate = dueDateInput.value;

  if(!subject || !assignment || !dueDate) return;

  const task = {subject, assignment, dueDate};
  createTaskItem(task);

  const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
  savedTasks.push(task);
  localStorage.setItem("tasks", JSON.stringify(savedTasks));

  subjectInput.value = "";
  assignmentInput.value = "";
  dueDateInput.value = "";
});


//all the assignmnets cleared/deleted when clear-button is clicked
clearAll.addEventListener("click", ()=>{
taskList.innerHTML = "";
localStorage.removeItem("tasks");
});




function createTaskItem(task){
  const li = document.createElement("li");

li.innerHTML = `<strong> ${task.subject}</strong> - ${task.assignment}
<br>
<small> Due: ${task.dueDate} </small>
`;

const deleteBtn = document.createElement("button");
deleteBtn.textContent = "❌";
deleteBtn.addEventListener("click", ()=>{
  li.remove();

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

tasks = tasks.filter (t => !(
t.subject === task.subject &&
t.assignment === task.assignment &&
t.dueDate === task.dueDate
));

localStorage.setItem("tasks", JSON.stringify(tasks));
});

li.appendChild(deleteBtn);
taskList.appendChild(li);

}
