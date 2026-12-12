const missions = {
  1: {
    city: "Rennes", title: "Bienvenue en Bretagne !", skill: "Introduction · 8 min",
    text: [
      "Salut ! Moi, c’est Léo. J’ai quinze ans et j’habite à Lyon. J’adore prendre des photos et j’écris dans mon carnet quand je voyage. Aujourd’hui, je suis à Rennes, la capitale de la Bretagne.",
      "La Bretagne se trouve dans le nord-ouest de la France. Au nord, il y a la Manche. À l’ouest et au sud, il y a l’océan Atlantique. À Rennes, une libraire me montre un carnet de 1978. Il parle de Gabriel, un gardien de phare qui a disparu une nuit de tempête.",
      "Le carnet contient huit indices. Retrouve-les dans l’ordre que tu veux, puis remets les mots dans l’ordre des stations. À Vannes, nous découvrirons enfin ce qui s’est passé !"
    ],
    photo: ["leo-illustration.jpg", "Léo avec son sac et son carnet devant l’Hôtel de la Gare", "Illustration originale de Léo · Prof Manuel"],
    questions: [
      ["Quelle est la capitale de la Bretagne ?", "Rennes", ["Nantes", "Brest"]],
      ["Où se trouve la Bretagne ?", "Dans le nord-ouest", ["Dans le sud-est", "Dans le nord-est"]],
      ["Quel océan se trouve à l’ouest ?", "L’océan Atlantique", ["L’océan Indien", "L’océan Pacifique"]],
      ["Quel est le métier de Gabriel ?", "Gardien de phare", ["Libraire", "Photographe"]]
    ],
    paper: "Entoure Rennes sur ta carte et note l’année inscrite dans le carnet."
  },
  2: {
    city: "Saint-Malo", title: "Une lettre sur les remparts", skill: "Lesen · 6 min", clue: "AU",
    text: [
      "À Saint-Malo, on peut se promener sur les remparts, les vieux murs qui entourent la ville. Léo veut marcher sur le sable. Mais la mer monte : c’est la marée haute. Il reste sur les remparts pour regarder les vagues et prendre des photos.",
      "Dans une enveloppe, il trouve une note de Gabriel : « Quand la tempête a commencé, j’étais au phare. Une boîte était près de la porte. J’ai pris la boîte et j’ai appelé Alain à Brest. »"
    ],
    hint: "les remparts = die Stadtmauer · la marée haute = die Flut",
    questions: [
      ["Pourquoi Léo reste-t-il sur les remparts ?", "La mer monte.", ["Il attend un bateau.", "Il cherche son appareil photo."]],
      ["Que fait Gabriel avant d’appeler Alain ?", "Il prend la boîte.", ["Il ouvre le musée.", "Il va à la plage."]],
      ["Wie heißt der ganze Ausdruck « die Wellen beobachten »?", "regarder les vagues", ["admirer les falaises", "marcher sur le sable"]]
    ],
    paper: "Notiere, was Gabriel gefunden hat. Schreibt zu zweit einen Satz über Léo auf der Stadtmauer."
  },
  3: {
    city: "Cap Fréhel", title: "Le carnet du phare", skill: "Chunks im Kontext · 6 min", clue: "MUSÉE",
    text: ["Au cap Fréhel, le vent souffle sur les falaises. Depuis la côte, on voit un phare. Léo ouvre le carnet et essaie de remettre des expressions dans le bon contexte."],
    photo: ["cap-frehel.jpg", "Alter steinerner Leuchtturm am Cap Fréhel", "Georges Seguin (Okki) · CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Cap_Frehel_20220409_28.jpg"],
    hint: "Schau auf die Rückseite. Suche Ausdrücke zu Karte, Steilküste, Kamera und Hafen.",
    questions: [
      ["Je ne connais pas le chemin. Je vais…", "regarder la carte", ["prendre des photos", "arriver au port"]],
      ["Je vois les grands rochers qui tombent dans la mer. Je veux…", "admirer les falaises", ["chercher une clé", "lire une vieille lettre"]],
      ["J’ai mon appareil et la lumière est belle. Je veux…", "prendre des photos", ["regarder les vagues", "écrire dans mon carnet"]],
      ["Le bateau passe entre les quais. On va…", "arriver au port", ["monter en haut du phare", "marcher sur le sable"]]
    ],
    paper: "Eine Person nennt eine Situation, die andere antwortet mit einem passenden französischen Ausdruck. Wechselt die Rollen."
  },
  4: {
    city: "Côte de Granit Rose", title: "Les cartes postales", skill: "Memory · Abruf · 6 min", clue: "SOUS",
    text: ["À Ploumanac’h, des rochers de granit rose bordent la mer. Léo range ses cartes postales. Retrouve les paires, puis complète son carnet de mémoire."],
    pairs: [["préparer son sac à dos", "seinen Rucksack packen"], ["écrire dans son carnet", "in sein Notizbuch schreiben"], ["trouver un indice", "einen Hinweis finden"], ["chercher une clé", "einen Schlüssel suchen"], ["lire une vieille lettre", "einen alten Brief lesen"], ["résoudre une énigme", "ein Rätsel lösen"]],
    questions: [["Il y a un message dans l’enveloppe. Léo veut ___ . (einen alten Brief lesen)", ["lire une vieille lettre"]], ["Léo a une piste ! Il vient de ___ . (einen Hinweis finden)", ["trouver un indice"]]],
    hint: "Wenn du feststeckst, nutze die Wortbank oder die Rückseite deines Arbeitsblatts."
  },
  5: {
    city: "Brest", title: "Le témoignage d’Alain", skill: "Hören · Reihenfolge · 8 min", clue: "LA",
    text: ["Brest est un port du Finistère. Alain raconte ce qu’il a entendu et vu pendant la nuit de la tempête. Écoute une première fois pour comprendre la situation, puis une deuxième fois pour noter les détails."],
    audio: "Je m’appelle Alain. En mille neuf cent soixante-dix-huit, je travaille au port de Brest. Un soir, il y a une grande tempête. D’abord, Gabriel me téléphone. Il m’explique qu’il a trouvé une boîte près de la porte du phare. Je lui dis de garder la boîte au sec. Le lendemain matin, je vais au port. Près d’un bateau, je trouve sa veste, mais je ne vois pas Gabriel. Dans la poche, il y a un petit papier. Il a écrit : Je vais donner les documents à une amie. Il n’a pas écrit le nom de son amie. Alors j’ai gardé le papier.",
    hint: "le lendemain = am nächsten Tag · au sec = im Trockenen · la poche = die Tasche",
    questions: [
      ["Quel événement arrive en premier ?", "Gabriel téléphone.", ["Alain trouve la veste.", "Alain lit le papier."]],
      ["Où Alain trouve-t-il la veste ?", "Près d’un bateau.", ["Au musée.", "Dans le phare."]],
      ["Où est le petit papier ?", "Dans une poche.", ["Dans la boîte.", "Sous le bateau."]],
      ["Qu’est-ce qu’on apprend sur les documents ?", "Gabriel veut les donner à une amie.", ["Gabriel veut les jeter.", "Alain les a déjà lus."]]
    ],
    paper: "Notiere drei Ereignisse in der richtigen Reihenfolge. Vergleicht zu zweit, was ihr gehört habt."
  },
  6: {
    city: "Pointe du Raz", title: "Ce que Léo a fait hier", skill: "Passé composé · 10 min", clue: "GRANDE",
    text: ["Depuis les falaises de la pointe du Raz, on voit le phare de la Vieille. Léo écrit ce qu’il a fait pendant la visite."],
    photo: ["pointe-du-raz.jpg", "Pointe du Raz, Leuchtturm La Vieille und Île de Sein", "Foudebassans · CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Pointe_du_Raz,_La_Vieille,_Sein.jpg"],
    forms: [
      ["avoir au présent", "j’ai · tu as · il/elle a · nous avons · vous avez · ils/elles ont"],
      ["Participe passé régulier", "regarder → regardé · chercher → cherché · arriver → arrivé"],
      ["Participe passé irrégulier", "prendre → pris · faire → fait · lire → lu · écrire → écrit"],
      ["Deux verbes avec être", "Léo est allé / est arrivé. · Anna est allée / est arrivée."]
    ],
    hint: "Bei aller und arriver brauchst du hier être. Bei Anna kommt beim Partizip ein -e dazu.",
    questions: [
      ["J’___ la carte. (regarder)", ["ai regardé"]], ["Tu ___ le bateau. (prendre)", ["as pris"]],
      ["Léo ___ des photos. (faire)", ["a fait"]], ["Nous ___ une vieille lettre. (lire)", ["avons lu"]],
      ["Vous ___ dans votre carnet. (écrire)", ["avez écrit"]], ["Elles ___ une clé. (chercher)", ["ont cherché"]],
      ["Léo ___ au port. (aller)", ["est allé"]], ["Anna ___ au port. (arriver)", ["est arrivée"]]
    ],
    paper: "Schreibe einen Satz mit faire oder prendre über das, was du gestern gemacht hast."
  },
  7: {
    city: "Quimper", title: "Aujourd’hui à Quimper", skill: "Présent · 9 min", clue: "CARTE",
    text: ["À Quimper, Léo se promène dans le centre ancien. Il voit des maisons à pans de bois et la cathédrale Saint-Corentin. Il envoie un message à ses amis."],
    forms: [
      ["Pronoms", "je · tu · il/elle · nous · vous · ils/elles"],
      ["aller", "vais · vas · va · allons · allez · vont"],
      ["prendre", "prends · prends · prend · prenons · prenez · prennent"],
      ["faire", "fais · fais · fait · faisons · faites · font"],
      ["être", "suis · es · est · sommes · êtes · sont"],
      ["avoir", "ai · as · a · avons · avez · ont"]
    ],
    questions: [
      ["Je ___ dans le centre. (aller)", ["vais"]], ["Tu ___ ton sac à dos ? (prendre)", ["prends"]],
      ["Léo ___ des photos. (faire)", ["fait"]], ["Nous ___ devant la cathédrale. (être)", ["sommes"]],
      ["Vous ___ une carte ? (avoir)", ["avez"]], ["Elles ___ au musée. (aller)", ["vont"]],
      ["Nous ___ le bus. (prendre)", ["prenons"]], ["Ils ___ une pause. (faire)", ["font"]]
    ],
    paper: "Spielt zwei kurze Fragen aus dem Dialog nach. Antwortet jedes Mal mit einem ganzen Satz."
  },
  8: {
    city: "Brocéliande", title: "Légende ou indice ?", skill: "Lesen · Beleg finden · 6 min", clue: "DU",
    text: [
      "À Paimpont, une guide parle de Brocéliande et des légendes du roi Arthur. Dans une histoire, Merlin est un magicien. Une fée le garde dans la forêt. La guide dit : « C’est une légende. On ne sait pas si ces personnages ont vraiment vécu. »",
      "Dans son carnet, Léo trouve aussi un vrai billet de bus. Sur le billet, il lit : « Destination : Vannes ». La date est la même que celle de la note d’Alain. Léo se demande si Gabriel a pris ce bus."
    ],
    hint: "une légende = eine Sage · un billet = eine Fahrkarte · il se demande = er fragt sich",
    questions: [
      ["Qu’est-ce qui vient d’une légende ?", "Une fée garde Merlin.", ["Il y a un billet de bus.", "Le billet indique Vannes."]],
      ["Quel objet indique une destination ?", "Le billet de bus.", ["La veste.", "La boîte."]],
      ["Que sait-on grâce au billet ?", "Le bus va à Vannes.", ["Gabriel est dans le bus.", "Merlin habite à Vannes."]]
    ],
    paper: "Schreibt den französischen Beleg für das Reiseziel auf und erklärt einander, was er offenlässt."
  },
  9: {
    city: "Carnac", title: "Le carnet, la carte et la clé", skill: "Logikrätsel · 7 min", clue: "GOLFE",
    text: [
      "À Carnac, on voit de longues rangées de pierres dressées, les menhirs. Dans son carnet, Léo lit aussi une petite énigme. Anne, Bruno et Chloé sont chacun dans un lieu différent : au port, au musée ou au phare. Chacun a un objet différent : une carte, une clé ou un carnet.",
      "Anne n’est pas au musée. Bruno est au phare. La personne au musée a la clé. Chloé n’a pas la carte. Bruno n’a pas le carnet."
    ],
    hint: "Zeichne eine Tabelle mit drei Zeilen für die Personen. Beginne mit Brunos Ort und der Person mit dem Schlüssel.",
    questions: [
      ["Où est Anne ?", "Au port.", ["Au musée.", "Au phare."]],
      ["Quel objet Bruno a-t-il ?", "La carte.", ["La clé.", "Le carnet."]],
      ["Qui a la clé ?", "Chloé.", ["Anne.", "Bruno."]]
    ],
    paper: "Zeichne die Lösungstabelle auf und begründe eine Antwort mündlich mit parce que."
  },
  11: {
    city: "Dinan", title: "Une rencontre dans la vieille ville", skill: "Bonus · Chunks", bonus: true,
    text: ["Dans les rues de la vieille ville, Léo rencontre une voyageuse qui cherche le port. Aide-la à raconter sa journée."],
    questions: [
      ["Je ne sais pas où est le port. Je vais…", "demander le chemin", ["se perdre dans le brouillard", "découvrir une région"]],
      ["Je voyage pour parler avec des personnes nouvelles. Je veux…", "rencontrer des gens", ["grimper sur les rochers", "parler au gardien du phare"]],
      ["Il y a beaucoup de brouillard. On risque de…", "se perdre dans le brouillard", ["demander le chemin", "découvrir une région"]]
    ],
    paper: "Spielt einen kurzen Dialog. Verwendet zwei Bonus-Chunks."
  },
  12: {
    city: "Concarneau", title: "Hier ou aujourd’hui ?", skill: "Bonus · Grammatiktransfer", bonus: true,
    text: ["À Concarneau, la Ville Close est entourée de remparts. Léo compare ses notes d’hier avec ce qu’il voit aujourd’hui."],
    hint: "Hier → passé composé · Aujourd’hui → présent. Prendre → pris, faire → fait, lire → lu.",
    questions: [["Hier, Léo ___ des photos. (faire)", ["a fait"]], ["Aujourd’hui, nous ___ le bateau. (prendre)", ["prenons"]], ["Hier, nous ___ une lettre. (lire)", ["avons lu"]], ["Aujourd’hui, elles ___ au port. (aller)", ["vont"]]],
    paper: "Erfinde selbst ein Satzpaar mit demselben Verb in beiden Zeiten."
  },
  13: {
    city: "Belle-Île", title: "Les trois devinettes", skill: "Bonus · Rätseln und schreiben", bonus: true,
    text: ["Belle-Île est une île au large de la Bretagne. Léo écrit des devinettes pendant la traversée. Retrouve les trois mots."],
    questions: [
      ["Ma lumière aide les bateaux la nuit. Qui suis-je ?", ["un phare", "le phare", "phare"]],
      ["Je montre les villes et les routes. Qui suis-je ?", ["une carte", "la carte", "carte"]],
      ["Léo écrit ses souvenirs sur mes pages. Qui suis-je ?", ["un carnet", "le carnet", "carnet"]]
    ],
    paper: "Schreibe ein viertes Rätsel. Tauscht eure Rätsel aus und löst sie."
  }
};

