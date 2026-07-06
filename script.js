// Grab references to the elements we need
const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskUl = document.getElementById('taskUl');

// Function to create a delete button and attach it to a task
function addDeleteButton(li) {
  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = '×';
  deleteBtn.className = 'delete-btn';

  deleteBtn.addEventListener('click', (event) => {
    event.stopPropagation(); // prevent the click from also toggling "done"
    li.remove(); // remove the <li> from the page
  });

  li.appendChild(deleteBtn);
}

// Function to make a task clickable (toggle done)
function makeTaskClickable(li) {
  li.addEventListener('click', () => {
    li.classList.toggle('done');
  });
}

// Function to add a new task
function addTask() {
  const taskText = taskInput.value.trim();

  if (taskText === '') {
    return;
  }

  const li = document.createElement('li');
  li.className = 'task';
  li.textContent = taskText;

  makeTaskClickable(li);
  addDeleteButton(li);

  taskUl.appendChild(li);
  taskInput.value = '';
}

addTaskBtn.addEventListener('click', addTask);

taskInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    addTask();
  }
});

// Apply the same behavior to the existing hardcoded tasks
const existingTasks = document.querySelectorAll('.task');
existingTasks.forEach((task) => {
  makeTaskClickable(task);
  addDeleteButton(task);
});