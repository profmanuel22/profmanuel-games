import {analyzePuzzle} from "./moteur.mjs";

const icons = {pin: "⌖", clock: "◷", bag: "▣"};

function element(parent, tag, text = "", options = {}) {
  const node = document.createElement(tag);
  node.textContent = text;
  for (const [name, value] of Object.entries(options)) node.setAttribute(name, value);
  parent.append(node);
  return node;
}

function shuffled(values) {
  const order = [...values];
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

export async function mountLogic(root, configUrl, {onSuccess, expectedGps} = {}) {
  root.classList.add("logic");
  root.lang = "fr";
  const loading = element(root, "p", "Ouverture du carnet…", {role: "status"});
  try {
    const url = new URL(configUrl, window.location.href);
    const response = await fetch(url);
    if (!response.ok) throw new Error("Fichier indisponible.");
    const puzzle = await response.json();
    const analysis = analyzePuzzle(puzzle);
    if (analysis.count !== 1) throw new Error("Le nombre de solutions est différent de un.");
    if (expectedGps !== undefined && String(expectedGps) !== puzzle.gpsDigit) {
      throw new Error("Récompense GPS différente de celle du parcours.");
    }
    loading.remove();
    render(root, puzzle, url, analysis, onSuccess);
  } catch (error) {
    loading.textContent = "Cette énigme est indisponible pour le moment.";
    if (!loading.isConnected) root.replaceChildren(loading);
    console.error("Énigme logique :", error.message);
  }
}

function render(root, puzzle, url, {clues, solution}, onSuccess) {
  element(root, "h2", puzzle.title);
  element(root, "p", puzzle.intro);
  if (puzzle.glossary?.length) {
    const glossary = element(root, "dl", "", {class: "logic-glossary", "aria-label": "Aide de vocabulaire"});
    for (const [term, translation] of puzzle.glossary) {
      const row = element(glossary, "div");
      element(row, "dt", term);
      element(row, "dd", translation, {lang: "de"});
    }
  }
  element(root, "h3", "Les indices");
  const list = element(root, "ol", "", {class: "logic-clues"});
  clues.forEach(clue => element(list, "li", clue));
  if (puzzle.tip) {
    const help = element(root, "details");
    element(help, "summary", "Un coup de pouce");
    element(help, "p", puzzle.tip);
  }

  const form = element(root, "form", "", {class: "logic-form"});
  const table = element(form, "table", "", {class: "logic-table", role: "table"});
  element(table, "caption", "Le tableau des témoins");
  const top = element(element(table, "thead", "", {role: "rowgroup"}), "tr", "", {role: "row"});
  element(top, "th", "Personne", {scope: "col", role: "columnheader"});
  for (const category of puzzle.categories) {
    const header = element(top, "th", "", {scope: "col", role: "columnheader"});
    addCategoryLabel(header, category);
  }

  const rows = element(table, "tbody", "", {role: "rowgroup"});
  const cells = [];
  for (const person of puzzle.people) {
    const row = element(rows, "tr", "", {role: "row"});
    const header = element(row, "th", "", {scope: "row", role: "rowheader"});
    const profile = element(header, "span", "", {class: "logic-profile"});
    if (person.portrait?.file) {
      const src = new URL(person.portrait.file, url).href;
      if (person.portrait.col !== undefined && person.portrait.row !== undefined) {
        const portrait = element(profile, "span", "", {class: "logic-portrait logic-sprite", "aria-hidden": "true"});
        portrait.style.backgroundImage = `url(${JSON.stringify(src)})`;
        portrait.style.backgroundPosition = `${person.portrait.col * 100}% ${person.portrait.row * 100}%`;
      } else {
        element(profile, "img", "", {class: "logic-portrait", src, alt: "", width: "60", height: "60"});
      }
    }
    element(profile, "span", person.label);
    for (const category of puzzle.categories) {
      const td = element(row, "td", "", {role: "cell"});
      const label = element(td, "span", "", {class: "logic-category-mobile", "aria-hidden": "true"});
      addCategoryLabel(label, category);
      const feedbackId = `logic-${person.id}-${category.id}-status`;
      const select = element(td, "select", "", {
        "aria-label": `${person.label} · ${category.label}`,
        "aria-describedby": feedbackId
      });
      element(select, "option", "Choisir…", {value: ""});
      for (const value of shuffled(category.values)) element(select, "option", value.label, {value: value.id});
      const feedback = element(td, "span", "", {id: feedbackId, class: "logic-field-status"});
      select.addEventListener("change", () => {
        select.removeAttribute("aria-invalid");
        td.removeAttribute("data-state");
        feedback.textContent = "";
        status.textContent = "";
      });
      cells.push({td, select, feedback, answer: solution[person.id][category.id]});
    }
  }

  element(form, "button", "Vérifier", {type: "submit"});
  const status = element(form, "p", "", {role: "status", class: "logic-summary"});
  let rewarded = false;
  form.addEventListener("submit", event => {
    event.preventDefault();
    let correct = 0;
    for (const {td, select, feedback, answer} of cells) {
      const state = !select.value ? "empty" : select.value === answer ? "correct" : "incorrect";
      td.dataset.state = state;
      select.setAttribute("aria-invalid", String(state !== "correct"));
      feedback.textContent = {empty: "À compléter", incorrect: "À revoir", correct: "✓ Correct"}[state];
      if (state === "correct") correct++;
    }
    if (correct !== cells.length) {
      status.textContent = `${correct} / ${cells.length} · Relis les indices et réessaie.`;
      return;
    }
    status.textContent = (puzzle.success || "Bravo ! Tu as résolu l’énigme.") +
      (puzzle.gpsDigit !== undefined && !onSuccess ? ` Chiffre GPS : ${puzzle.gpsDigit}.` : "");
    if (!rewarded) {
      rewarded = true;
      onSuccess?.();
    }
  });
}

function addCategoryLabel(parent, category) {
  const icon = icons[category.icon];
  if (icon) element(parent, "span", icon, {class: "logic-icon", "aria-hidden": "true"});
  element(parent, "span", category.label);
}
