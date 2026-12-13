import {missions, vocabulary, mapsUrl} from "./donnees.mjs";
import {analyzePuzzle} from "../logique/moteur.mjs";

const main = document.querySelector("main");
const page = document.body.dataset.page;
const missionHref = ({id}) => id === 1 ? "index.html" : `mission-${String(id).padStart(2, "0")}.html`;
const storageKey = id => `leo-hauts-de-france-v1-${id}`;
const normalize = s => s.normalize("NFD").replace(/\p{Diacritic}/gu, "").trim().toUpperCase();
const remembered = id => {
  try { return localStorage.getItem(storageKey(id)) === "yes"; }
  catch { return false; }
};
function remember(id) {
  try { localStorage.setItem(storageKey(id), "yes"); }
  catch { /* La feuille permet aussi de noter le progrès. */ }
}
function add(parent, tag, content = "", attributes = {}) {
  const element = document.createElement(tag);
  element.textContent = content;
  Object.entries(attributes).forEach(([name, value]) => element.setAttribute(name, value));
  parent.append(element);
  return element;
}
function shuffle(items) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
function choose(select, options, random = true) {
  add(select, "option", "— Choisir —", {value:""});
  (random ? shuffle(options) : options).forEach(option => add(select, "option", option));
}
function checking(form, total, check, done) {
  add(form,"button","Vérifier",{type:"submit"});
  const result = add(form,"p","",{role:"status",class:"feedback"});
  form.addEventListener("submit",event => {
    event.preventDefault();
    const count = check();
    result.textContent = count === total ? "Bravo ! Tout est juste." : `${count}/${total} · Regarde les champs marqués et réessaie.`;
    if (count === total) done();
  });
}
function score(fields) {
  return fields.filter(([field, correct]) => {
    const match = field.value === correct;
    field.setAttribute("aria-invalid", String(!match));
    return match;
  }).length;
}

function quiz(parent, task, done) {
  const form = add(parent,"form");
  const fields = task.items.map(([prompt,answer,...distractors]) => {
    const row = add(form,"label",prompt,{class:"answer-row"});
    const select = add(row,"select");
    choose(select, task.pool || [answer,...distractors]);
    return [select,answer];
  });
  checking(form,fields.length,()=>score(fields),done);
}

function pictures(parent, task, done) {
  const form = add(parent,"form");
  const grid = add(form,"div","",{class:"image-grid"});
  const words = task.items.map(item => item[2]);
  const fields = task.items.map(([image, alt, answer]) => {
    const card = add(grid,"label","",{class:"picture"});
    add(card,"img","",{src:`media/mot-${image}.webp`,alt,loading:"lazy"});
    const select = add(card,"select","",{"aria-label":alt});
    choose(select, [answer,...shuffle(words.filter(word => word !== answer)).slice(0,3)]);
    return [select,answer];
  });
  checking(form,fields.length,()=>score(fields),done);
}

function sequence(parent, task, done) {
  add(parent,"p","Ziehe die Karten an die richtige Stelle oder verwende die Pfeiltasten auf den Karten.",{lang:"de"});
  const form = add(parent,"form");
  const list = add(form,"ol","",{class:"sequence"});
  let dragged = null;
  let items = shuffle(task.items);
  if (items.every((item,i) => item === task.items[i])) items = [...items.slice(1),items[0]];
  for (const text of items) {
    const card = add(list,"li","",{draggable:"true"});
    add(card,"span",text);
    const controls = add(card,"div","",{class:"sequence-controls"});
    const up = add(controls,"button","↑",{type:"button","aria-label":`Nach oben: ${text}`});
    const down = add(controls,"button","↓",{type:"button","aria-label":`Nach unten: ${text}`});
    up.addEventListener("click",()=>{ if (card.previousElementSibling) list.insertBefore(card,card.previousElementSibling); up.focus(); });
    down.addEventListener("click",()=>{ if (card.nextElementSibling) list.insertBefore(card.nextElementSibling,card); down.focus(); });
    card.addEventListener("dragstart",event=>{dragged=card;event.dataTransfer.setData("text/plain",text);});
    card.addEventListener("dragover",event=>event.preventDefault());
    card.addEventListener("drop",event=>{
      event.preventDefault();
      if (dragged && dragged !== card) {
        const after = event.clientY > card.getBoundingClientRect().top + card.offsetHeight/2;
        list.insertBefore(dragged, after ? card.nextElementSibling : card);
      }
    });
    card.addEventListener("dragend",()=>{dragged=null;});
  }
  checking(form,task.items.length,()=>[...list.children].filter((card,i)=>{
    const correct=card.firstChild.textContent===task.items[i];
    card.setAttribute("aria-invalid",String(!correct));
    return correct;
  }).length,done);
}

