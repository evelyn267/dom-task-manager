const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');
const counter = document.querySelector('.counter');

function updateCounter() {
  counter.textContent = `Total tasks: ${taskList.children.length}`;
}

addTaskBtn.addEventListener('click', () => {
  const taskText = taskInput.value.trim();

  if (taskText === "") {
    alert("Task cannot be empty");
    return;
  }


  const li = document.createElement('li');

  const span = document.createElement('span');
  span.textContent = taskText;

  span.addEventListener('click', () => {
    li.classList.toggle('completed');
  });

  const removeBtn = document.createElement('button');
  removeBtn.textContent = "Remove";
  removeBtn.classList.add('remove-btn');
  removeBtn.addEventListener('click', () => {
    taskList.removeChild(li);
    updateCounter();
  });

  li.appendChild(span);
  li.appendChild(removeBtn);
  taskList.appendChild(li);

  taskInput.value = "";

  updateCounter();
});