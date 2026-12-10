const STORAGE_KEY = "amous-missions-v1";

const defaultMissions = [
  {
    title: "SPECIAL DELIVERY",
    description: "Pick up the packages for Amous.",
    done: false,
  },
  {
    title: "SUPPLY RUN",
    description: "Go to the Chinese grocery store and buy tofu sheets for Amous.",
    done: false,
  },
  {
    title: "COLD CASE",
    description: "Remove the garbage from the fridge.",
    done: false,
  },
  {
    title: "DIRTY BUSINESS",
    description: "Clean out the drawer underneath the fruit and throw away unwanted items.",
    done: false,
  },
];

let missions = loadMissions();
let editing = false;

const cards = document.querySelector("#cards");
const editButton = document.querySelector("#editButton");
const addButton = document.querySelector("#addButton");
const printButton = document.querySelector("#printButton");
const count = document.querySelector("#count");

function loadMissions() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || defaultMissions;
  } catch {
    return defaultMissions;
  }
}

function saveMissions() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(missions));
  } catch {
    // The board still works for the current session if storage is unavailable.
  }

  const completedCount = missions.filter((mission) => mission.done).length;
  count.textContent = `${completedCount}/${missions.length} missions completed`;
}

function render() {
  cards.replaceChildren();
  document.body.classList.toggle("editing", editing);

  missions.forEach((mission, index) => {
    const card = document.createElement("article");
    card.classList.toggle("done", mission.done);

    card.innerHTML = `
      <header>
        <div class="avatar" aria-label="Amous">🥰</div>
        <div class="heading">
          <h2></h2>
          <small>Amous will appreciate this</small>
        </div>
        <span class="heart" aria-hidden="true">♥</span>
      </header>
      <p></p>
      <label>
        <input type="checkbox">
        Complete mission
      </label>
      <div class="passed"></div>
    `;

    const title = card.querySelector("h2");
    const description = card.querySelector("p");
    const checkbox = card.querySelector("input");
    const passed = card.querySelector(".passed");

    title.textContent = mission.title;
    description.textContent = mission.description;
    checkbox.checked = mission.done;
    passed.textContent = mission.done ? "MISSION PASSED — RESPECT" : "";

    title.contentEditable = editing;
    description.contentEditable = editing;

    for (const [element, key] of [[title, "title"], [description, "description"]]) {
      element.addEventListener("input", () => {
        mission[key] = element.textContent;
        saveMissions();
      });
    }

    checkbox.addEventListener("change", () => {
      mission.done = checkbox.checked;
      render();
    });

    if (editing) {
      const removeButton = document.createElement("button");
      removeButton.type = "button";
      removeButton.textContent = "Remove";
      removeButton.addEventListener("click", () => {
        missions.splice(index, 1);
        render();
      });
      card.append(removeButton);
    }

    cards.append(card);
  });

  editButton.textContent = editing ? "Save missions" : "Edit missions";
  saveMissions();
}

editButton.addEventListener("click", () => {
  editing = !editing;
  render();
});

addButton.addEventListener("click", () => {
  missions.push({
    title: "NEW MISSION",
    description: "Enter your objective.",
    done: false,
  });
  editing = true;
  render();
});

printButton.addEventListener("click", () => {
  window.print();
});

render();
