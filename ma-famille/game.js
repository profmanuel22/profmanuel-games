"use strict";

const families = [
  { parents: ["Marcel", "Mina"], children: ["Claire", "Alain"] },
  { parents: ["Claire", "Marc"], children: ["Tom", "Léo", "Mila"] },
  { parents: ["Claire", "David"], children: ["Noah", "Léa"] },
  { parents: ["Alain", "Sophie"], children: ["Jules", "Emma", "Hugo", "Zoé"] }
];

const recall = [
  ["Marcel", "le grand-père"], ["Mila", "la sœur"],
  ["Sophie", "la tante"], ["Marc", "le père"],
  ["Léa", "la demi-sœur"], ["Jules", "le cousin"],
  ["Alain", "l’oncle"], ["Mina", "la grand-mère"],
  ["Tom", "le frère"], ["Emma", "la cousine"],
  ["Claire", "la mère"], ["Noah", "le demi-frère"],
  ["Hugo", "le neveu", "aus Claires Sicht"], ["Zoé", "la nièce", "aus Claires Sicht"]
];

const articles = [
  ["frère", "le"], ["sœur", "la"], ["oncle", "l’"], ["tante", "la"],
  ["cousin", "le"], ["nièce", "la"], ["grand-père", "le"], ["cousine", "la"]
];
const possessives = [
  ["grand-mère", "ma"], ["grand-père", "mon"], ["parents", "mes"], ["demi-sœur", "ma"],
  ["neveux", "mes"], ["oncle", "mon"], ["cousine", "ma"], ["père", "mon"]
];
const scrambled = [
  ["RÈFRE", "le", "le frère"], ["CLONE", "l’", "l’oncle"], ["EATNT", "la", "la tante"],
  ["ÈMRE", "ma", "ma mère"], ["SŒRU", "ma", "ma sœur"], ["UVENE", "mon", "mon neveu"],
  ["PÈER", "le", "le père"], ["SICOUNE", "ma", "ma cousine"]
];
const foods = [
  ["🍎 Äpfel", "les pommes"], ["🍌 Bananen", "les bananes"],
  ["🍓 Erdbeeren", "les fraises"], ["🍦 Eis", "la glace"],
  ["🍫 Schokolade", "le chocolat"], ["🍕 Pizza", "la pizza"]
];
const preferences = [
  ["Mina", 3], ["Tom", 0], ["Léo", 5], ["Mila", 2], ["Marc", 4], ["Claire", 1]
];
const familyWordGroups = [
  ["Claire + Marc · aus Léos Sicht", "les parents"],
  ["Marcel + Mina · aus Léos Sicht", "les grands-parents"],
  ["Hugo + Zoé · aus Claires Sicht", "les neveux"],
  ["Jules + Emma · aus Léos Sicht", "les cousins"]
];
const sentenceOrder = [
  ["pommes · les · J’aime", "J’aime les pommes"],
  ["aime · bananes · Léo · les", "Léo aime les bananes"],
  ["chocolat · le · J’aime", "J’aime le chocolat"],
  ["fraises · Emma · les · aime", "Emma aime les fraises"]
];

const clues = [
  "Léos Schwester trägt ein Oberteil mit roten Streifen.",
  "Léos Mutter trägt ein gelbes Oberteil.",
  "Léos Onkel hat einen dunklen Bart.",
  "Léos Opa hat einen weißen Bart.",
  "Der Junge im blauen Oberteil sitzt auf dem Boden.",
  "Léos Oma trägt eine runde Brille."
];
const stations = [
  ["mission-1", "La famille de Léo", "Den Stammbaum anschauen und einprägen", studyTree],
  ["mission-2", "Les liens de famille", "Die Familienwörter zu den Bildern eintragen", recallTree],
  ["mission-3", "Le, la ou l’ ?", "Acht Artikel einsetzen", articleActivity],
  ["mission-4", "Mon, ma ou mes ?", "Acht Possessivbegleiter einsetzen", possessiveActivity],
  ["mission-5", "Les lettres en désordre", "Acht Familienwörter entwirren", scrambleActivity],
  ["mission-6", "Qu’est-ce que tu aimes ?", "Vorlieben am Geburtstagstisch zuordnen", aimerActivity],
  ["bonus-1", "En famille", "Mehrere Familienmitglieder zusammen benennen", groupActivity],
  ["bonus-2", "À toi de jouer !", "Aus Wortkarten Sätze mit aimer bilden", sentenceActivity]
];
const stationCount = clues.length;
const mission = document.getElementById("mission");
const nav = document.getElementById("nav");
const progress = document.getElementById("progress");
const storageKey = "profmanuel-ma-famille-v3";
const completed = new Set();
const drafts = {};
const optionPrompt = "Bitte wählen";