function crossword(parent, task, done) {
  const layout = task.layout;
  add(parent,"p","Trage pro Kästchen einen Buchstaben ein. Akzente lässt du hier weg.",{lang:"de"});
  const form = add(parent,"form");
  const cells = new Map();
  layout.forEach(([word,x,y,dx,dy],number) => [...word].forEach((letter,i)=>{
    const key=`${x+i*dx},${y+i*dy}`;
    if (!cells.has(key)) cells.set(key,{letter,numbers:[]});
    if (i===0) cells.get(key).numbers.push(number+1);
  }));
  const grid=add(form,"div","",{class:"crossword",role:"group","aria-label":"Grille de mots croisés"});
  const width=Math.max(...[...cells.keys()].map(k=>Number(k.split(",")[0])))+1;
  grid.style.gridTemplateColumns=`repeat(${width},1fr)`;
  for (const [key,cell] of cells) {
    const [x,y]=key.split(",").map(Number);
    const box=add(grid,"div","",{class:"cross-cell"});
    box.style.gridArea=`${y+1}/${x+1}`;
    if (cell.numbers.length) add(box,"small",cell.numbers.join("/"));
    cell.input=add(box,"input","",{type:"text",maxlength:"1",autocomplete:"off",autocapitalize:"characters","aria-label":`Ligne ${y+1}, case ${x+1}`});
  }
  const clues=add(form,"ol","",{class:"cross-clues"});
  layout.forEach(([word,x,y,dx])=>add(clues,"li",`${dx?"→":"↓"} ${task.words.find(entry=>entry[0]===word)[1]}`));
  checking(form,cells.size,()=>[...cells.values()].filter(({letter,input})=>{
    const correct=normalize(input.value)===letter;
    input.setAttribute("aria-invalid",String(!correct));
    return correct;
  }).length,done);
}

async function logic(parent, _task, done) {
  try {
    const response = await fetch("logique.json");
    if (!response.ok) throw new Error("Logique indisponible");
    const puzzle = await response.json();
    const analysis = analyzePuzzle(puzzle);
    if (analysis.count !== 1) throw new Error("Solution non unique");
    add(parent,"p","Verwende jeden Ort, jede Uhrzeit und jeden Gegenstand genau einmal.",{lang:"de"});
    const clues = add(parent,"ol");
    analysis.clues.forEach(clue=>add(clues,"li",clue));
    const details= add(parent,"details");
    add(details,"summary","Un petit indice");
    add(details,"p",puzzle.tip);
    const form=add(parent,"form");
    const frame=add(form,"div","",{class:"table-frame"});
    const table=add(frame,"table");
    const header=add(add(table,"thead"),"tr");
    ["Voyageur",...puzzle.categories.map(c=>c.label)].forEach(label=>add(header,"th",label,{scope:"col"}));
    const body=add(table,"tbody");
    const fields=puzzle.people.flatMap(person=>{
      const row=add(body,"tr");
      const title=add(row,"th","",{scope:"row"});
      const portrait=add(title,"span","",{class:"portrait-mini","aria-hidden":"true"});
      portrait.style.backgroundImage=`url(${person.portrait.file})`;
      portrait.style.backgroundPosition=`${person.portrait.col*100}% ${person.portrait.row*100}%`;
      add(title,"span",person.label);
      return puzzle.categories.map(category=>{
        const select=add(add(row,"td"),"select","",{"aria-label":`${person.label} · ${category.label}`});
        choose(select,category.values.map(value=>value.label));
        return [select,category.values.find(value=>value.id===analysis.solution[person.id][category.id]).label];
      });
    });
    checking(form,fields.length,()=>score(fields),done);
  } catch {
    add(parent,"p","Le tableau n’a pas pu être chargé. Recharge la page.",{role:"status"});
  }
}
const renderers={quiz,pictures,images:pictures,order:sequence,crossword,logic};
const negations = [
  ["ne… pas","nicht","Il ne prend pas de photo.","Il n’a pas pris de photo."],
  ["ne… plus","nicht mehr","Elle ne prend plus le bus.","Après lundi, elle n’a plus pris le bus."],
  ["ne… jamais","nie / noch nie","Nous ne visitons jamais ce musée.","Nous n’avons jamais visité ce musée."],
  ["ne… rien","nichts","Je ne vois rien.","Je n’ai rien vu."]
];
function conjugation(parent, key) {
  const present = key === "present";
  add(parent,"h2",present?"La négation au présent":"La négation au passé composé");
  add(parent,"p",present
    ? "Im Präsens steht das konjugierte Verb zwischen ne und dem zweiten Teil: je ne vois rien. Vor einem Vokal oder stummen h wird ne zu n’."
    : "Im passé composé steht das Hilfsverb zwischen ne und pas, plus, jamais oder rien. Das Partizip kommt danach: je n’ai rien vu, elle n’est jamais montée.",{lang:"de"});
  const table=add(parent,"table");
  const head=add(add(table,"thead"),"tr");
  ["Forme","Deutsch",present?"Au présent":"Au passé composé"].forEach(label=>add(head,"th",label,{scope:"col"}));
  const body=add(table,"tbody");
  negations.forEach(([form,meaning,now,past])=>{
    const row=add(body,"tr");
    add(row,"th",form,{scope:"row"});
    add(row,"td",meaning,{lang:"de"});
    const sample=add(row,"td");
    const example=present?now:past;
    const pattern=/\b(?:ne|pas|plus|jamais|rien)\b|\bn’/gu;
    let end=0;
    for(const match of example.matchAll(pattern)){
      sample.append(example.slice(end,match.index));
      add(sample,"strong",match[0]);
      end=match.index+match[0].length;
    }
    sample.append(example.slice(end));
  });
}

