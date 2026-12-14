"use strict";

const main = document.querySelector("#main");

function element(tag, value = "", attrs = {}) {
  const node = document.createElement(tag);
  node.textContent = value;
  for (const [key, val] of Object.entries(attrs)) node.setAttribute(key, val);
  return node;
}

function heading(value) {
  return element("h1", value, {lang:"fr", tabindex:"-1"});
}

function topicLink(slug, text, attrs = {}) {
  return element("a", text, {href:"#" + slug, ...attrs});
}

function home() {
  const titles = heading("Les aventures de Léo");
  const intro = element("p","Sechs Wortschatzfelder für den Französischunterricht in Klasse 6.");
  const grid = element("div","",{class:"topics"});
  const family = element("section","",{class:"topic-card"});
  family.append(
    element("h2","Ma famille",{lang:"fr"}),
    element("p","Familie · Stammbaum, Familienwörter und Lieblingsgegenstände"),
    element("a","Stationen öffnen",{href:"../ma-famille/decouverte.html#aufgaben",class:"button"})
  );
  grid.append(family);
  for (const [key, topic] of Object.entries(LEO_TOPICS)) {
    const card = element("section","",{class:"topic-card"});
    card.append(element("h2",topic.title,{lang:"fr"}),element("p",topic.intro),topicLink(key,"Stationen öffnen",{class:"button"}));
    grid.append(card);
  }
  main.replaceChildren(titles,intro,grid);
}

function showVisual(row) {
  const block = element("div","",{class:"visual"});
  if (row.visual.startsWith("cut:")) {
    const id = row.visual.slice(4);
    block.append(element("img","",{src:LEO_CUTS[id],alt:row.alt}));
  } else if (row.visual.startsWith("#")) {
    const swatch = element("span","",{class:"swatch",role:"img","aria-label":row.alt});
    swatch.style.backgroundColor = row.visual;
    block.append(swatch);
  } else {
    block.append(element("span",row.visual,{role:"img","aria-label":row.alt}));
  }
  return block;
}

function shuffled(items, seed) {
  const pool = items.slice();
  for (let i=pool.length-1;i>0;i--) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const j = seed % (i+1);
    [pool[i],pool[j]]=[pool[j],pool[i]];
  }
  return pool;
}

function moveBetweenStations(slug, topic, active) {
  const nav = element("nav","",{"aria-label":"Übungen"});
  topic.stations.forEach((station,i) => {
    const order = station.bonus ? "Bonus " + (i-5) : String(i+1);
    const label = order + " · " + station.title;
    const attrs = i === active ? {"aria-current":"page",lang:"fr"} : {lang:"fr"};
    nav.append(topicLink(slug+"/"+(i+1),label,attrs));
  });
  return nav;
}

function pictureMatch(station, fields) {
  const people = element("div","",{class:"match-people"});
  const tray = element("div","",{class:"match-target match-tray"});
  const live = element("p","",{class:"match-feedback","aria-live":"polite"});
  let selected = null;

  function choose(chip) {
    if (selected) selected.setAttribute("aria-pressed","false");
    selected = chip;
    if (selected) selected.setAttribute("aria-pressed","true");
  }

  function enableDrop(zone, button, destination) {
    function place(chip) {
      if (!chip) return;
      destination.append(chip);
      chip.value = button.dataset.person;
      chip.removeAttribute("aria-invalid");
      choose(null);
      live.textContent = chip.dataset.label + " · " + (chip.value || "Bilderbank");
      chip.focus();
    }
    button.addEventListener("click",()=>place(selected));
    zone.addEventListener("dragover",event=>{
      if (selected) event.preventDefault();
    });
    zone.addEventListener("drop",event=>{
      if (!selected) return;
      event.preventDefault();
      place(selected);
    });
  }

  for (const person of station.match) {
    const card = element("section","",{class:"match-target"});
    const button = element("button",person.avatar + " " + person.name,{type:"button",class:"match-person"});
    button.dataset.person = person.name;
    const queue = element("div","",{class:"match-queue"});
    card.append(button,element("p",person.text,{lang:"fr",class:"match-speech"}),queue);
    people.append(card);
    enableDrop(card,button,queue);
  }

  const reset = element("button","Zur Bilderbank zurück",{type:"button",class:"match-reset"});
  reset.dataset.person = "";
  const bank = element("div","",{class:"match-queue"});
  tray.append(reset,bank);
  enableDrop(tray,reset,bank);

  const chips = station.rows.map(row=>{
    const chip = element("button","",{type:"button",class:"match-chip",draggable:"true","aria-label":row.alt,"aria-pressed":"false"});
    chip.value = "";
    chip.dataset.label = row.alt;
    if (row.visual === "eraser" || row.visual === "marker") {
      chip.append(element("span","",{class:"match-drawing "+row.visual,"aria-hidden":"true"}));
    } else {
      chip.append(element("span",row.visual,{"aria-hidden":"true"}));
    }
    chip.addEventListener("click",()=>{
      choose(selected === chip ? null : chip);
      live.textContent = selected ? chip.dataset.label + " ausgewählt. Wähle eine Person." : "";
    });
    chip.addEventListener("dragstart",event=>{
      choose(chip);
      event.dataTransfer.setData("text/plain",row.alt);
      event.dataTransfer.effectAllowed = "move";
    });
    chip.addEventListener("dragend",()=>choose(null));
    bank.append(chip);
    return chip;
  });
  fields.classList.add("match-layout");
  fields.append(people,tray,live);
  return chips;
}

