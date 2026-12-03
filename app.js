const storageKey = "pantry-items";

function loadItems() {
  try {
    return JSON.parse(localStorage.getItem(storageKey) ?? "[]");
  } catch {
    return [];
  }
}

function saveItems(items) {
  localStorage.setItem(storageKey, JSON.stringify(items));
}

let items = loadItems();

const form = document.querySelector("#add-form");
const input = document.querySelector("#new-item");
const list = document.querySelector("#items");
const empty = document.querySelector("#empty");
const clear = document.querySelector("#clear");
const search = document.querySelector("#search");
const left = document.querySelector("#left");
const noMatch = document.querySelector("#no-match");

function matchesSearch(item) {
  const query = search.value.trim();
  return query === "" || item.name.includes(query);
}

function leftLabel() {
  const count = items.filter((item) => !item.done).length;
  return count === 1 ? "1 item left" : `${count} items left`;
}

function renderItem(item) {
  const li = document.createElement("li");
  li.className = item.done ? "item done" : "item";

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = item.done;
  checkbox.setAttribute("aria-label", `Got ${item.name}`);
  checkbox.addEventListener("change", () => {
    items = items.map((other) =>
      other.id === item.id ? { ...other, done: checkbox.checked } : other,
    );
    update();
  });

  const name = document.createElement("span");
  name.className = "name";
  name.textContent = item.name;

  const remove = document.createElement("button");
  remove.type = "button";
  remove.className = "remove";
  remove.textContent = "×";
  remove.setAttribute("aria-label", `Remove ${item.name}`);
  remove.addEventListener("click", () => {
    items = items.filter((other) => other.id !== item.id);
    update();
  });

  li.append(checkbox, name, remove);
  return li;
}

function render() {
  const shown = items.filter(matchesSearch);
  list.replaceChildren(...shown.map(renderItem));
  empty.hidden = items.length > 0;
  noMatch.hidden = items.length === 0 || shown.length > 0;
  clear.hidden = items.length === 0;
  left.textContent = items.length === 0 ? "" : leftLabel();
}

function update() {
  saveItems(items);
  render();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = input.value.trim();
  if (!name) return;
  items = [...items, { done: false, id: crypto.randomUUID(), name }];
  input.value = "";
  update();
});

search.addEventListener("input", render);

clear.addEventListener("click", () => {
  items = [];
  update();
});

render();
