import { escapeHTML } from './utils.js';

export function renderTasks(tasks, container, filter, search, matchCount) {
  container.innerHTML = '';

  let filtered = tasks.filter(t => {
    if (filter === 'active') return !t.done;
    if (filter === 'completed') return t.done;
    return true;
  });

  if (search) {
    const lower = search.toLowerCase();
    filtered = filtered.filter(t => t.title.toLowerCase().includes(lower));
  }

  matchCount.textContent = search
    ? `${filtered.length} match${filtered.length !== 1 ? 'es' : ''}`
    : '';

  if (!filtered.length) {
    container.innerHTML = `<li class="task-item" style="text-align:center; color:#777;">No tasks found</li>`;
    return;
  }

  for (const task of filtered) {
    const li = document.createElement('li');
    li.className = 'task-item' + (task.done ? ' done' : ' active');
    li.dataset.id = task.id;

    li.innerHTML = `
      <span>${escapeHTML(task.title)}</span>
      <div class="task-actions">
        <button class="toggle" title="Mark as done">✔️</button>
        <button class="delete" title="Delete">🗑️</button>
      </div>
    `;

    container.appendChild(li);
  }
}

export function renderCounts(tasks, matchCount) {
  const done = tasks.filter(t => t.done).length;
  const total = tasks.length;
  matchCount.textContent = `${done}/${total} completed`;
}
