const main = document.querySelector("main");
const page = document.body.dataset.page;
const completedKey = id => "leo-bretagne-gps-" + id + ([5, 9, 10, 11].includes(Number(id)) ? "-v2" : "");
const missionHref = id => id === 1 ? "index.html" : `mission-${String(id).padStart(2, "0")}.html`;
const normalize = value => value.trim().toLocaleLowerCase("fr").normalize("NFD")
  .replace(/[\u0300-\u036f]/g, "").replace(/[’‘]/g, "'").replace(/[.!?…]+$/u, "")
  .trim().replace(/\s+/g, " ");

function add(parent, tag, content = "", attrs = {}) {
  const element = document.createElement(tag);
  element.textContent = content;
  Object.entries(attrs).forEach(([name, value]) => element.setAttribute(name, value));
  parent.append(element);
  return element;
}

function details(parent, label) {
  const section = add(parent, "details");
  add(section, "summary", label);
  return section;
}

function shuffle(items) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index--) {
    const other = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[other]] = [shuffled[other], shuffled[index]];
  }
  return shuffled;
}

function isCompleted(id) {
  try { return localStorage.getItem(completedKey(id)) === "yes"; }
  catch { return false; }
}

function complete(id) {
  try { localStorage.setItem(completedKey(id), "yes"); }
  catch { /* QR-Arbeitsblatt bleibt der analoge Fortschrittsnachweis. */ }
}

function showPhoto(parent, photo) {
  const [file, alt, credit, url, license] = photo;
  const figure = add(parent, "figure", "", {class: "place-photo", lang: "fr"});
  add(figure, "img", "", {src: "media/" + file, alt, decoding: "async"});
  const caption = add(figure, "figcaption");
  add(caption, "a", credit, {href: url});
  const [type, version] = license.toLowerCase().split(" ");
  caption.append(" · ");
  add(caption, "a", "CC " + license, {href: "https://creativecommons.org/licenses/" + type + "/" + version + "/"});
  caption.append(" · photo redimensionnée");
}

function showText(parent, data, intro = false) {
  const article = add(parent, "article", "", {lang: "fr", class: intro ? "intro-story" : ""});
  const body = add(article, "div");
  data.text.forEach(paragraph => add(body, "p", paragraph));
  if (data.glossary?.length) {
    const words = add(body, "dl", "", {class: "glossaire", "aria-label": "Aide de vocabulaire"});
    for (const [fr, de] of data.glossary) {
      add(words, "dt", fr);
      add(words, "dd", de, {lang: "de"});
    }
  }
  if (intro) {
    const figure = add(article, "figure", "", {class: "leo-portrait"});
    const img = add(figure, "img", "", {src: "media/leo-portrait.webp", alt: "Portrait de Léo", decoding: "async"});
    img.addEventListener("error", () => { figure.hidden = true; }, {once: true});
  }
}

function showVocabularyImage(parent, file, alt) {
  const [, sheet, cell] = file.match(/vocab-(\d)-(\d)\.webp/);
  const position = Number(cell) - 1;
  const picture = add(parent, "span", "", {role: "img", class: "vocab-picture", "aria-label": alt, lang: "de"});
  picture.style.backgroundImage = 'url("media/vocab-' + sheet + '.webp")';
  picture.style.backgroundPosition = (position % 3) * 50 + "% " + Math.floor(position / 3) * 100 + "%";
}