const finale = {
  city: "Vannes", title: "La dernière lettre", skill: "Finale · 20 min",
  text: [
    "À Vannes, près du golfe du Morbihan, Léo arrive dans la vieille ville. Les remparts entourent encore une partie du centre. Il regarde ses huit mots et comprend enfin où chercher. Au musée, près d’une grande carte du golfe, une employée lui montre une enveloppe. Elle est datée de 1978.",
    "« Cher Alain, pendant la tempête, j’ai trouvé une boîte près du phare. Dans la boîte, il y avait de vieux documents sur le port. J’ai eu peur de les perdre dans la tempête. Alors j’ai pris le bus pour Vannes et j’ai donné la boîte à Anne, mon amie qui travaille au musée. Ma veste ? Je l’ai laissée près du bateau parce qu’elle était mouillée. Je ne suis pas tombé dans la mer ! Je suis parti pour mettre les documents à l’abri. Merci d’avoir gardé mon message. Gabriel. »",
    "Léo ferme son carnet. Il comprend pourquoi Alain a pensé que Gabriel était en danger. Maintenant, il peut raconter ce qui s’est réellement passé."
  ],
  hint: "mettre à l’abri = in Sicherheit bringen · mouillée = nass · en danger = in Gefahr",
  questions: [
    ["Que contient la boîte ?", "De vieux documents sur le port.", ["Une carte du golfe.", "La veste de Gabriel."]],
    ["Pourquoi Gabriel prend-il le bus ?", "Pour mettre les documents à l’abri.", ["Pour retrouver sa veste.", "Pour photographier les remparts."]],
    ["Quel détail a pu inquiéter Alain ?", "La veste près du bateau.", ["La carte au musée.", "La date sur le billet."]]
  ],
  writing: "Écris 3 à 5 phrases. Explique ce qu’Alain a cru et ce que Gabriel a vraiment fait. Utilise deux verbes au passé composé et trouve un détail de la lettre qui explique le malentendu. Débuts possibles : D’abord, Gabriel a… · Alain a cru que… · En fait, Gabriel…"
};
