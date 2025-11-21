const tasks = [
  { id: 1, title: "Mettre à jour le README", completed: false },
  { id: 2, title: "Corriger le bug du formulaire", completed: true },
  { id: 3, title: "Revoir les PRs en attente", completed: false },
  { id: 4, title: "Nettoyer le CSS", completed: true },
];

const tasksListEl = document.querySelector("#tasks-list");
const emptyStateEl = document.querySelector("#empty-state");

const filterAllBtn = document.querySelector("#filter-all-btn");
const filterActiveBtn = document.querySelector("#filter-active-btn");
const filterCompletedBtn = document.querySelector("#filter-completed-btn");

const FILTERS = {
  all: (task) => true,
  active: (task) => !task.completed,
  completed: (task) => task.completed,
};

const EMPTY_MESSAGES = {
  all: "Aucune tâche à afficher.",
  active: "Aucune tâche en cours.",
  completed: "Aucune tâche terminée.",
};

let currentFilterName = "all";

function updateTasksList(filterName = currentFilterName) {
  currentFilterName = filterName;

  const predicate = FILTERS[filterName] || FILTERS.all;
  const filteredTasks = tasks.filter(predicate);

  renderTasks(filteredTasks);
}

function renderTasks(filteredTasks) {
  tasksListEl.innerHTML = ""; // plus simple que removeChild dans une boucle

  if (filteredTasks.length === 0) {
    emptyStateEl.textContent = EMPTY_MESSAGES[currentFilterName];
    emptyStateEl.style.display = "block";
    return;
  }

  emptyStateEl.style.display = "none";

  filteredTasks.forEach((task) => {
    const li = document.createElement("li");
    li.className = "task-item";

    if (task.completed) {
      li.classList.add("task-completed");
    }

    li.innerHTML = `<span>${task.title}</span>`;
    tasksListEl.appendChild(li);
  });
}

filterAllBtn.addEventListener("click", () => updateTasksList("all"));
filterActiveBtn.addEventListener("click", () => updateTasksList("active"));
filterCompletedBtn.addEventListener("click", () => updateTasksList("completed"));

// affichage initial
updateTasksList();