function showVisualQuiz(parent, items, onSuccess) {
  add(parent, "p", "Wähle zu jedem Bild den passenden französischen Ausdruck.");
  const form = add(parent, "form", "", {class: "visual-quiz"});
  const cards = add(form, "div", "", {class: "vocab-grid"});
  const entries = items.map((item, index) => {
    const label = add(cards, "label", "", {class: "vocab-card"});
    showVocabularyImage(label, item.image, item.alt);
    const select = add(label, "select", "", {lang: "fr", "aria-label": "Bild " + (index + 1) + " · " + item.alt});
    add(select, "option", "— Choisir —", {value: ""});
    const options = [item.answer, ...shuffle(items.filter(x => x !== item).map(x => x.answer)).slice(0, 3)];
    shuffle(options).forEach(option => add(select, "option", option));
    return [select, item.answer];
  });
  const button = add(form, "button", "Vérifier mes réponses", {type: "submit", lang: "fr"});
  const feedback = add(form, "p", "", {role: "status", lang: "fr"});
  form.addEventListener("submit", event => {
    event.preventDefault();
    let score = 0;
    for (const [select, answer] of entries) {
      const match = select.value === answer;
      select.setAttribute("aria-invalid", String(!match));
      if (match) score++;
    }
    feedback.textContent = score + "/" + entries.length + (score === entries.length ? " · Bravo !" : " · Vérifie les images marquées.");
    if (score === entries.length) {
      onSuccess();
      button.blur();
    }
  });
}

function showImageRiddles(parent, data, onSuccess) {
  const form = add(parent, "form", "", {lang: "fr"});
  const fields = data.imageChoices.map(([question, answer], index) => {
    const field = add(form, "fieldset");
    add(field, "legend", question);
    const grid = add(field, "div", "", {class: "vocab-grid"});
    for (const [picture, alt] of shuffle(data.choices)) {
      const label = add(grid, "label", "", {class: "vocab-card"});
      showVocabularyImage(label, picture, alt);
      add(label, "input", "", {type: "radio", value: picture, name: "riddle-" + index, "aria-label": alt});
    }
    return [field, answer];
  });
  add(form, "button", "Vérifier mes réponses", {type: "submit"});
  const status = add(form, "p", "", {role: "status"});
  form.addEventListener("submit", event => {
    event.preventDefault();
    let score = 0;
    for (const [field, answer] of fields) {
      const correct = field.querySelector(":checked")?.value === answer;
      field.setAttribute("aria-invalid", String(!correct));
      if (correct) score++;
    }
    status.textContent = score + "/" + fields.length + (score === fields.length ? " · Bravo !" : " · Vérifie les énigmes marquées.");
    if (score === fields.length) onSuccess();
  });
}

function showDialogue(parent, lines, onSuccess) {
  add(parent, "p", "Bringe den Dialog in die richtige Reihenfolge. Ziehe die Zeilen an ihrem Griff oder nutze die Pfeile.");
  const list = add(parent, "ol", "", {class: "dialog-list", lang: "fr"});
  const status = add(parent, "p", "", {role: "status", lang: "fr"});
  const rows = [];
  let drag;
  function refresh() {
    rows.forEach((card, index) => {
      card.up.setAttribute("aria-disabled", String(index === 0));
      card.down.setAttribute("aria-disabled", String(index === rows.length - 1));
      list.append(card.row);
    });
  }
  function move(card, to) {
    const from = rows.indexOf(card);
    if (to < 0 || to >= rows.length || from === to) return;
    rows.splice(from, 1);
    rows.splice(to, 0, card);
    refresh();
    status.textContent = "Réplique déplacée à la position " + (to + 1) + ".";
  }
  const starting = shuffle(lines.map((line, index) => ({line, index})));
  if (starting.every((item, index) => item.index === index)) starting.push(starting.shift());
  for (const {line, index} of starting) {
    const row = add(list, "li");
    const handle = add(row, "span", "⠿", {class: "dialog-handle", "aria-hidden": "true"});
    add(row, "span", line);
    const buttons = add(row, "span", "", {class: "dialog-buttons"});
    const up = add(buttons, "button", "↑", {type: "button", "aria-label": "Monter : " + line});
    const down = add(buttons, "button", "↓", {type: "button", "aria-label": "Descendre : " + line});
    const card = {row, index, up, down};
    rows.push(card);
    up.addEventListener("click", () => { move(card, rows.indexOf(card) - 1); up.focus(); });
    down.addEventListener("click", () => { move(card, rows.indexOf(card) + 1); down.focus(); });
    handle.addEventListener("pointerdown", event => {
      if (!event.isPrimary || event.button !== 0) return;
      drag = card;
      row.classList.add("dialog-dragging");
      list.setPointerCapture(event.pointerId);
      event.preventDefault();
    });
  }
  list.addEventListener("pointermove", event => {
    if (!drag || !event.isPrimary) return;
    const target = rows.find(card => {
      const area = card.row.getBoundingClientRect();
      return event.clientY >= area.top && event.clientY <= area.bottom;
    });
    if (target && target !== drag) move(drag, rows.indexOf(target));
  });
  const stop = () => {
    if (drag) drag.row.classList.remove("dialog-dragging");
    drag = undefined;
  };
  window.addEventListener("pointerup", stop);
  window.addEventListener("pointercancel", stop);
  refresh();
  const check = add(parent, "button", "Vérifier l’ordre", {type: "button", lang: "fr"});
  check.addEventListener("click", () => {
    const correct = rows.every((card, index) => card.index === index);
    status.textContent = correct ? "Bravo ! Le dialogue est dans le bon ordre." : "Relis le dialogue. Quelle réplique répond à la précédente ?";
    if (correct) onSuccess();
  });
}

