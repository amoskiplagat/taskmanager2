import { renderTasks, renderCounts } from './view.js';
import * as store from './store.js';
import { Task } from './Task.js';
import { uid } from './utils.js';

const input = document.getElementById('newTaskInput');
const addBtn = document.getElementById('addTaskBtn');
const list = document.getElementById('taskList');
const filters = document.querySelectorAll('.filter');
const searchInput = document.getElementById('searchInput');
const matchCount = document.getElementById('matchCount');
const darkToggle = document.getElementById('darkModeToggle');
const dateEl = document.getElementById('currentDate');

let currentFilter = 'all';
let tasks = store.load();

// Always dark mode
document.body.classList.add('dark');
darkToggle.textContent = '🌞';

// Display dynamic current date
function updateDate() {
  const today = new Date();
  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  dateEl.textContent = today.toLocaleDateString(undefined, options);
}
updateDate();
setInterval(updateDate, 60 * 1000);

// Initial render
renderTasks(tasks, list, currentFilter, searchInput.value, matchCount);
renderCounts(tasks, matchCount);

// Add task
addBtn.addEventListener('click', () => {
  const title = input.value.trim();
  if (!title) return;
  tasks.push(new Task(uid(), title));
  store.save(tasks);
  input.value = '';
  renderTasks(tasks, list, currentFilter, searchInput.value, matchCount);
});

// Toggle done / delete
list.addEventListener('click', e => {
  const id = e.target.closest('.task-item')?.dataset.id;
  if (!id) return;

  if (e.target.classList.contains('toggle')) {
    const task = tasks.find(t => t.id === id);
    task.toggle();
  } else if (e.target.classList.contains('delete')) {
    tasks = tasks.filter(t => t.id !== id);
  }

  store.save(tasks);
  renderTasks(tasks, list, currentFilter, searchInput.value, matchCount);
});

// Filters
filters.forEach(btn => {
  btn.addEventListener('click', () => {
    filters.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    renderTasks(tasks, list, currentFilter, searchInput.value, matchCount);
  });
});

// Search
searchInput.addEventListener('input', () => {
  renderTasks(tasks, list, currentFilter, searchInput.value, matchCount);
});

// Dark mode toggle
darkToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  const darkOn = document.body.classList.contains('dark');
  darkToggle.textContent = darkOn ? '🌞' : '🌙';
});
