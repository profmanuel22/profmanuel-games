const main = document.querySelector("main");
const page = document.body.dataset.page;
const completedKey = id => "leo-bretagne-v2-" + id;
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

function showText(parent, data) {
  const article = add(parent, "article", "", {lang: "fr"});
  data.text.forEach(paragraph => add(article, "p", paragraph));
  if (data.photo) {
    const [file, alt, credit, url] = data.photo;
    const figure = add(article, "figure");
    add(figure, "img", "", {src: "media/" + file, alt, class: url ? "" : "leo", lang: "de"});
    const caption = add(figure, "figcaption");
    if (url) {
      add(caption, "a", credit.split(" · ")[0], {href: url});
      caption.append(" · ");
      add(caption, "a", "CC BY-SA 4.0", {href: "https://creativecommons.org/licenses/by-sa/4.0/"});
      caption.append(" · version redimensionnée");
    } else {
      caption.textContent = credit;
    }
  }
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

function addMemory(parent, pairs, onSuccess) {
  const grid = add(parent, "div", "", {class: "memory"});
  const status = add(parent, "p", "0 / " + pairs.length + " paires", {role: "status", lang: "fr"});
  let first = null;
  let locked = false;
  let matches = 0;
  const cards = shuffle(pairs.flatMap(([fr, de], index) => [[fr, index, "fr"], [de, index, "de"]]));
  cards.forEach(([word, pair, language], index) => {
    const button = add(grid, "button", String(index + 1), {type: "button", "aria-label": "Carte " + (index + 1)});
    const reveal = () => {
      button.textContent = word;
      button.lang = language;
      button.setAttribute("aria-label", word);
      button.className = "revealed";
    };
    const close = () => {
      button.textContent = String(index + 1);
      button.lang = "fr";
      button.setAttribute("aria-label", "Carte " + (index + 1));
      button.className = "";
    };
    button.addEventListener("click", () => {
      if (locked || first?.button === button || button.disabled) return;
      reveal();
      if (!first) { first = {button, pair, close}; return; }
      const previous = first;
      first = null;
      if (previous.pair === pair) {
        for (const card of [previous.button, button]) {
          card.disabled = true;
          card.className = "matched";
        }
        matches++;
        status.textContent = matches + " / " + pairs.length + " paires";
        if (matches === pairs.length) onSuccess();
        else grid.querySelector("button:not(:disabled)")?.focus();
      } else {
        locked = true;
        setTimeout(() => { previous.close(); close(); locked = false; }, 950);
      }
    });
  });
}

function addAudio(parent, transcript) {
  const player = add(parent, "div");
  const button = add(player, "button", "Écouter Alain", {type: "button", lang: "fr"});
  const status = add(player, "p", "", {role: "status"});
  const script = details(player, "Transkript bei Bedarf");
  add(script, "p", transcript, {lang: "fr"});
  button.addEventListener("click", () => {
    if (!window.speechSynthesis) {
      status.textContent = "Auf diesem Gerät kannst du das Transkript verwenden.";
      return;
    }
    const voice = speechSynthesis.getVoices().find(item => item.lang.toLowerCase().startsWith("fr"));
    if (!voice) {
      status.textContent = "Falls keine französische Stimme verfügbar ist, nutze das Transkript.";
    }
    speechSynthesis.cancel();
    const audio = new SpeechSynthesisUtterance(transcript);
    audio.lang = "fr-FR";
    audio.rate = .82;
    if (voice) audio.voice = voice;
    audio.onend = () => { status.textContent = ""; };
    audio.onerror = event => {
      if (!["interrupted", "canceled"].includes(event.error)) {
        status.textContent = "Die Wiedergabe ist auf diesem Gerät nicht verfügbar. Öffne das Transkript.";
      }
    };
    speechSynthesis.speak(audio);
  });
}

function showMission(id) {
  const data = missions[id];
  add(main, "small", `MISSION ${String(id).padStart(2, "0")} · ${data.city} · ${data.skill}`);
  add(main, "h1", data.title, {lang: "fr"});
  if (id === 1) add(main, "p", "Aventure en Bretagne · Le mystère du gardien disparu", {lang: "fr"});
  showText(main, data);
  const section = add(main, "section");
  add(section, "h2", id === 1 ? "Au départ" : data.forms ? "1. Formen ansehen" : "À toi de jouer", {lang: data.forms ? "de" : "fr"});
  if (data.audio) addAudio(section, data.audio);
  if (data.hint) add(details(section, "Tipp öffnen"), "p", data.hint);
  const practice = add(section, "div");
  if (data.forms) {
    const formList = add(section, "dl", "", {lang: "fr"});
    data.forms.forEach(([verb, examples]) => { add(formList, "dt", verb); add(formList, "dd", examples); });
    const advance = add(section, "button", "Weiter zu den Lücken", {type: "button"});
    practice.hidden = true;
    section.append(practice);
    const heading = add(practice, "h3", "2. Complète les phrases", {lang: "fr", tabindex: "-1"});
    const review = details(practice, "Formen nochmals ansehen");
    review.append(formList.cloneNode(true));
    advance.addEventListener("click", () => { formList.hidden = true; advance.hidden = true; practice.hidden = false; heading.focus(); });
  }
  if (data.pairs) {
    const memory = add(section, "div");
    section.append(practice);
    practice.hidden = true;
    const recall = add(practice, "h3", "Complète de mémoire", {lang: "fr", tabindex: "-1"});
    addMemory(memory, data.pairs, () => { practice.hidden = false; recall.focus(); });
  }
  const done = () => { complete(id); result.hidden = false; };
  addQuestionForm(practice, data.questions, done);
  const result = add(section, "div", "", {class: "result", role: "status"});
  result.hidden = !isCompleted(id);
  if (data.clue) add(result, "strong", `Mot-indice ${String(id).padStart(2, "0")} : ${data.clue}`, {lang: "fr"});
  else add(result, "strong", data.bonus ? "Mission bonus réussie !" : "Ton enquête peut commencer !", {lang: "fr"});
  if (data.paper) add(result, "p", data.paper);
  add(result, "a", "Zu den Stationen", {href: "missions.html"});
}

function showHub() {
  add(main, "h1", "Aventure en Bretagne", {lang: "fr"});
  add(main, "p", "Beginne in Rennes. Löse die acht Pflichtstationen in beliebiger Reihenfolge und notiere die Hinweiswörter bei der jeweiligen Nummer auf deinem Blatt. Zum Schluss geht es nach Vannes.");
  const tiles = [[1, "Start", "Introduction"], [2, "Saint-Malo", "Lesen"], [3, "Cap Fréhel", "Chunks"], [4, "Côte de Granit Rose", "Memory & Schreiben"], [5, "Brest", "Hörverstehen"], [6, "Pointe du Raz", "Passé composé"], [7, "Quimper", "Présent"], [8, "Brocéliande", "Lesen & Belegen"], [9, "Carnac", "Logik"], [10, "Vannes", "Finale"], [11, "Dinan", "Chunks"], [12, "Concarneau", "Grammatik"], [13, "Belle-Île", "Rätsel"]];
  for (const [heading, locations] of [["Les stations", tiles.slice(0, 10)], ["Bonus · freiwillig", tiles.slice(10)]]) {
    add(main, "h2", heading);
    const grid = add(main, "div", "", {class: "grid"});
    for (const [id, city, skill] of locations) {
      const link = add(grid, "a", "", {class: id > 10 ? "tile bonus" : "tile", href: missionHref(id)});
      add(link, "strong", `${String(id).padStart(2, "0")} · ${city === "Start" ? "Rennes" : city}`);
      add(link, "small", skill + (isCompleted(id) ? " · ✓ erledigt" : ""));
    }
  }
}

function showFinale() {
  add(main, "small", "MISSION 10 · VANNES · " + finale.skill);
  add(main, "h1", finale.title, {lang: "fr"});
  const gate = add(main, "section");
  add(gate, "p", "Setze die acht Wörter aus den Stationen 02–09 in Nummernreihenfolge zusammen. Auf dem Arbeitsblatt kannst du den Text und die Schreibaufgabe ebenfalls bearbeiten.");
  const form = add(gate, "form");
  const label = add(form, "label", "Deine geheime Nachricht");
  const code = add(label, "input", "", {autocomplete: "off"});
  add(form, "button", "Ouvrir l’enveloppe", {type: "submit", lang: "fr"});
  const status = add(form, "p", "", {role: "status"});
  const content = add(main, "div");
  content.hidden = true;
  const heading = add(content, "h2", "La lettre de Gabriel", {lang: "fr", tabindex: "-1"});
  showText(content, finale);
  const section = add(content, "section");
  add(details(section, "Wortschatzhilfe"), "p", finale.hint);
  const writing = add(section, "div", "", {class: "writing", lang: "fr"});
  writing.hidden = true;
  const practice = add(section, "div");
  addQuestionForm(practice, finale.questions, () => { writing.hidden = false; });
  section.append(writing);
  add(writing, "h3", "Ta page de carnet");
  add(writing, "p", finale.writing);
  const finish = add(writing, "button", "J’ai rédigé mon texte", {type: "button"});
  const done = add(writing, "p", "", {role: "status"});
  finish.addEventListener("click", () => { complete(10); done.textContent = "Enquête terminée ! Compare ton texte avec ton partenaire."; });
  form.addEventListener("submit", event => {
    event.preventDefault();
    const sentence = Object.values(missions).filter(mission => mission.clue).map(mission => mission.clue).join(" ");
    if (normalize(code.value) !== normalize(sentence)) {
      status.textContent = "Prüfe, ob du alle acht Wörter in der richtigen Reihenfolge hast.";
      return;
    }
    gate.hidden = true;
    content.hidden = false;
    heading.focus();
  });
}

if (page === "hub") showHub();
else if (page === "10") showFinale();
else showMission(Number(page));