function addQuestionForm(parent, questions, onSuccess) {
  const form = add(parent, "form", "", {lang: "fr"});
  const inputs = questions.map(([question, answer, distractors], index) => {
    const label = add(form, "label", (index + 1) + ". " + question);
    const input = distractors ? add(label, "select") : add(label, "input", "", {autocomplete: "off"});
    if (distractors) {
      add(input, "option", "— Choisir —", {value: ""});
      shuffle([answer, ...distractors]).forEach(option => add(input, "option", option));
    }
    const message = add(label, "span", "", {id: "answer-" + index});
    input.setAttribute("aria-describedby", message.id);
    input.addEventListener("input", () => {
      message.textContent = "";
      input.removeAttribute("aria-invalid");
    });
    return {input, message, answers: Array.isArray(answer) ? answer : [answer]};
  });
  add(form, "button", "Vérifier mes réponses", {type: "submit"});
  const feedback = add(form, "p", "", {class: "feedback", role: "status"});
  form.addEventListener("submit", event => {
    event.preventDefault();
    let correct = 0;
    for (const {input, message, answers} of inputs) {
      const match = answers.some(answer => normalize(answer) === normalize(input.value));
      correct += Number(match);
      input.setAttribute("aria-invalid", String(!match));
      message.textContent = match ? " ✓ Correct" : " À revoir";
      message.className = match ? "correct" : "";
    }
    feedback.textContent = `${correct}/${inputs.length} · ${correct === inputs.length ? "Bravo !" : "Vérifie les réponses marquées."}`;
    if (correct === inputs.length) onSuccess();
  });
}

function showPairs(parent, pairs, onSuccess) {
  add(parent, "p", "Wähle einen Satzanfang und danach das passende Ende. Die Nummer und der Buchstabe zeigen dir, was verbunden ist.");
  const grid = add(parent, "div", "", {class: "pair-grid", lang: "fr"});
  const beginnings = add(grid, "div");
  const endings = add(grid, "div");
  add(beginnings, "h3", "Débuts");
  add(endings, "h3", "Fins");
  const connected = new Map();
  const orderedEnds = shuffle(pairs.map((_, i) => i));
  const letters = new Map(orderedEnds.map((i, index) => [i, String.fromCharCode(65 + index)]));
  let active = null;
  let graded = false;
  const starts = pairs.map(([text], index) => {
    const button = add(beginnings, "button", "", {type: "button", class: "pair-option"});
    button.addEventListener("click", () => { active = index; refresh(); });
    return {button, text};
  });
  const ends = orderedEnds.map(index => {
    const button = add(endings, "button", "", {type: "button", class: "pair-option"});
    button.addEventListener("click", () => {
      if (active === null) {
        feedback.textContent = "Wähle zuerst einen Satzanfang.";
        return;
      }
      const start = active;
      for (const [otherStart, end] of connected) if (end === index) connected.delete(otherStart);
      connected.set(start, index);
      active = null;
      graded = false;
      refresh();
      feedback.textContent = (start + 1) + " ↔ " + letters.get(index);
    });
    return {button, index};
  });
  const check = add(parent, "button", "Vérifier mes réponses", {type: "button", lang: "fr"});
  const feedback = add(parent, "p", "", {role: "status"});
  function refresh() {
    for (const [index, {button, text}] of starts.entries()) {
      const pair = connected.get(index);
      const mark = pair === undefined ? "" : " ↔ " + letters.get(pair);
      const result = graded && pair !== undefined ? pair === index ? " ✓" : " · À revoir" : "";
      button.setAttribute("aria-pressed", String(active === index));
      button.dataset.pairState = graded && pair !== undefined ? pair === index ? "correct" : "wrong" : "";
      button.textContent = (index + 1) + ". " + text + mark + result;
    }
    for (const {button, index} of ends) {
      const link = [...connected].find(([, end]) => end === index);
      button.textContent = letters.get(index) + ". " + pairs[index][1] + (link ? " ↔ " + (link[0] + 1) : "");
    }
  }
  check.addEventListener("click", () => {
    graded = true;
    refresh();
    const correct = [...connected].filter(([start, end]) => start === end).length;
    feedback.textContent = correct + "/" + pairs.length + (correct === pairs.length ? " · Bravo !" : " · Vérifie les paires et réessaie.");
    if (correct === pairs.length) onSuccess();
  });
  refresh();
}

