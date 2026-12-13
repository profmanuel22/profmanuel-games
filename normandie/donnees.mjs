export const vocabulary = [
 ["J’ai pris <b>une photo</b> du port.","Ich habe ein Foto vom Hafen gemacht.","une photo · prendre une photo"],
 ["Nous avons regardé <b>la mer</b>.","Wir haben aufs Meer geschaut.","la mer · engl. sea"],
 ["Nous avons photographié <b>la falaise</b>.","Wir haben die Steilküste fotografiert.","la falaise · die Steilküste / Klippe"],
 ["Elle est arrivée <b>au port</b>.","Sie ist am Hafen angekommen.","le port · arriver au port"],
 ["J’ai <b>pris le bus</b> pour Caen.","Ich bin mit dem Bus nach Caen gefahren.","prendre → j’ai pris"],
 ["Il a <b>raté le bus</b>.","Er hat den Bus verpasst.","rater le bus · ↔ prendre le bus"],
 ["Tu es descendu au bon <b>arrêt</b>.","Du bist an der richtigen Haltestelle ausgestiegen.","un arrêt · bon ↔ mauvais"],
 ["Elle a <b>acheté une carte postale</b>.","Sie hat eine Postkarte gekauft.","acheter ↔ vendre"],
 ["Nous avons <b>envoyé une carte postale</b>.","Wir haben eine Postkarte verschickt.","envoyer → j’ai envoyé"],
 ["On a <b>fait une promenade</b> au bord de la mer.","Wir haben am Meer einen Spaziergang gemacht.","faire → j’ai fait"],
 ["Elles ont <b>vu les bateaux</b>.","Sie haben die Boote gesehen.","voir → j’ai vu · un bateau / des bateaux"],
 ["Je suis <b>allé(e) à la plage</b>.","Ich bin zum Strand gegangen.","aller → je suis allé(e)"],
 ["Elle est <b>descendue du bus</b>.","Sie ist aus dem Bus ausgestiegen.","descendre du bus → elle est descendue"]
];

