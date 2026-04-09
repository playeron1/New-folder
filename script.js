const state = {
  settings: {
    darkMode: true
  },
  goals: [
    { name: "Hydrate", current: 0, target: 3 },
    { name: "Read", current: 0, target: 1 },
    { name: "Workout", current: 0, target: 1 }
  ]
};
const root = document.documentElement;
const toggleInput = document.querySelector("#toggle-switch input");

function applyTheme() {
  root.classList.toggle("dark", state.settings.darkMode);
}

function toggleTheme() {
  state.settings.darkMode = toggleInput.checked;
  applyTheme();
}

// init
applyTheme();

// event
toggleInput.addEventListener("change", toggleTheme);
const container = document.getElementById("goals-container");

function renderGoals() {
  container.innerHTML = "";

  state.goals.forEach((goal, index) => {
    const percent = (goal.current / goal.target) * 100;

    const card = document.createElement("div");
    card.className = "content-card";

    card.innerHTML = `
      <div class="content-card-line">
        <p>🎯</p>
        <div class="goal-card-center">
          <p class="goal-name">${goal.name}</p>
          <p class="goal-qty">${goal.current}/${goal.target} Target</p>
        </div>
        <button data-index="${index}" class="complete-btn">🔥</button>
      </div>
      <div class="progress-bar" style="
        height: 10px;
        width: ${percent}%;
        background: green;
        border-radius: 10px;
        margin: 0px;
        padding:5px;
      "></div>
    `;

    container.appendChild(card);
  });
}
document.addEventListener("click", (e) => {
  if (e.target.classList.contains("complete-btn")) {
    const index = e.target.dataset.index;

    const goal = state.goals[index];

    if (goal.current < goal.target) {
      goal.current++;
    }

    renderGoals();
    updateStats();
  }
});
function updateStats() {
  const total = state.goals.length;
  const completed = state.goals.filter(g => g.current >= g.target).length;

  const percent = Math.floor((completed / total) * 100);

  document.querySelector(".percent-chart").innerHTML = `
    <p>${percent}%</p>
    <p>Today's Focus</p>
    <p>${completed} out of ${total} completed</p>
  `;
}
document.querySelector(".right-card button").addEventListener("click", () => {
  const name = prompt("Enter goal name:");
  const target = Number(prompt("Enter target value:"));

  if (!name || !target) return;

  state.goals.push({
    name,
    current: 0,
    target
  });

  renderGoals();
  updateStats();
});
renderGoals();
updateStats();