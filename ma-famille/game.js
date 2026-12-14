"use strict";

const family = {
  people: ["Marcel", "Mina"],
  children: [
    { people: ["Alain"], children: [{ people: ["Jules"] }, { people: ["Emma"] }] },
    {
      people: ["Claire", "Marc"],
      children: [
        { people: ["David"], children: [{ people: ["Hugo"] }, { people: ["Zoé"] }] },
        { people: ["Léo"] },
        { people: ["Tom"] },
        { people: ["Mila"] }
      ]
    },
    { people: ["Sophie"], children: [{ people: ["Noah"] }, { people: ["Léa"] }] }
  ]
};
const closeFamily = [
  ["Marcel", "le grand-père"], ["Mina", "la grand-mère"], ["Claire", "la mère"],
  ["Marc", "le père"], ["David", "le frère"], ["Tom", "le frère"], ["Mila", "la sœur"]
];
const extendedFamily = [
  ["Alain", "l’oncle"], ["Sophie", "la tante"], ["Jules", "le cousin"], ["Emma", "la cousine"],
  ["Noah", "le cousin"], ["Léa", "la cousine"], ["Hugo", "le neveu"], ["Zoé", "la nièce"]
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
  ["Hugo + Zoé · aus Léos Sicht", "les neveux"],
  ["Jules + Emma · aus Léos Sicht", "les cousins"]
];
const interviews = [
  ["Inès", "Salut, moi, c’est Inès. J’ai deux frères et j’habite à Lyon. Mon oncle habite à Paris. Le dimanche, je mange avec mes grands-parents."],
  ["Yanis", "Bonjour, je m’appelle Yanis. J’habite à Lille avec mon père et ma demi-sœur. Ma mère habite à Lyon. J’aime jouer au foot avec mon cousin."],
  ["Lina", "Salut, je m’appelle Lina. J’habite à Paris avec mes parents. J’ai une sœur et un grand frère. Mon frère a une fille. Elle s’appelle Zoé."]
];
const readingStatements = [
  ["Qui a deux frères ?", "Inès"],
  ["Qui habite avec son père et sa demi-sœur ?", "Yanis"],
  ["Qui a un oncle à Paris ?", "Inès"],
  ["Qui a une nièce qui s’appelle Zoé ?", "Lina"],
  ["Qui aime jouer au foot avec son cousin ?", "Yanis"],
  ["Qui habite à Paris avec ses parents ?", "Lina"],
  ["Qui mange avec ses grands-parents le dimanche ?", "Inès"],
  ["La mère de qui habite à Lyon ?", "Yanis"]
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
  ["mission-1", "La famille proche", "Großeltern, Eltern und Geschwister im Stammbaum zuordnen", () => treeActivity(closeFamily)],
  ["mission-2", "La famille élargie", "Onkel, Tante, Cousins, Neffe und Nichte zuordnen", () => treeActivity(extendedFamily)],
  ["mission-3", "Le, la ou l’ ?", "Acht Artikel einsetzen", articleActivity],
  ["mission-4", "Mon, ma ou mes ?", "Acht Possessivbegleiter einsetzen", possessiveActivity],
  ["mission-5", "Les lettres en désordre", "Acht Familienwörter entwirren", scrambleActivity],
  ["mission-6", "Qu’est-ce que tu aimes ?", "Vorlieben am Geburtstagstisch zuordnen", aimerActivity],
  ["bonus-1", "En famille", "Mehrere Familienmitglieder zusammen benennen", groupActivity],
  ["bonus-2", "Trois ados parlent de leur famille", "Drei kurze Texte lesen und Fragen zuordnen", readingActivity]
];
const stationCount = clues.length;
const discovery = document.body.hasAttribute("data-discovery");
const rewards = [
  ["claire", "Claire", "mon sac à main", "Observe l’arbre généalogique et choisis le bon mot."],
  ["marc", "Marc", "mon appareil photo", "Observe l’arbre généalogique et choisis le bon mot."],
  ["tom", "Tom", "mon ballon", "Choisis le bon article pour chaque mot."],
  ["mila", "Mila", "mon carnet", "Complète avec mon, ma ou mes."],
  ["mina", "Mina", "mon arrosoir", "Remets les lettres dans le bon ordre et écris les mots."],
  ["marcel", "Marcel", "mon vélo", "Lis les phrases et associe chaque personne à un aliment."]
];

function stationHash(index) {
  return discovery && rewards[index] ? rewards[index][0] : stations[index][0];
}
const mission = document.getElementById("mission");
const nav = document.getElementById("nav");
const progress = document.getElementById("progress");
const storageKey = discovery ? "profmanuel-ma-famille-decouverte" : "profmanuel-ma-famille-v4";
const completed = new Set();
const drafts = {};
const optionPrompt = "Bitte wählen";

try {
  const saved = localStorage.getItem(storageKey);
  const prior = JSON.parse(saved ?? (discovery ? null : localStorage.getItem("profmanuel-ma-famille-v3")) ?? "[]");
  const unchanged = ["mission-3", "mission-4", "mission-5", "mission-6"];
  if (Array.isArray(prior)) {
    for (const id of prior) if (saved !== null || unchanged.includes(id)) completed.add(id);
  }
} catch { /* The game also works when storage is disabled. */ }

function normalizeFrench(value) {
  return value.trim().toLowerCase().replace(/œ/g, "oe").normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "").replace(/[’‘ʼ]/g, "'").replace(/[‐‑–]/g, "-")
    .replace(/\s*'\s*/g, "'").replace(/\s+/g, " ").replace(/[.!?]+$/, "").trim();
}

