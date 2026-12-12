import {readdir, readFile} from "node:fs/promises";
import {analyzePuzzle} from "./moteur.mjs";

const directory = new URL("./regions/", import.meta.url);
const files = (await readdir(directory)).filter(name => name.endsWith(".json")).sort();
if (!files.length) throw new Error("Aucun fichier de données trouvé.");
for (const name of files) {
  try {
    const puzzle = JSON.parse(await readFile(new URL(name, directory), "utf8"));
    const {count} = analyzePuzzle(puzzle);
    if (count !== 1) throw new Error(`${count} solutions (une seule attendue).`);
    console.log(`${name} : 1 solution unique.`);
  } catch (error) {
    console.error(`${name} : ${error.message}`);
    process.exitCode = 1;
  }
}