function stationView(slug, topic, step) {
  const active = topic.stations[step];
  main.replaceChildren(
    topicLink("","Alle Wortschatzfelder"),
    heading(topic.title),
    moveBetweenStations(slug,topic,step)
  );

  const panel = element("section","",{class:"panel"});
  panel.append(element("h2",active.title,{lang:"fr"}));

  const instructions = element("div","",{class:"instructions"});
  instructions.append(element("p",active.fr,{lang:"fr"}),element("p",active.de,{class:"muted"}));
  panel.append(instructions);

  if (active.text) panel.append(element("div",active.text,{lang:"fr",class:"reading"}));
  if (active.graphic === "city") {
    const map = element("div","",{class:"map",lang:"fr","aria-label":"Plan de la ville"});
    for (const place of LEO_CITY.flat()) map.append(element("div",place));
    panel.append(map);
  }

  const form = element("form");
  const fields = element("div","",{class:"questions"});
  const selects = active.match ? pictureMatch(active,fields) : active.rows.map((row,i) => {
    const id = "answer-" + i;
    const group = element("div","",{class:"question"});
    const label = row.prompt || "Image " + (i+1);
    if (row.visual) group.append(showVisual(row));
    group.append(element("label",label,{for:id,lang:"fr"}));
    const select = element("select","",{id});
    select.append(element("option","Bitte wählen",{value:""}));
    shuffled(row.options, 1040 + step*17 + i*29 + slug.length*31).forEach(item => {
      select.append(element("option",item,{value:item,lang:"fr"}));
    });
    select.addEventListener("change",()=>select.removeAttribute("aria-invalid"));
    group.append(select);
    fields.append(group);
    return select;
  });

  const message = element("div","",{role:"status",class:"status"});
  const nextLabel = active.worksheet_hint && step === 5
    ? "Zum freiwilligen Bonus"
    : "Zur nächsten Station";
  const next = step + 1 < topic.stations.length
    ? topicLink(slug+"/"+(step+2),nextLabel,{class:"button"})
    : topicLink("","Zu den Wortschatzfeldern",{class:"button"});
  next.hidden = true;
  next.style.display = "none";
  form.addEventListener("submit",event=>{
    event.preventDefault();
    let correct = 0;
    let first = null;
    selects.forEach((select,i)=>{
      if (select.value === active.rows[i].answer) {
        correct++;
        select.removeAttribute("aria-invalid");
      } else {
        first ??= select;
        select.setAttribute("aria-invalid","true");
      }
    });
    if (first) {
      message.textContent = correct + " von " + selects.length + " richtig. Schau dir die markierten Antworten noch einmal an.";
      next.hidden = true;
      next.style.display = "none";
      first.focus();
    } else {
      message.textContent = "Bravo ! Alle Antworten sind richtig.";
      if (active.worksheet_hint) {
        const hint = element("aside","",{class:"worksheet-hint"});
        hint.append(
          element("p","Indice pour ta fiche / Hinweis fürs Arbeitsblatt"),
          element("strong",active.worksheet_hint,{lang:"fr"})
        );
        message.append(hint);
      }
      next.hidden = false;
      next.style.removeProperty("display");
    }
  });
  form.append(fields,element("button","Antworten prüfen",{type:"submit"}),message,next);
  panel.append(form);
  main.append(panel);
}

function render(focus = false) {
  const [slug,rawStep] = location.hash.slice(1).split("/");
  const topic = Object.hasOwn(LEO_TOPICS,slug) ? LEO_TOPICS[slug] : null;
  if (!topic) home();
  else {
    const candidate = Number(rawStep)-1;
    const step = Number.isInteger(candidate) && candidate >= 0 && candidate < topic.stations.length ? candidate : 0;
    stationView(slug,topic,step);
  }
  if (focus) main.querySelector("h1").focus();
}

window.addEventListener("hashchange",()=>render(true));
render();
