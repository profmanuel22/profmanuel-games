export const vocabulary = [
 ["Léo a <b>aperçu une tortue</b> près du ponton.","Léo hat in der Nähe des Stegs eine Schildkröte entdeckt.","apercevoir → j’ai aperçu"],
 ["La tortue a nagé <b>au large</b>.","Die Schildkröte ist draußen auf dem Meer geschwommen.","au large ↔ près de la côte"],
 ["Nous avons <b>observé de loin</b>.","Wir haben aus der Ferne beobachtet.","de loin ↔ de près"],
 ["Ils ont <b>pris leurs jumelles</b>.","Sie haben ihr Fernglas mitgenommen.","les jumelles (Plural)"],
 ["Elle a <b>pris des notes</b> dans son carnet.","Sie hat sich in ihrem Heft Notizen gemacht.","prendre → j’ai pris"],
 ["On a <b>fait un tour en barque</b>.","Wir haben eine Bootsfahrt gemacht.","une barque · ein kleines Boot"],
 ["Les <b>racines</b> sont dans l’eau.","Die Wurzeln sind im Wasser.","une racine · die Wurzel"],
 ["J’ai noté l’heure <b>dans mon carnet</b>.","Ich habe die Uhrzeit in meinem Heft notiert.","un carnet · ein Notizheft"],
 ["Elle est <b>montée sur le ponton</b>.","Sie ist auf den Steg gegangen.","un ponton · ein Steg"],
 ["À la fin, ils sont <b>revenus sur la plage</b>.","Am Ende sind sie an den Strand zurückgekehrt.","revenir → ils sont revenus"],
 ["La tortue a <b>plongé sous l’eau</b>.","Die Schildkröte ist untergetaucht.","plonger ↔ remonter"],
 ["Nous avons <b>gardé nos distances</b>.","Wir haben Abstand gehalten.","garder ses distances"]
];
const form=(title,items,pool)=>({type:"quiz",title,items,pool});
const order=(title,items)=>({type:"order",title,items});
export const missions = [
 {id:1,place:"Fort-de-France",label:"Départ",art:"fort",title:"À la recherche de la tortue géante",text:[
  "À Fort-de-France, Léo a ouvert son carnet. Il a trouvé une page écrite par une jeune observatrice de la mer : « Hier, j’ai aperçu une tortue géante. J’étais au bout d’un ponton. Près de la plage, on voit une église. » Le nom du lieu manque.",
  "La tortue est repartie en mer. Cherche le lieu de l’observation : les stations te donnent les chiffres GPS."
 ],gloss:[["apercevoir","kurz sehen / entdecken"],["au bout de","am Ende von"],["un ponton","ein Steg"],["le lieu","der Ort"]],tasks:[
  form("Comprends le message",[
   ["Qu’est-ce que Léo a trouvé ?","Une page dans son carnet.","Une carapace.","Un filet de pêche."],
   ["D’où la personne a-t-elle vu la tortue ?","Du bout d’un ponton.","Du sommet d’un volcan.","D’un train."],
   ["Qu’est-ce que tu dois retrouver ?","Le lieu de l’observation.","Une tortue à attraper.","L’âge de la tortue."]
  ])
 ]},
 {id:2,place:"Le Marin",label:"Vocabulaire en images",art:"marin",digit:"4",title:"Dans le carnet de Léo",text:[
  "Pour une sortie au bord de la mer, Léo a pris un carnet et des jumelles. Il a marché jusqu’à la plage. Près de l’eau, il a aperçu une petite barque."
 ],gloss:[["les jumelles","das Fernglas"],["jusqu’à","bis zum / zur"],["une barque","ein kleines Boot"]],tasks:[
  {type:"images",title:"Les images et les mots",items:[
   ["tortue","eine Meeresschildkröte im Wasser","une tortue marine"],["plage","ein Sandstrand","une plage"],["racines","aus dem Wasser ragende Mangrovenwurzeln","des racines"],["jumelles","ein Fernglas","des jumelles"],["barque","ein kleines Ruderboot","une barque"],["carnet","ein Heft zum Notieren","un carnet"]
  ]},
  form("Retrouve les expressions",[
   ["Pour voir un animal très loin, Léo prend…","ses jumelles","ses chaussures","son carnet"],
   ["Pour noter l’heure, il ouvre…","son carnet","la barque","ses jumelles"],
   ["Qu’est-ce qu’il a aperçu près de l’eau ?","Une barque.","Un volcan.","Une voiture."]
  ])
 ]},
 {id:3,place:"Sainte-Anne",label:"Landeskunde · tortue luth",art:"sainte-anne",digit:"9",title:"La géante de la mer",text:[
  "La tortue luth est la plus grande tortue marine. Certaines tortues luths mesurent environ deux mètres. Leur dos est sombre et porte de longues lignes en relief. Elles nagent très loin et mangent surtout des méduses.",
  "Une tortue marine doit remonter à la surface pour respirer. Pour l’observer, on garde ses distances. Dans le récit de Léo, l’observatrice a noté l’heure et a laissé la tortue repartir."
 ],gloss:[["une tortue luth","eine Lederschildkröte"],["en relief","erhaben"],["une méduse","eine Qualle"],["respirer","atmen"],["garder ses distances","Abstand halten"]],source:["Observatoire martiniquais de la biodiversité","https://www.biodiversite-martinique.fr/node/725"],tasks:[
  form("Qu’as-tu appris sur la tortue luth ?",[
   ["Quelle taille certaines tortues luths peuvent-elles atteindre ?","Environ deux mètres.","Environ vingt centimètres.","Environ dix mètres."],
   ["Que mangent-elles surtout ?","Des méduses.","Des feuilles de palétuvier.","Des fruits."],
   ["Pourquoi la tortue remonte-t-elle à la surface ?","Pour respirer.","Pour marcher.","Pour changer de couleur."],
   ["Comment peut-on l’observer ?","En gardant ses distances.","En la touchant.","En nageant derrière elle."]
  ])
 ]},
 {id:4,place:"Le Lamentin",label:"Landeskunde · mangrove",art:"lamentin",digit:"1",title:"Une forêt les pieds dans l’eau",text:[
  "Près de la baie de Génipa, on trouve une mangrove. Ce sont des arbres qui poussent au bord de la mer, dans un milieu où il y a de l’eau salée. Ces arbres s’appellent des palétuviers. On peut voir leurs racines au-dessus de l’eau.",
  "Les racines offrent un abri à de petits animaux. Pendant une sortie en barque, Éva a aperçu un crabe près des racines. Elle a pris des notes et elle a fait un dessin."
 ],gloss:[["un palétuvier","ein Mangrovenbaum"],["une racine","eine Wurzel"],["un abri","ein Unterschlupf"],["un crabe","eine Krabbe"]],source:["Office de l’eau Martinique","https://www.eaumartinique.fr/app/uploads/2025/05/ODE_A4_mag8-web-avec_compression.pdf#page=21"],tasks:[
  form("À quoi sert la mangrove ?",[
   ["Comment s’appellent les arbres de la mangrove ?","Les palétuviers.","Les sapins.","Les cocotiers."],
   ["Que trouvent de petits animaux près des racines ?","Un abri.","Un phare.","Un chemin pour les bus."],
   ["Qu’est-ce qu’Éva a aperçu ?","Un crabe.","Une méduse.","Un dauphin."],
   ["Qu’est-ce qu’Éva a fait après son observation ?","Elle a pris des notes et fait un dessin.","Elle a emporté le crabe.","Elle a plongé sous l’eau."]
  ])
 ]},
 {id:5,place:"Saint-Pierre",label:"Landeskunde · volcan",art:"saint-pierre",digit:"0",title:"La ville au pied du volcan",text:[
  "Saint-Pierre est au pied de la montagne Pelée. En 1902, le volcan est entré en éruption. La ville a été détruite. Aujourd’hui, on peut voir des ruines et visiter un musée qui raconte cette histoire.",
  "Pendant sa visite, Émilie a regardé une ancienne photo de la ville. Puis elle a noté la date de l’éruption dans son carnet. À la fin, elle est revenue au bord de la mer."
 ],gloss:[["au pied de","am Fuß von"],["entrer en éruption","ausbrechen"],["détruit","zerstört"],["les ruines","die Ruinen"]],source:["Mémorial de la catastrophe de 1902","https://www.memorial1902.org/your-visit/"],tasks:[
  form("Une visite à Saint-Pierre",[
   ["En quelle année le volcan est-il entré en éruption ?","En 1902.","En 1492.","En 2002."],
   ["Que peut-on voir dans la ville aujourd’hui ?","Des ruines.","Un glacier.","Une forêt sous l’eau."],
   ["Qu’est-ce qu’Émilie a noté ?","La date de l’éruption.","La taille de la tortue.","Le prix d’une barque."]
  ]),
  order("Mets la visite dans l’ordre",["Émilie a regardé une ancienne photo.","Elle a noté la date de l’éruption.","Elle est revenue au bord de la mer."])
 ]},
 {id:6,place:"Le Diamant",label:"Passé composé · avoir",art:"diamant",digit:"0",title:"Qu’as-tu observé ?",text:[
  "Hier, j’ai aperçu un animal près du rocher. J’ai pris mes jumelles. J’ai vu un oiseau, puis j’ai noté l’heure dans mon carnet. — Léo"
 ],gloss:[["un rocher","ein Felsen"],["noter l’heure","die Uhrzeit notieren"]],tables:["avoir"],tasks:[
  form("Complète les notes avec avoir",[
   ["Moi, j’___ mes jumelles.","ai pris"],
   ["Toi, tu ___ un animal au large.","as aperçu"],
   ["Lina ___ l’heure dans son carnet.","a noté"],
   ["Nous ___ les animaux de loin.","avons observé"],
   ["Vous ___ la plage.","avez photographié"],
   ["Les amis ___ un tour en barque.","ont fait"]
  ],["ai pris","as aperçu","a noté","avons observé","avez photographié","ont fait"])
 ]},
 {id:7,place:"Les Trois-Îlets",label:"Dialogue à remettre en ordre",art:"trois-ilets",digit:"8",title:"Qu’est-ce qui a bougé ?",text:[
  "Deux amis ont vu quelque chose dans l’eau. Sami pense que c’est une tortue. Nora regarde avec ses jumelles."
 ],gloss:[["bouger","sich bewegen"],["plus loin","weiter weg"],["un morceau de bois","ein Stück Holz"]],tasks:[
  order("Remets leur dialogue dans l’ordre",[
   "Sami : Regarde à gauche du ponton ! Tu as vu quelque chose bouger ?",
   "Nora : Oui, j’ai vu une forme sombre. Passe-moi les jumelles, s’il te plaît.",
   "Sami : Les voilà. Alors, c’est une tortue ?",
   "Nora : Non, c’est un morceau de bois. Mais regarde plus loin !",
   "Sami : Ah oui, cette fois il y a une tortue. Elle vient de remonter à la surface.",
   "Nora : On reste ici, à distance. Je note l’heure dans mon carnet."
  ]),
  form("Les deux observations",[
   ["Quelle est la première chose qu’ils ont vue ?","Un morceau de bois.","Une tortue.","Un crabe."],
   ["Qu’est-ce que Sami a prêté à Nora ?","Ses jumelles.","Son carnet.","Sa barque."],
   ["Qu’est-ce que Nora veut noter ?","L’heure.","La couleur du ponton.","Le prix d’une visite."]
  ])
 ]},
 {id:8,place:"Le François",label:"Passé composé · être",art:"francois",digit:"0",title:"Qui est arrivé sur la plage ?",text:[
  "Ana est arrivée à neuf heures. Elle est allée sur la plage. Plus tard, Léo et Yanis sont venus avec les jumelles. Les trois amis sont revenus ensemble avant midi."
 ],gloss:[["avant midi","vor zwölf Uhr mittags"],["ensemble","zusammen"]],tables:["etre"],tasks:[
  form("Choisis la forme qui convient",[
   ["Ana ___ à neuf heures.","est arrivée","a arrivé","est arrivé"],
   ["Elle ___ sur la plage.","est allée","a allé","est allé"],
   ["Léo et Yanis ___ avec les jumelles.","sont venus","ont venus","sont venues"],
   ["Ana et Éva ___ au ponton.","sont allées","ont allées","sont allés"],
   ["Sami et moi, nous ___ avant midi.","sommes revenus","avons revenus","sommes revenu"],
   ["Je parle d’Éva : elle ___ sur le ponton.","est montée","est monté","a monté"]
  ])
 ]},
 {id:9,place:"Le Carbet",label:"Mots croisés",art:"carbet",digit:"8",title:"Les mots du carnet",text:[
  "Certaines pages du carnet ont pris l’eau. Complète les mots qui manquent. Chaque mot apparaît dans les notes du voyage."
 ],tasks:[{type:"crossword",title:"Mots croisés · un mot par phrase",layout:[["CRABE", 3, 0, 0, 1], ["MER", 5, 1, 0, 1], ["PLAGE", 1, 2, 1, 0], ["PONTON", 1, 2, 0, 1], ["JUMELLES", 4, 5, 0, 1], ["TORTUE", 0, 6, 1, 0], ["RACINES", 0, 9, 0, 1], ["BARQUE", 2, 9, 0, 1], ["CARNET", 0, 11, 1, 0]],words:[
  ["TORTUE","Une ___ marine est remontée à la surface."],["PLAGE","Nous avons marché sur le sable à la ___."],
  ["BARQUE","Nous avons fait un tour dans une petite ___."],["CARNET","J’ai noté l’heure dans mon ___."],
  ["RACINES","Les ___ des palétuviers sont dans l’eau."],["PONTON","On marche sur le ___ pour s’approcher de l’eau."],
  ["MER","De l’eau salée et des vagues : la ___."],["JUMELLES","Pour mieux voir de loin, prends tes ___."],
  ["CRABE","Éva a vu un petit ___ avec deux pinces."]
 ]}]},
 {id:10,place:"Le Vauclin",label:"Finale · Lecture",art:"vauclin",digit:"9",title:"Le jour de la grande tortue",text:[
  "D’abord, je suis arrivée dans un petit village au bord de la mer. Près de la plage, j’ai vu une église. Devant l’église, un ponton avançait dans l’eau. Je suis montée sur le ponton avec mes jumelles.",
  "Puis j’ai aperçu une grande forme sombre au large. Elle est remontée à la surface pour respirer. J’ai vu la tête et les longues nageoires. C’était une tortue marine. Elle est restée en mer. Je l’ai observée de loin, sans quitter le ponton.",
  "Enfin, la tortue a plongé. J’ai noté l’heure et les détails du lieu dans mon carnet. En revenant sur la plage, j’ai dessiné l’église et le ponton. Voilà les deux repères pour retrouver le lieu. — Nora, récit fictif"
 ],gloss:[["une nageoire","eine Flosse"],["une forme sombre","eine dunkle Form"],["un repère","ein Orientierungspunkt"],["sans quitter","ohne zu verlassen"]],tasks:[
  form("Retrouve les indices dans le carnet",[
   ["Que voit-on près de la plage ?","Une église et un ponton.","Une mine et une barque.","Un phare et un volcan."],
   ["Qu’a pris Nora sur le ponton ?","Ses jumelles.","Un filet.","Un poisson."],
   ["Pourquoi la tortue est-elle remontée ?","Pour respirer.","Pour aller sur le ponton.","Pour manger des feuilles."],
   ["D’où Nora l’a-t-elle observée ?","Du ponton, à distance.","Depuis l’eau, à côté de la tortue.","Depuis le sommet du volcan."],
   ["Qu’a-t-elle dessiné à la fin ?","L’église et le ponton.","Une carte des routes.","Une barque et des racines."]
  ])
 ]},
 {id:11,place:"Rivière-Pilote",label:"★ Défi passé composé",art:"riviere-pilote",title:"Avoir ou être ?",text:[
  "Les amis de Léo ont rapporté six souvenirs. Choisis l’auxiliaire et la bonne forme du participe."
 ],tasks:[form("Relis chaque souvenir",[
  ["Ana et Éva ___ avant midi.","sont revenues","ont revenu","sont revenus"],
  ["Elles ___ des notes.","ont pris","sont prises","ont prises"],
  ["Sami ___ sur la plage.","est allé","a allé","est allée"],
  ["Léo ___ une tortue au large.","a aperçu","est aperçu","a apercevoir"],
  ["Les deux garçons ___ avec les jumelles.","sont venus","ont venus","sont venues"],
  ["On ___ de loin.","a observé","est observé","a observer"]
 ])]},
 {id:12,place:"Rivière-Salée",label:"★ Défi des expressions",art:"riviere-salee",title:"La fin qui va avec",text:[
  "Léo a préparé une sortie. Il vérifie ce qu’il a pris et les notes qu’il a écrites."
 ],tasks:[form("Choisis une suite logique",[
  ["Pour voir l’animal au loin, j’ai pris…","mes jumelles.","des racines.","mon vélo."],
  ["Pour ne pas déranger la tortue, on a…","gardé nos distances.","sorti la tortue de l’eau.","touché ses nageoires."],
  ["Pour ne pas oublier l’heure, j’ai…","pris des notes dans mon carnet.","fermé mon carnet sans écrire.","jeté mes notes."],
  ["Quand la tortue a eu besoin d’air, elle est…","remontée à la surface.","allée plus profond.","entrée dans le carnet."]
 ])]},
 {id:13,place:"Sainte-Luce",label:"★ Logique",art:"sainte-luce",title:"Quatre carnets d’observation",text:[
  "Quatre amis ont fait une sortie. Chacun a observé depuis un lieu différent, à une heure différente, avec un objet différent. Compare les indices."
 ],gloss:[["chacun","jede Person / jeder"],["ni… ni…","weder… noch…"]],tasks:[{type:"logic",title:"Les indices du carnet"}]}
];
export const mapsUrl="https://www.google.com/maps";