function portrait(name, answer, choices) {
  const moi = name === "Léo" ? '<span class="moi">moi</span>' : '';
  const pick = answer ? '<select lang="fr" aria-label="Familienwort für ' + name + '" data-answer="' +
    answer + '">' + choices + '</select>' : '';
  return '<figure class="portrait' + (moi ? ' leo' : '') + (answer ? ' asked' : '') + '">' +
    '<img src="portraits/' + normalizeFrench(name) + '.webp?v=4" width="160" height="160" alt="">' +
    '<figcaption lang="fr">' + name + moi + '</figcaption>' + pick + '</figure>';
}

function treeBranch(node, answers, choices) {
  const people = node.people.map(name => portrait(name, answers.get(name), choices)).join("");
  const children = node.children ? '<ul class="tree-children">' + node.children.map(child =>
    '<li>' + treeBranch(child, answers, choices) + '</li>').join("") + '</ul>' : "";
  return '<div class="tree-branch"><div class="tree-people">' + people + '</div>' + children + '</div>';
}

function treeActivity(questions) {
  const answers = new Map(questions);
  const options = [...new Set(answers.values())].sort((a,b) => a.localeCompare(b,"fr"));
  return '<p>Du bist Léo (<span lang="fr">moi</span>). Wähle bei jedem Feld das passende französische Familienwort aus deiner Sicht.</p>' +
    '<div class="family-tree" aria-label="Léos Stammbaum">' +
    treeBranch(family, answers, optionsMarkup(options)) + '</div>';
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

function readingActivity() {
  const cards = interviews.map(([name, text]) =>
    '<article class="reading-card" lang="fr"><h3>' + name + '</h3><p>' + text + '</p></article>').join("");
  return '<p>Lies die drei Texte. Wähle für jede Frage die Person, zu der sie passt. Ein Name kann mehrmals vorkommen.</p>' +
    '<div class="reading-grid">' + cards + '</div>' +
    choiceRows(readingStatements.map(([question, answer]) => ['<span lang="fr">' + question + '</span>', answer]),
      interviews.map(([name]) => name));
}

function drawNav(id) {
  nav.innerHTML = '<a href="#aufgaben"' + (id === "aufgaben" ? ' aria-current="page"' : '') + '>Übersicht</a>' +
    stations.map(([slug, title], i) => {
      const isBonus = i >= stationCount;
      const label = isBonus ? "Bonus " + (i - stationCount + 1) : "Station " + (i + 1);
      const classes = [isBonus ? "bonus-link" : "", completed.has(slug) ? "done" : ""].join(" ").trim();
      return '<a href="#' + stationHash(i) + '" class="' + classes + '" aria-label="' + label + ' · ' + title +
        (completed.has(slug) ? ' · erledigt' : '') + '"' + (slug === id ? ' aria-current="page"' : '') + '>' +
        (isBonus ? label : i + 1) + '</a>';
    }).join("");
  const count = stations.slice(0, stationCount).filter(station => completed.has(station[0])).length;
  progress.textContent = count + " von " + stationCount + " Stationen erledigt";
}

function overview() {
  const items = entries => entries.map(([id, title, description]) =>
    '<li><a href="#' + stationHash(stations.findIndex(([slug]) => slug === id)) + '" lang="fr">' + title + '</a><div>' + description + '</div></li>').join("");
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
  if (discovery && !isBonus) {
    const [, name, object] = rewards[index];
    setFeedback(name + " · ");
    const feedback = mission.querySelector(".feedback");
    const phrase = document.createElement("strong");
    phrase.lang = "fr";
    phrase.textContent = "Mon objet préféré, c’est " + object + ".";
    feedback.append(phrase, document.createElement("br"), "Schneide das passende Bild aus und klebe es neben das Porträt.");
  } else {
    setFeedback(isBonus ? "Bonusaufgabe gelöst!" :
      "Station gelöst! Für das Arbeitsblatt: " + clues[index] + " Streiche die passende Nummer.");
  }
  const action = mission.querySelector(".actions");
  if (!action.querySelector(".next")) {
    const next = document.createElement("a");
    next.className = "next";
    const nextStation = index === stationCount - 1 ? null : stations[index + 1];
    next.href = nextStation ? "#" + stationHash(index + 1) : "#aufgaben";
    next.textContent = nextStation ? (isBonus ? "Zur nächsten Bonusaufgabe" : "Zur nächsten Station") : "Zur Aufgabenübersicht";
    action.append(next);
  }
}

function verify(fields, index) {
  let firstMissing;
  let firstWrong;
  for (const field of fields) {
    const value = normalizeFrench(field.value);
    const incorrect = !!value && value !== normalizeFrench(field.dataset.answer);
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
  const index = !slug ? 0 : stations.findIndex(([id], i) => id === slug || stationHash(i) === slug);
  if (index < 0) {
    // The existing printed finale QR now opens the station list.
    drawNav("aufgaben");
    overview();
  } else {
    const [id, title, , activity] = stations[index];
    drawNav(id);
    const label = index < stationCount ? "Station " + (index + 1) + " / " + stationCount : "Bonus " + (index - stationCount + 1);
    const instruction = discovery && rewards[index] ? '<p lang="fr">' + rewards[index][3] + '</p>' : '';
    mission.innerHTML = '<p class="kicker">' + label + '</p><h2 id="mission-title" lang="fr">' + title + '</h2>' +
      '<form>' + instruction + activity() + '<div class="actions"><button type="submit">Prüfen</button></div></form>' +
      '<div class="feedback" role="status" aria-live="polite"></div>';
    const form = mission.querySelector("form");
    const fields = [...form.querySelectorAll("[data-answer]")];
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
  if (focusHeading) {
    const heading = document.getElementById("mission-title");
    heading.tabIndex = -1;
    heading.focus();
  }
}

window.addEventListener("hashchange", () => render(true));
render();
