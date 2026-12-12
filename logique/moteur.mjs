const ID = /^[a-z][a-z0-9-]*$/;
const present = value => typeof value === "string" && value.trim().length > 0;
const require = (condition, message) => {
  if (!condition) throw new Error(message);
};

function indexed(items, count, label) {
  require(Array.isArray(items) && items.length === count, `${label} : ${count} entrées attendues.`);
  const result = new Map();
  items.forEach((item, index) => {
    require(item && typeof item.id === "string" && ID.test(item.id) && present(item.label) && !result.has(item.id), `${label} : identifiant ou libellé invalide.`);
    result.set(item.id, index);
  });
  require(new Set(items.map(item => item.label.trim())).size === count, `${label} : les libellés doivent être distincts.`);
  return result;
}

function permutations(values) {
  if (!values.length) return [[]];
  return values.flatMap((value, index) =>
    permutations(values.filter((_, position) => position !== index)).map(tail => [value, ...tail]));
}

const assignments = permutations([0, 1, 2, 3]);

export function analyzePuzzle(puzzle) {
  require(puzzle && typeof puzzle === "object" && present(puzzle.title) && present(puzzle.intro), "Titre ou introduction manquant.");
  require(puzzle.gpsDigit === undefined || /^[0-9]$/.test(puzzle.gpsDigit) && typeof puzzle.gpsDigit === "string", "La récompense GPS doit être un chiffre écrit entre guillemets.");
  const people = indexed(puzzle.people, 4, "Personnes");
  const categories = indexed(puzzle.categories, 3, "Catégories");
  require(!categories.has("person"), "L’identifiant de catégorie person est réservé.");
  const values = puzzle.categories.map(category => {
    require(present(category.verb), `${category.label} : verbe manquant.`);
    const valueIndex = indexed(category.values, 4, category.label);
    for (const value of category.values) {
      require(present(value.subject) && present(value.complement), `${category.label} / ${value.label} : sujet ou complément manquant.`);
    }
    const orders = category.values.map(value => value.order);
    if (orders.some(order => order !== undefined)) {
      require(orders.every(Number.isFinite) && new Set(orders).size === 4, `${category.label} : quatre positions numériques distinctes attendues.`);
    }
    return valueIndex;
  });

  function reference(ref) {
    require(Array.isArray(ref) && ref.length === 2, "Référence invalide dans un indice.");
    const [group, id] = ref;
    if (group === "person") {
      require(people.has(id), `Personne inconnue : ${id}.`);
      const person = people.get(id);
      return {owner: () => person, subject: puzzle.people[person].label};
    }
    const category = categories.get(group);
    const index = values[category]?.get(id);
    require(index !== undefined, `Valeur inconnue : ${group} / ${id}.`);
    const value = puzzle.categories[category].values[index];
    return {owner: rows => rows[category].indexOf(index), subject: value.subject, complement: value.complement, category};
  }

  function ordered(categoryId) {
    const category = categories.get(categoryId);
    const positions = puzzle.categories[category]?.values.map(value => value.order);
    require(positions?.every(Number.isFinite), `La catégorie ${categoryId} doit définir un ordre numérique.`);
    return (rows, person) => positions[rows[category][person]];
  }

  require(Array.isArray(puzzle.clues) && puzzle.clues.length >= 8 && puzzle.clues.length <= 12, "Il faut de huit à douze indices.");
  const clues = puzzle.clues.map(rule => {
    const left = reference(rule.left);
    if (rule.type === "same") {
      const right = reference(rule.right);
      require(right.category !== undefined, "Un indice d’association doit désigner une valeur.");
      const verb = puzzle.categories[right.category].verb;
      return {sentence: `${left.subject} ${verb} ${right.complement}.`, allows: rows => left.owner(rows) === right.owner(rows)};
    }
    if (rule.type === "different") {
      require(Array.isArray(rule.right) && rule.right.length >= 1 && rule.right.length <= 3, "Un indice négatif doit désigner une à trois valeurs.");
      const refs = rule.right.map(reference);
      const category = refs[0].category;
      require(category !== undefined && refs.every(ref => ref.category === category), "Les valeurs d’un même indice négatif doivent appartenir à la même catégorie.");
      const verb = puzzle.categories[category].negativeVerb;
      require(present(verb), "Forme négative manquante pour la catégorie.");
      const combined = refs.length === 1 ? `pas ${refs[0].complement}` : refs.map(ref => `ni ${ref.complement}`).join(" ");
      return {sentence: `${left.subject} ${verb} ${combined}.`, allows: rows => refs.every(right => left.owner(rows) !== right.owner(rows))};
    }
    const position = ordered(rule.category);
    require(present(puzzle.categories[categories.get(rule.category)].orderVerb), "Verbe pour les indices chronologiques manquant.");
    const verb = puzzle.categories[categories.get(rule.category)].orderVerb;
    if (rule.type === "first") {
      return {
        sentence: `${left.subject} ${verb} avant les autres.`,
        allows: rows => puzzle.people.every((_, person) => person === left.owner(rows) || position(rows, left.owner(rows)) < position(rows, person))
      };
    }
    const right = reference(rule.right);
    if (rule.type === "after") {
      return {sentence: `${left.subject} ${verb} après ${right.subject}.`, allows: rows => position(rows, left.owner(rows)) > position(rows, right.owner(rows))};
    }
    require(rule.type === "offset" && Number.isInteger(rule.hours) && rule.hours > 0, "Indice inconnu ou durée invalide.");
    const duration = rule.hours === 1 ? "une heure" : rule.hours === 2 ? "deux heures" : `${rule.hours} heures`;
    return {
      sentence: `${left.subject} ${verb} ${duration} après ${right.subject}.`,
      allows: rows => position(rows, left.owner(rows)) === position(rows, right.owner(rows)) + rule.hours
    };
  });

  let count = 0;
  let first;
  for (const a of assignments) {
    for (const b of assignments) {
      for (const c of assignments) {
        const rows = [a, b, c];
        if (!clues.every(clue => clue.allows(rows))) continue;
        count++;
        first ??= rows;
      }
    }
  }

  const solution = count === 1 ? Object.fromEntries(puzzle.people.map((person, row) => [
    person.id, Object.fromEntries(puzzle.categories.map((cat, col) => [cat.id, cat.values[first[col][row]].id]))
  ])) : null;
  if (solution && puzzle.solution !== undefined) {
    require(Object.keys(puzzle.solution ?? {}).length === 4 && puzzle.people.every(person => {
      const given = puzzle.solution[person.id] ?? {};
      return Object.keys(given).length === 3 && puzzle.categories.every(cat => given[cat.id] === solution[person.id][cat.id]);
    }), "La solution renseignée ne correspond pas à la solution calculée.");
  }
  return {count, solution, clues: clues.map(clue => clue.sentence)};
}
