const root = document.querySelector("#region-game");
const namespace = "http://www.w3.org/2000/svg";
const metro = regionData.filter(region => region.pin).sort((a,b) => a.pin[1] - b.pin[1]);
const islands = regionData.filter(region => !region.pin).sort((a,b) => Number(a.id) - Number(b.id));
const sequence = [...metro, ...islands];
const answers = new Map();
const checked = new Set();
const markers = new Map();
const outlines = new Map();
let active = metro[0];

function add(parent, tag, label = "", attrs = {}) {
  const node = document.createElement(tag);
  node.textContent = label;
  for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
  parent.append(node);
  return node;
}

function drawing(parent, viewBox) {
  const svg = document.createElementNS(namespace, "svg");
  svg.setAttribute("viewBox", viewBox);
  svg.setAttribute("aria-hidden", "true");
  parent.append(svg);
  return svg;
}

function outline(svg, region) {
  const path = document.createElementNS(namespace, "path");
  path.setAttribute("d", region.path);
  path.setAttribute("fill-rule", "evenodd");
  svg.append(path);
  outlines.set(region.id, path);
}

const surface = add(root, "section", "", {class:"region-surface"});
add(surface, "h2", "France métropolitaine");
const map = add(surface, "div", "", {class:"region-map"});
const svg = drawing(map, "0 0 690 705");
metro.forEach(region => outline(svg, region));
function chooseButton(parent, region, text) {
  const button = add(parent, "button", text, {type:"button", "aria-pressed":"false"});
  button.addEventListener("click", () => { selectRegion(region); picker.focus(); });
  markers.set(region.id, button);
  return button;
}
for (const [i, region] of metro.entries()) {
  const button = chooseButton(map, region, String(i + 1));
  button.className = "region-pin";
  button.style.left = `${region.pin[0] / 690 * 100}%`;
  button.style.top = `${region.pin[1] / 705 * 100}%`;
}
add(surface, "h2", "Outre-mer");
const over = add(surface, "div", "", {class:"region-insets"});
for (const [i, region] of islands.entries()) {
  const card = add(over, "div");
  outline(drawing(card, "0 0 140 108"), region);
  chooseButton(card, region, String(metro.length + i + 1));
  add(card, "small", region.clue);
}
const form = add(root, "form", "", {class:"region-form"});
const label = add(form, "label", "Région", {for:"region-picker"});
const picker = add(form, "select", "", {id:"region-picker"});
add(picker, "option", "— Choisir —", {value:""});
for (const region of regionData) add(picker, "option", region.label, {value:region.id});
add(form, "button", "Vérifier", {type:"submit"});
const status = add(form, "p", "", {role:"status"});
const progress = add(form, "p", "");
const next = add(form, "button", "Numéro suivant", {type:"button", class:"region-next"});
next.addEventListener("click", () => selectRegion(sequence[(sequence.indexOf(active) + 1) % sequence.length]));
picker.addEventListener("change", () => {
  answers.set(active.id, picker.value);
  checked.delete(active.id);
  updateStatus();
});
form.addEventListener("submit", event => {
  event.preventDefault();
  if (picker.value) checked.add(active.id);
  updateStatus(!picker.value);
});
function selectRegion(region) {
  active = region;
  label.textContent = "Région " + (sequence.indexOf(region) + 1);
  picker.value = answers.get(region.id) ?? "";
  updateStatus();
}

function updateStatus(missing = false) {
  let total = 0;
  for (const region of sequence) {
    const known = checked.has(region.id);
    const correct = known && answers.get(region.id) === region.id;
    if (correct) total++;
    const activeRegion = region === active;
    const mark = markers.get(region.id);
    mark.setAttribute("aria-pressed", String(activeRegion));
    mark.setAttribute("aria-label", `Région ${sequence.indexOf(region) + 1}${correct ? " · correcte" : ""}`);
    const appearance = correct ? "correct" : known ? "incorrect" : "";
    mark.dataset.state = appearance;
    outlines.get(region.id).setAttribute("class", [appearance, activeRegion ? "current" : ""].join(" "));
  }
  const done = checked.has(active.id);
  picker.setAttribute("aria-invalid", String(done && picker.value !== active.id));
  status.textContent = missing ? "Choisis une région." : total === 18 ? "Bravo ! Tu as placé les 18 régions." :
    !done ? "" : picker.value === active.id ? "✓ Bonne réponse !" : "À revoir. Tu peux réessayer.";
  progress.textContent = total + " / 18 régions trouvées";
}

selectRegion(active);