function photo(parent, art, label) {
  const figure=add(parent,"figure","",{class:"landscape"});
  add(figure,"img","",{src:`media/${art}.webp`,alt:`Illustration aquarelle · ${label}`,decoding:"async"});
  add(figure,"figcaption",`${label} · illustration`);
}
function hub() {
  add(main,"h1","La photo sans légende");
  add(main,"p","Scanne den Start in Lille. Danach kannst du alle Pflichtstationen bis auf das Finale in beliebiger Reihenfolge machen. Trage jede GPS-Ziffer beim passenden Ort ein.",{lang:"de"});
  const grid=add(main,"div","",{class:"hub-grid"});
  missions.forEach(mission=>{
    const card=add(grid,"a","",{class:"hub-card",href:missionHref(mission)});
    add(card,"img","",{src:`media/${mission.art}.webp`,alt:"",loading:"lazy"});
    add(card,"strong",mission.place);
    add(card,"span",`${remembered(mission.id)?"✓ ":""}${mission.label}`);
  });
}

function wordbank() {
  add(main,"h1","Banque de mots");
  const table=add(main,"table");
  const row=add(add(table,"thead"),"tr");
  ["Exemple en français","Deutsch","Wort / Merkhilfe"].forEach(h=>add(row,"th",h,{scope:"col"}));
  const body=add(table,"tbody");
  vocabulary.forEach(([fr,de,base])=>{
    const entry=add(body,"tr");
    const [before,strong,after]=fr.split(/<\/?b>/);
    const sample=add(entry,"td",before);
    add(sample,"strong",strong);
    sample.append(after);
    add(entry,"td",de,{lang:"de"});
    add(entry,"td",base);
  });
}

function renderMission(mission) {
  if (!mission) return;
  add(main,"p",`${mission.place} · ${mission.label}`,{class:"eyebrow"});
  add(main,"h1",mission.title);
  if (mission.id === 1) {
    photo(main,"couverture","Léo dans les Hauts-de-France");
  } else {
    photo(main,mission.art,mission.place);
  }
  const reading=add(main,"article");
  mission.text.forEach(paragraph=>add(reading,"p",paragraph));
  if (mission.gloss?.length) {
    const gloss=add(reading,"dl","",{class:"gloss"});
    for(const [fr,de] of mission.gloss){
      add(gloss,"dt",fr);
      add(gloss,"dd",de,{lang:"de"});
    }
  }
  if(mission.source) {
    const paragraph=add(reading,"p","Source : ",{class:"source"});
    add(paragraph,"a",mission.source[0],{href:mission.source[1]});
  }
  mission.tables?.forEach(table=>conjugation(main,table));
  const done=new Set();
  const finish=add(main,"section","",{class:"reward",role:"status"});
  function reward() {
    if(finish.childElementCount) return;
    if (mission.digit) {
      add(finish,"p","Ton chiffre GPS");
      add(finish,"strong",mission.digit);
      add(finish,"p",`Trage die Ziffer bei ${mission.place} auf deinem Blatt ein.`,{lang:"de"});
    } else {
      add(finish,"p",mission.id===1?"Bravo ! Tu peux partir.":"Bravo, défi réussi !");
    }
    if (mission.id===10) {
      add(finish,"p","Setze alle Ziffern in die GPS-Zeile auf deinem Blatt ein. Öffne Google Maps, schreibe den Ortsnamen auf und markiere den Ort auf der Karte.",{lang:"de"});
      add(finish,"a","Google Maps öffnen",{href:mapsUrl,lang:"de"});
    }
  }
  if (remembered(mission.id)) reward();
  mission.tasks.forEach((task,index)=>{
    const block=add(main,"section","",{class:"exercise"});
    add(block,"h2",task.title);
    renderers[task.type](block,task,()=>{
      done.add(index);
      if(done.size===mission.tasks.length){
        remember(mission.id);
        reward();
      }
    });
  });
  main.append(finish);
  add(main,"a","Voir les stations",{href:"missions.html",class:"back"});
}
if(main) {
  if(page==="hub") hub();
  else if(page==="vocab") wordbank();
  else renderMission(missions.find(mission=>mission.id===Number(page)));
}