function showStudyTables(container, tables) {
  for (const {title, heads, rows} of tables) {
    const scroll = add(container, "div", "", {class: "study-scroll", tabindex: "0", "aria-label": title, lang: "fr"});
    const table = add(scroll, "table", "", {class: "study-table"});
    add(table, "caption", title);
    const header = add(add(table, "thead"), "tr");
    heads.forEach(label => add(header, "th", label, {scope: "col"}));
    const body = add(table, "tbody");
    for (const [label, ...cells] of rows) {
      const row = add(body, "tr");
      add(row, "th", label, {scope: "row"});
      cells.forEach(value => add(row, "td", value));
    }
  }
}

function showMission(id) {
  const data = missions[id];
  add(main, "small", data.city + " · " + data.type + (data.bonus ? " ★" : ""));
  add(main, "h1", data.title, {lang: "fr"});
  showPhoto(main, data.photo);
  if (!data.logic) showText(main, data, id === 1);
  const section = add(main, "section");
  if (!data.logic) add(section, "h2", id === 1 ? "Au départ" : data.studyTables ? "1. Formen ansehen" : "À toi de jouer", {lang: data.studyTables ? "de" : "fr"});
  if (data.hint) add(details(section, "Tipp öffnen"), "p", data.hint);
  const practice = add(section, "div");
  if (data.studyTables) {
    const formList = add(section, "div", "", {class: "study-tables"});
    showStudyTables(formList, data.studyTables);
    const advance = add(section, "button", "Weiter zu den Lücken", {type: "button"});
    practice.hidden = true;
    section.append(practice);
    const heading = add(practice, "h3", "2. Complète les phrases", {lang: "fr", tabindex: "-1"});
    const review = details(practice, "Formen nochmals ansehen");
    review.append(formList.cloneNode(true));
    advance.addEventListener("click", () => { formList.hidden = true; advance.hidden = true; practice.hidden = false; heading.focus(); });
  }
  const done = () => { complete(id); result.hidden = false; };
  if (data.logic) {
    import("../logique/carnet-logique.mjs")
      .then(({mountLogic}) => mountLogic(practice, data.logic, {onSuccess: done, expectedGps: data.digit}))
      .catch(() => { add(practice, "p", "Cette énigme est indisponible.", {lang: "fr", role: "status"}); });
  } else if (data.pairs) showPairs(practice, data.pairs, done);
  else if (data.dialog) showDialogue(practice, data.dialog, done);
  else if (data.visual) showVisualQuiz(practice, data.visual, done);
  else if (data.imageChoices) showImageRiddles(practice, data, done);
  else addQuestionForm(practice, data.questions, done);
  const result = add(section, "div", "", {class: "result", role: "status"});
  result.hidden = !isCompleted(id);
  if (data.digit) add(result, "strong", "GPS-Ziffer für " + data.city + " · " + data.digit);
  else add(result, "strong", data.bonus ? "Mission bonus réussie !" : "Ton enquête peut commencer !", {lang: "fr"});
  if (data.paper) add(result, "p", data.paper);
  add(result, "a", "Zu den Stationen", {href: "missions.html"});
}