const form = (title, items, pool) => ({type:"quiz",title,items,pool});
const order = (title, items) => ({type:"order",title,items});
export const missions = [
 {id:1, place:"Rouen", label:"Départ", art:"rouen", title:"La carte aux falaises", text:[
  "À Rouen, Léo a trouvé une carte postale dans son carnet. Sur l’image, il voit la mer et une grande falaise blanche. Une grande ouverture dans la roche ressemble à une porte. Mais le nom du lieu manque.",
  "Aide Léo à retrouver le lieu. Visite les stations, note les chiffres GPS sur la feuille et garde Le Havre pour la fin."
 ],gloss:[["une falaise","eine Klippe"],["une ouverture","eine Öffnung"],["il manque","es fehlt"]],tasks:[
  form("Comprends la mission",[
   ["Qu’est-ce que Léo a trouvé ?","Une carte postale.","Une clé.","Un billet de bus."],
   ["Qu’est-ce qui manque ?","Le nom du lieu.","La mer.","Le carnet."],
   ["Que notes-tu sur ta feuille ?","Les chiffres GPS.","Le prix du bus.","Les prénoms."]
  ])
 ]},
 {id:2,place:"Dieppe",label:"Vocabulaire en images",art:"dieppe",digit:"7",title:"Un jour au bord de la mer",text:[
  "Hier, j’ai pris une photo au port de Dieppe. Une mouette est passée juste devant moi. Sur la photo, on ne voit presque plus les bateaux. On voit surtout… la mouette ! — Inès"
 ],gloss:[["une mouette","eine Möwe"],["presque plus","fast nicht mehr"]],tasks:[
  {type:"images",title:"Les images et les mots",items:[
   ["port","Hafen mit mehreren Booten","le port"],["photo","eine Person fotografiert mit einer Kamera","prendre une photo"],["mer","Meer und Wellen","la mer"],["falaise","weiße Steilklippe am Meer","la falaise"],["bateau","ein einzelnes Boot","un bateau"],["carte","bebilderte Postkarte mit Briefmarke","une carte postale"]
  ]},
  form("Trouve l’expression",[
   ["Inès sort son appareil. Elle veut…","prendre une photo","prendre le bus","envoyer une carte postale"],
   ["Elle marche près des bateaux. Elle est…","au port","à l’arrêt de bus","dans une fromagerie"],
   ["Sur la photo d’Inès, qu’est-ce qu’on voit surtout ?","Une mouette.","Un bus.","Une carte postale."]
  ])
 ]},
 {id:3,place:"Fécamp",label:"Passé composé · avoir",art:"fecamp",digit:"0",title:"Qu’est-ce que vous avez fait ?",text:[
  "Hier à Fécamp, Léo et ses amis ont fait une promenade près de la mer. Ils ont vu les bateaux. À la fin, ils ont acheté une carte postale."
 ],gloss:[["à la fin","am Ende"],["hier","gestern"]],tables:["avoir"],tasks:[
  form("Choisis la forme complète",[
   ["Moi, j’___ une photo des falaises.","ai pris"],
   ["Toi, tu ___ les bateaux.","as vu"],
   ["Lina ___ une carte postale.","a acheté"],
   ["Nous ___ une promenade.","avons fait"],
   ["Vous ___ la mer.","avez regardé"],
   ["Léo et Lina ___ une carte.","ont envoyé"],
   ["Léo, tu ___ le bus de 10 h !","as raté"],
   ["Les deux amis ___ le bus de 11 h.","ont pris"]
  ],["ai pris","as vu","a acheté","avons fait","avez regardé","ont envoyé","as raté","ont pris"])
 ]},
 {id:4,place:"Cherbourg",label:"Landeskunde · Titanic",art:"cherbourg",digit:"7",title:"Le Titanic à Cherbourg",text:[
  "Le 10 avril 1912, le Titanic a quitté Southampton, en Angleterre. Le soir, il a fait escale à Cherbourg. Le grand bateau est resté dans la rade, loin du quai. Deux petits bateaux, le Nomadic et le Traffic, ont transporté les passagers jusqu’au Titanic.",
  "Le Titanic a repris sa route vers l’Irlande. Il a fait une dernière escale à Queenstown, aujourd’hui Cobh, avant de traverser l’Atlantique."
 ],gloss:[["faire escale","einen Zwischenstopp einlegen"],["la rade","eine geschützte Bucht vor dem Hafen"],["le quai","der Kai / die Hafenmauer"],["jusqu’au","bis zum"]],source:["La Cité de la Mer","https://www.mediathequedelamer.com/escale-titanic-cherbourg"],tasks:[
  order("Mets les étapes dans l’ordre",["Le Titanic a quitté Southampton.","Le Titanic a fait escale à Cherbourg.","Deux petits bateaux ont transporté les passagers.","Le Titanic est parti vers l’Irlande."]),
  form("Lis et vérifie",[
   ["À quelle date le Titanic a-t-il fait escale à Cherbourg ?","Le 10 avril 1912.","Le 11 avril 1912.","Le 10 avril 1921."],
   ["Comment les passagers sont-ils arrivés jusqu’au Titanic ?","Ils ont pris deux petits bateaux.","Ils ont pris le bus.","Ils sont arrivés à pied."],
   ["Où le Titanic a-t-il fait sa dernière escale ?","À Queenstown, en Irlande.","À Fécamp, en France.","À Southampton, en Angleterre."]
  ])
 ]},
 {id:5,place:"Camembert",label:"Landeskunde · fromage",art:"camembert",digit:"5",title:"Du lait au camembert",text:[
  "Camembert est le nom d’un village normand et d’un fromage. Le Camembert de Normandie AOP est fait avec du lait cru de vache. Dans une fromagerie, on met le lait préparé dans des moules à l’aide d’une grande cuillère : la louche.",
  "Le fromage passe ensuite au moins trois semaines à l’affinage. Pendant ce temps, une croûte blanche se forme. Voilà pourquoi ce fromage est blanc à l’extérieur."
 ],gloss:[["le lait cru","die Rohmilch"],["un moule","eine Form"],["une louche","eine Schöpfkelle"],["l’affinage","die Reifung"],["la croûte","die Rinde"]],source:["Ministère de l’Agriculture","https://agriculture.gouv.fr/camembert-de-normandie-aop-le-gout-unique-du-lait-cru-et-des-paturages"],tasks:[
  order("Du lait au fromage · mets les étapes dans l’ordre",["On prépare le lait.","On remplit les moules à la louche.","Le fromage passe au moins trois semaines à l’affinage."]),
  form("L’étiquette du fromage",[
   ["Quel lait utilise-t-on ?","Du lait cru de vache.","Du lait de chèvre.","Du lait de brebis."],
   ["Avec quoi remplit-on les moules ?","Avec une louche.","Avec une fourchette.","Avec un verre."],
   ["De quelle couleur est la croûte ?","Blanche.","Bleue.","Rouge."]
  ])
 ]},
 {id:6,place:"Mont-Saint-Michel",label:"Landeskunde · marées",art:"mont",digit:"2",title:"Le Mont et la mer",text:[
  "Le Mont-Saint-Michel est un village sur un rocher. Au sommet, on voit une abbaye. Dans la baie, la mer monte et descend. Pendant certaines grandes marées, l’eau entoure le Mont.",
  "Mila a vu le Mont le matin, puis elle a repris une photo en fin de journée. Sur la première photo, on voit du sable près du rocher. Sur la deuxième, on voit beaucoup plus d’eau."
 ],gloss:[["au sommet","ganz oben"],["une abbaye","eine Abtei"],["la baie","die Bucht"],["la marée","die Gezeiten"],["entourer","umgeben"]],source:["Établissement public du Mont Saint-Michel","https://www.montsaintmichel.gouv.fr/meteo-et-marees"],tasks:[
  form("Deux photos du même endroit",[
   ["Qu’est-ce qu’on voit au sommet ?","Une abbaye.","Un phare.","Un château d’eau."],
   ["Pourquoi les photos sont-elles différentes ?","La mer est montée.","Mila a changé de village.","Le rocher a changé de place."],
   ["Sur quelle photo y a-t-il le plus d’eau ?","Sur la deuxième.","Sur la première.","Il y a autant d’eau sur les deux."],
   ["Qu’est-ce que Mila a fait en fin de journée ?","Elle a repris une photo.","Elle a envoyé une carte.","Elle a pris le bateau."]
  ])
 ]},
 {id:7,place:"Honfleur",label:"Dialogue à remettre en ordre",art:"honfleur",digit:"0",title:"Une carte pour qui ?",text:[
  "Hier, Zoé a acheté une carte postale au port. Puis son frère a pris la mauvaise carte. Deux cousins ont reçu des messages très bizarres !"
 ],gloss:[["reçu","bekommen"],["bizarre","seltsam"],["se tromper","sich irren"]],tasks:[
  order("Remets le dialogue dans l’ordre",[
   "Zoé : Tu as envoyé les cartes postales ?",
   "Nino : Oui. J’ai envoyé la carte avec les bateaux à Emma.",
   "Zoé : Oh non ! La carte avec les bateaux était pour Adam.",
   "Nino : Pardon, je me suis trompé. Et quelle carte a reçu Adam ?",
   "Zoé : Celle avec le gâteau et le message « Bon anniversaire, Emma ! »",
   "Nino : Mince ! Je vais appeler Adam pour lui expliquer."
  ]),
  form("Qui a reçu quelle carte ?",[
   ["Qu’est-ce que Zoé a acheté au port ?","Une carte postale.","Une écharpe.","Un billet."],
   ["Quelle carte Emma a-t-elle reçue ?","La carte avec les bateaux.","La carte avec le gâteau.","Une carte avec un bus."],
   ["À qui Nino veut-il téléphoner ?","À Adam.","À Emma.","À la vendeuse."]
  ])
 ]},
 {id:8,place:"Caen",label:"Mots croisés",art:"caen",digit:"5",title:"Les mots du carnet",text:[
  "Léo a repris ses notes sur la Normandie. Il a oublié quelques mots. Complète ses phrases avec les mots du carnet."
 ],tasks:[{type:"crossword",title:"Mots croisés · un mot par phrase",layout:[["POSTALE", 4, 0, 0, 1], ["PHOTO", 0, 1, 1, 0], ["PORT", 0, 1, 0, 1], ["FALAISE", 2, 3, 0, 1], ["PLAGE", 0, 6, 1, 0], ["BUS", 0, 8, 1, 0], ["BATEAU", 0, 8, 0, 1], ["MER", 3, 11, 0, 1], ["ARRET", 0, 12, 1, 0]],words:[
  ["PHOTO","J’ai pris une ___ de la mer."],["PORT","Je suis arrivé au ___. Les bateaux sont déjà là."],
  ["BUS","Nous avons raté le ___ pour Caen."],["POSTALE","Tu as envoyé une carte ___."],
  ["PLAGE","On est allé à la ___. Il y avait du sable."],["MER","Nous avons regardé la ___ et ses vagues."],
  ["BATEAU","Il a vu un ___ sur l’eau."],["FALAISE","Elle a photographié la ___ blanche."],["ARRET","Tu es descendu au bon ___ de bus."]
 ]}]},
 {id:9,place:"Bayeux",label:"Passé composé · être",art:"bayeux",digit:"1",title:"Le mauvais arrêt",text:[
  "Hier, j’ai pris le bus pour Bayeux. Je suis descendu devant une grande église. J’ai attendu mon amie Jade. Mais elle m’a écrit : « Moi, je suis arrivée à la gare. Tu es où ? » J’ai regardé le panneau : je suis descendu au mauvais arrêt ! — Sami"
 ],gloss:[["attendre","warten"],["la gare","der Bahnhof"],["le panneau","das Schild"],["au mauvais arrêt","an der falschen Haltestelle"]],tables:["etre"],tasks:[
  form("Comprends le message",[
   ["Où Sami est-il descendu ?","Devant une église.","À la gare.","À la plage."],
   ["Où est arrivée Jade ?","À la gare.","Devant une église.","Au port."]
  ]),
  form("Choisis la forme complète",[
   ["Je parle de Jade : elle ___ à la gare.","est arrivée","a arrivé","est arrivé"],
   ["Je parle de Sami : il ___ du bus.","est descendu","est descendue","a descendu"],
   ["Lina et Inès ___ au port.","sont allées","ont allées","sont allés"],
   ["Léo et Sami ___ au bon arrêt.","sont descendus","ont descendus","sont descendues"],
   ["Léo et moi, nous ___ à Bayeux.","sommes arrivés","avons arrivés","sommes arrivé"],
   ["Léo, tu ___ à la plage.","es allé","as allé","est allé"]
  ])
 ]},
 {id:10,place:"Le Havre",label:"Finale · Lecture",art:"havre",digit:"6",title:"Une photo, deux grands rochers",text:[
  "Hier, Fatou est arrivée au bord de la mer après un trajet en bus. Au début, elle a cherché la plage. Elle a suivi une rue jusqu’à l’eau. Devant elle, il y avait de grands murs blancs de chaque côté de la plage. Ces murs sont des falaises.",
  "À gauche, elle a vu une grande ouverture dans la roche. L’eau passait sous cette « porte ». Un peu plus loin, un rocher haut et fin sortait de la mer. La forme de ce rocher rappelle une aiguille.",
  "Fatou a pris une photo. Elle a voulu l’envoyer à Léo, mais d’abord, elle a acheté une carte postale. Sur la carte, elle a dessiné l’ouverture et le rocher fin pour que Léo reconnaisse le paysage."
 ],gloss:[["un trajet","eine Fahrt"],["de chaque côté","auf beiden Seiten"],["la roche","der Fels"],["une aiguille","eine Nadel"],["reconnaître","wiedererkennen"]],tasks:[
  form("Lis le récit de Fatou",[
   ["Comment Fatou est-elle arrivée près de la mer ?","En bus.","En bateau.","À vélo."],
   ["Qu’a-t-elle cherché au début ?","La plage.","Le marché.","La gare."],
   ["À quoi ressemble l’ouverture dans la falaise ?","À une porte.","À une fenêtre carrée.","À une aiguille."],
   ["Qu’a-t-elle vu à côté de la grande ouverture ?","Un rocher haut et fin.","Une petite maison.","Un vieux bateau."],
   ["Pourquoi a-t-elle dessiné les deux formes ?","Pour que Léo reconnaisse le paysage.","Pour trouver le numéro du bus.","Pour montrer le chemin à un ami."]
  ])
 ]},
 {id:11,place:"Deauville",label:"★ Défi passé composé",art:"deauville",title:"Une journée en six phrases",text:[
  "Lina et Inès ont passé la journée à Deauville. À leur retour, elles ont écrit six phrases pour Léo."
 ],tasks:[form("Avoir ou être ?",[
  ["Lina et Inès ___ tôt.","sont arrivées","ont arrivé","sont arrivés"],
  ["Elles ___ des bateaux.","ont vu","sont vues","ont vues"],
  ["Lina ___ au bord de la mer.","est allée","a allé","est allé"],
  ["Inès ___ une promenade.","a fait","est faite","a faite"],
  ["Les deux amies ___ au bon arrêt.","sont descendues","ont descendues","sont descendus"],
  ["Elles ___ une carte à Léo.","ont envoyé","sont envoyées","ont envoyées"]
 ])]},
 {id:12,place:"Lisieux",label:"★ Défi des expressions",art:"lisieux",title:"La phrase qui va avec",text:[
  "Léo a écrit des phrases pour son carnet. Il doit maintenant choisir la suite qui convient."
 ],tasks:[form("Relie le début à la suite logique",[
  ["J’ai acheté une carte postale…","pour écrire à mon cousin.","pour voir par la fenêtre.","pour entrer dans le bus."],
  ["J’ai raté le bus…","alors j’ai attendu le suivant.","alors je suis arrivé avant tout le monde.","alors j’ai conduit le bus."],
  ["Léo a pris une photo du port…","mais une mouette est passée devant lui.","mais il n’a rien écrit dans le bus.","mais il a raté la gare."],
  ["On est allé à la plage…","pour marcher au bord de la mer.","pour prendre le train.","pour visiter la gare."]
 ])]},
 {id:13,place:"Pont-l’Évêque",label:"★ Logique",art:"pont",title:"Les quatre voyageurs",text:[
  "Quatre amis ont fait une sortie. Retrouve l’heure, le lieu et l’objet de chaque personne."
 ],tasks:[{type:"logic",title:"Les indices du carnet"}]}
];

export const mapsUrl = "https://www.google.com/maps";