try {
  const prior = JSON.parse(localStorage.getItem(storageKey) || "[]");
  if (Array.isArray(prior)) {
    for (const id of prior) if (stations.some(station => station[0] === id)) completed.add(id);
  }
} catch { /* The game also works when storage is disabled. */ }

function normalizeFrench(value) {
  return value.trim().toLowerCase().replace(/œ/g, "oe").normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "").replace(/[’‘ʼ]/g, "'").replace(/[‐‑–]/g, "-")
    .replace(/\s*'\s*/g, "'").replace(/\s+/g, " ").replace(/[.!?]+$/, "").trim();
}

function normalizeRelation(value) {
  return normalizeFrench(value).replace(/^(?:le |la |les |un |une |l'|mon |ma |mes )/, "")
    .replace(/-/g, " ").replace(/\s+/g, " ");
}

function portrait(name) {
  return '<figure class="portrait' + (name === "Léo" ? ' leo' : '') + '">' +
    '<img src="portraits/' + normalizeFrench(name) + '.webp" width="160" height="160" alt="">' +
    '<figcaption lang="fr">' + name + '</figcaption></figure>';
}

function studyTree() {
  const branches = families.map(({parents, children}, index) =>
    '<div class="tree-branch' + (index === 0 ? ' tree-branch-root' : '') + '">' +
    '<div class="tree-part tree-part-parents">' + parents.map(portrait).join("") + '</div>' +
    '<div class="tree-connector" aria-hidden="true"></div>' +
    '<div class="tree-part">' + children.map(portrait).join("") + '</div></div>'
  );
  return '<p>Präge dir die Gesichter, die Namen und ihren Platz im Stammbaum ein. Achte auf Léo mit dem goldenen Rahmen. Auf der nächsten Seite siehst du die einzelnen Porträts wieder.</p>' +
    '<div class="study-layout" aria-label="Léos Stammbaum">' + branches.join("") + '</div>' +
    '<button id="ready" type="button">Ich bin bereit</button>';
}

function recallTree() {
  const cards = recall.map(([name, answer, perspective]) => {
    const prompt = "Familienwort für " + name + (perspective ? ", " + perspective : " aus Léos Sicht");
    return '<li class="recall-card">' + portrait(name) +
      (perspective ? '<span class="perspective">' + perspective + '</span>' : '') +
      '<label><span class="screen-reader">' + prompt + '</span>' +
      '<input class="field" lang="fr" type="text" data-answer="' + answer + '" data-normalizer="relation"' +
      ' placeholder="Familienwort" autocomplete="off" spellcheck="false"></label></li>';
  });
  return '<p>Wer ist wer? Schreibe zu jedem Bild das französische Familienwort. Antworte aus Léos Sicht. Bei Hugo und Zoé schaust du aus Claires Sicht.</p>' +
    '<p><button class="study-again" type="button">Stammbaum noch einmal anschauen</button></p>' +
    '<ul class="recall-grid">' + cards.join("") + '</ul>';
}

function optionsMarkup(options) {
  return '<option value="">' + optionPrompt + '</option>' + options.map(option =>
    '<option>' + option + '</option>').join("");
}

function choiceRows(items, options, left = false) {
  return '<div class="rows">' + items.map(([label, answer], i) => {
    const prompt = '<span id="prompt-' + i + '">' + label + '</span>';
    const field = '<select data-answer="' + answer + '" aria-labelledby="prompt-' + i + '">' +
      optionsMarkup(options) + '</select>';
    return '<div class="row ' + (left ? 'choice-left' : 'stacked-row') + '">' +
      (left ? field + prompt : prompt + field) + '</div>';
  }).join("") + '</div>';
}

function articleActivity() {
  return '<p>Wähle zu jedem Familienwort den passenden Artikel.</p>' +
    choiceRows(articles.map(([word, answer]) => ['<span lang="fr">' + word + '</span>', answer]), ["le", "la", "l’"], true);
}

function possessiveActivity() {
  return '<p>Ergänze links <span lang="fr">mon, ma</span> oder <span lang="fr">mes</span>.</p>' +
    choiceRows(possessives.map(([word, answer]) => ['<span lang="fr">' + word + '</span>', answer]), ["mon", "ma", "mes"], true);
}

function textRows(items, rowStyle, labelClass = "") {
  return '<div class="rows">' + items.map(([label, answer]) =>
    '<label class="row ' + rowStyle + '"><span lang="fr" class="' + labelClass + '">' + label + '</span>' +
    '<input class="field" lang="fr" type="text" data-answer="' + answer + '" placeholder="Antwort"' +
    ' autocomplete="off" spellcheck="false"></label>').join("") + '</div>';
}

function scrambleActivity() {
  return '<p>Bringe die Buchstaben in die richtige Reihenfolge. Schreib das ganze Wort mit seinem Begleiter, zum Beispiel <span lang="fr">RÈPE + le → le père</span>.</p>' +
    textRows(scrambled.map(([letters, prefix, answer]) => [
      '<strong>' + letters + '</strong> <span class="prefix">+ ' + prefix + '</span>', answer
    ]), "", "scrambled");
}

function aimerActivity() {
  const labels = foods.map(([label]) => label);
  const items = preferences.map(([name, food]) => {
    const [label, french] = foods[food];
    return ['<span lang="fr"><strong>' + name + '</strong> · « J’aime ' + french + '. »</span>', label];
  });
  return '<p>Alle erzählen, was sie gern essen. Lies ihre Sätze und wähle für jede Person das passende Essen aus.</p>' +
    '<p><span lang="fr">J’aime les poires.</span> → <span class="food" aria-hidden="true">🍐</span> Ich mag Birnen.</p>' +
    choiceRows(items, labels);
}

function groupActivity() {
  return '<p>Wie heißt die ganze Gruppe auf Französisch? Achte darauf, aus wessen Sicht du antwortest.</p>' +
    choiceRows(familyWordGroups, ["les cousins", "les parents", "les neveux", "les grands-parents"]);
}

function sentenceActivity() {
  return '<p>Setze die Wörter zu einem französischen Satz zusammen. Beispiel <span lang="fr">glace · J’aime · la → J’aime la glace.</span></p>' +
    textRows(sentenceOrder, "stacked-row");
}

function drawNav(id) {
  nav.innerHTML = '<a href="#aufgaben"' + (id === "aufgaben" ? ' aria-current="page"' : '') + '>Übersicht</a>' +
    stations.map(([slug, title], i) => {
      const isBonus = i >= stationCount;
      const label = isBonus ? "Bonus " + (i - stationCount + 1) : "Station " + (i + 1);
      const classes = [isBonus ? "bonus-link" : "", completed.has(slug) ? "done" : ""].join(" ").trim();
      return '<a href="#' + slug + '" class="' + classes + '" aria-label="' + label + ' · ' + title +
        (completed.has(slug) ? ' · erledigt' : '') + '"' + (slug === id ? ' aria-current="page"' : '') + '>' +
        (isBonus ? label : i + 1) + '</a>';
    }).join("");
  const count = stations.slice(0, stationCount).filter(station => completed.has(station[0])).length;
  progress.textContent = count + " von " + stationCount + " Stationen erledigt";
}

function overview() {
  const items = entries => entries.map(([id, title, description]) =>
    '<li><a href="#' + id + '" lang="fr">' + title + '</a><div>' + description + '</div></li>').join("");
  mission.innerHTML = '<h2 id="mission-title">Aufgabenübersicht</h2>' +
    '<ol class="station-list">' + items(stations.slice(0, stationCount)) + '</ol>' +
    '<h3>Bonusaufgaben</h3><ul class="station-list">' + items(stations.slice(stationCount)) + '</ul>';
}

function setFeedback(message, error = false) {
  const feedback = mission.querySelector(".feedback");
  feedback.textContent = message;
  feedback.classList.toggle("error", error);
}

function markComplete(index) {
  const [id] = stations[index];
  completed.add(id);
  try { localStorage.setItem(storageKey, JSON.stringify([...completed])); } catch {}
  drawNav(id);
}

function success(index) {
  markComplete(index);
  const isBonus = index >= stationCount;
  setFeedback(isBonus ? "Bonusaufgabe gelöst!" :
    (index === 0 ? "Jetzt kommen die Einzelbilder." : "Station gelöst!") +
    " Für das Arbeitsblatt: " + clues[index] + " Streiche die passende Nummer.");
  const action = mission.querySelector(".actions");
  if (!action.querySelector(".next")) {
    const next = document.createElement("a");
    next.className = "next";
    const nextStation = index === stationCount - 1 ? null : stations[index + 1];
    next.href = nextStation ? "#" + nextStation[0] : "#aufgaben";
    next.textContent = index === 0 ? "Zu den Einzelbildern" :
      nextStation ? (isBonus ? "Zur nächsten Bonusaufgabe" : "Zur nächsten Station") : "Zur Aufgabenübersicht";
    action.append(next);
  }
}

function verify(fields, index) {
  let firstMissing;
  let firstWrong;
  for (const field of fields) {
    const normalize = field.dataset.normalizer === "relation" ? normalizeRelation : normalizeFrench;
    const value = normalize(field.value);
    const incorrect = !!value && value !== normalize(field.dataset.answer);
    if (!value) firstMissing ??= field;
    if (incorrect) firstWrong ??= field;
    if (incorrect) field.setAttribute("aria-invalid", "true");
    else field.removeAttribute("aria-invalid");
  }
  if (firstMissing || firstWrong) {
    setFeedback(firstMissing ? "Fülle alle Felder aus." : "Schau dir die markierten Antworten noch einmal an.", true);
    (firstMissing ?? firstWrong).focus();
    return;
  }
  for (const field of fields) if (field.type === "text") field.value = field.dataset.answer;
  success(index);
}

function render(focusHeading = false) {
  const slug = location.hash.slice(1);
  const index = !slug ? 0 : stations.findIndex(([id]) => id === slug);
  if (index < 0) {
    // The existing printed finale QR now opens the station list.
    drawNav("aufgaben");
    overview();
  } else {
    const [id, title, , activity] = stations[index];
    drawNav(id);
    const label = index < stationCount ? "Station " + (index + 1) + " / " + stationCount : "Bonus " + (index - stationCount + 1);
    mission.innerHTML = '<p class="kicker">' + label + '</p><h2 id="mission-title" lang="fr">' + title + '</h2>' +
      (index === 0 ? activity() + '<div class="actions"></div>' :
        '<form>' + activity() + '<div class="actions"><button type="submit">Prüfen</button></div></form>') +
      '<div class="feedback" role="status" aria-live="polite"></div>';
    if (index === 0) {
      mission.querySelector("#ready").addEventListener("click", () => {
        success(index);
        mission.querySelector(".next").focus();
      });
      if (completed.has(id)) success(index);
    } else {
      const form = mission.querySelector("form");
      const fields = [...form.querySelectorAll("[data-answer]")];
      form.querySelector(".study-again")?.addEventListener("click", () => { location.hash = "mission-1"; });
      if (drafts[id]) fields.forEach((field, i) => { field.value = drafts[id][i]; });
      const remember = () => { drafts[id] = fields.map(field => field.value); };
      form.addEventListener("submit", event => {
        event.preventDefault();
        verify(fields, index);
        remember();
      });
      form.addEventListener("input", event => {
        event.target.removeAttribute("aria-invalid");
        mission.querySelector(".next")?.remove();
        setFeedback("");
        remember();
      });
    }
  }
  if (focusHeading) {
    const heading = document.getElementById("mission-title");
    heading.tabIndex = -1;
    heading.focus();
  }
}

window.addEventListener("hashchange", () => render(true));
render();