function showHub() {
  add(main, "h1", "Aventure en Bretagne", {lang: "fr"});
  add(main, "a", "Extra · Associer les 18 régions de France", {href: "../regions-france/", lang: "fr"});
  add(main, "p", "Starte in Rennes. Bearbeite die Pflichtstationen in beliebiger Reihenfolge und trage jede GPS-Ziffer beim passenden Ortsnamen auf deinem Blatt ein. Vannes liefert die letzte Ziffer.");
  const all = {...missions, 10: finale};
  for (const [heading, selection] of [
    ["Les stations", [1,2,3,4,5,6,7,8,9,10]],
    ["★ Bonus · freiwillig", [11,12,13]]
  ]) {
    add(main, "h2", heading);
    const grid = add(main, "div", "", {class: "grid"});
    for (const id of selection) {
      const data = all[id];
      const link = add(grid, "a", "", {class: id > 10 ? "tile bonus" : "tile", href: missionHref(id)});
      add(link, "strong", data.city + (data.bonus ? " ★" : ""));
      add(link, "small", data.type + (isCompleted(id) ? " · ✓ erledigt" : ""));
    }
  }
}

function showFinale() {
  add(main, "small", "Vannes · Finale · Lecture");
  add(main, "h1", finale.title, {lang: "fr"});
  showPhoto(main, finale.photo);
  showText(main, finale);
  const section = add(main, "section");
  add(section, "h2", "Compréhension écrite", {lang: "fr"});
  const result = add(section, "div", "", {class: "result", role: "status"});
  result.hidden = !isCompleted(10);
  let lastDigit;
  addQuestionForm(section, finale.questions, () => {
    complete(10);
    lastDigit.value = finale.digit;
    result.hidden = false;
  });
  section.append(result);
  add(result, "strong", "GPS-Ziffer für Vannes · " + finale.digit);
  add(result, "p", "Übertrage die Ziffern von deinem Blatt oder trage sie hier ein. Die Ortsnamen zeigen dir die Reihenfolge.");
  const gpsForm = add(result, "form");
  const values = [];
  for (const [row, ids] of [gps.north, gps.west].entries()) {
    const group = add(gpsForm, "fieldset");
    add(group, "legend", (row === 0 ? "Nord " : "West ") + "· " + gps.prefixes[row]);
    const grid = add(group, "div", "", {class: "gps-grid"});
    for (const id of ids) {
      const mission = id === 10 ? finale : missions[id];
      const label = add(grid, "label", mission.city);
      const input = add(label, "input", "", {maxlength: "1", inputmode: "numeric", pattern: "[0-9]", autocomplete: "off", required: ""});
      if (isCompleted(id)) input.value = mission.digit;
      if (id === 10) lastDigit = input;
      values.push([input, mission.digit]);
    }
  }
  add(gpsForm, "button", "GPS prüfen", {type: "submit"});
  const status = add(gpsForm, "p", "", {role: "status"});
  const map = add(result, "div");
  map.hidden = true;
  add(map, "h3", "Le trésor est dans le phare !", {lang: "fr"});
  add(map, "p", gps.answer + " · " + gps.target);
  add(map, "a", "In Google Maps ansehen", {href: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(gps.target)});
  add(map, "p", finale.gpsInstruction);
  add(map, "p", "Der Leuchtturm liegt im Meer. Ihr entdeckt ihn auf der Karte.");
  add(map, "a", "Koordinaten der französischen Seegebietsverwaltung", {href: gps.source});
  gpsForm.addEventListener("submit", event => {
    event.preventDefault();
    const okay = values.every(([input, digit]) => input.value === digit);
    status.textContent = okay ? "Der Leuchtturm ist gefunden!" : "Prüfe, ob jede Ziffer beim richtigen Ort steht.";
    map.hidden = !okay;
  });
}

if (page === "hub") showHub();
else if (page === "10") showFinale();
else showMission(Number(page));
