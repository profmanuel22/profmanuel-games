import {mountLogic} from "./carnet-logique.mjs";

const root = document.querySelector("#logic");
const region = new URLSearchParams(window.location.search).get("region") ?? "carnac";
if (/^[a-z][a-z0-9-]*$/.test(region)) {
  mountLogic(root, new URL(`./regions/${region}.json`, import.meta.url));
} else {
  root.textContent = "Le nom de la région est invalide.";
}
