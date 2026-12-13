export const vocabulary = [
 ["Léo a <b>pris une photo</b> de la falaise.","Léo hat ein Foto von der Klippe gemacht.","prendre → j’ai pris"],
 ["On voit <b>une falaise</b> blanche.","Man sieht eine weiße Klippe.","une falaise · die Klippe"],
 ["Dans <b>le brouillard</b>, je n’ai rien vu.","Im Nebel habe ich nichts gesehen.","le brouillard ↔ le ciel clair"],
 ["Tu as <b>vu quelque chose</b> ?","Hast du etwas gesehen?","quelque chose ↔ rien"],
 ["Je <b>n’ai rien trouvé</b> dans mon sac.","Ich habe nichts in meiner Tasche gefunden.","trouver → j’ai trouvé"],
 ["Nous avons <b>fait un tour en barque</b>.","Wir haben eine Bootsfahrt gemacht.","une barque · ein kleines Boot"],
 ["Elle <b>n’est jamais montée</b> dans une barque.","Sie ist noch nie in ein kleines Boot gestiegen.","monter → elle est montée"],
 ["Ils <b>n’ont pas entendu</b> les mouettes.","Sie haben die Möwen nicht gehört.","une mouette · entendre → entendu"],
 ["J’<b>attends que le brouillard se lève</b>.","Ich warte, bis sich der Nebel hebt.","attendre · warten"],
 ["Le bus <b>ne passe plus</b> ici.","Der Bus fährt hier nicht mehr vorbei.","encore ↔ ne… plus"],
 ["À la mine, on a <b>extrait du charbon</b>.","Im Bergwerk hat man Kohle abgebaut.","le charbon · extraire → extrait"],
 ["Il a <b>attrapé un hareng</b> au carnaval.","Er hat beim Karneval einen Hering gefangen.","attraper · fangen / schnappen"]
];

const form = (title, items) => ({type:"quiz",title,items});
const order = (title, items) => ({type:"order",title,items});
const negChoices = ["ne… pas","ne… plus","ne… jamais","ne… rien"];
export const missions = [
 {id:1,place:"Lille",label:"Départ",art:"lille",title:"La photo sans légende",text:[
  "À Lille, Léo a trouvé une vieille photo dans son carnet. Il voit une falaise blanche au bord de la mer. Mais au dos de la photo, il n’y a rien : pas de date et pas de nom.",
  "Visite les stations pour aider Léo. Note les chiffres GPS sur ta feuille. À la fin, entre les coordonnées pour retrouver le lieu de la photo."
 ],gloss:[["une légende","eine Bildunterschrift"],["au dos","auf der Rückseite"],["une falaise","eine Klippe"],["il n’y a rien","es gibt nichts"]],tasks:[
  form("Comprends la mission",[
   ["Qu’est-ce que Léo a trouvé ?","Une photo.","Une carte de bus.","Un billet."],
   ["Qu’est-ce qui manque au dos de la photo ?","La date et le nom du lieu.","Le nom de Léo.","Le prix de la photo."],
   ["Que faut-il noter sur la feuille ?","Les chiffres GPS.","Le prix du bus.","Les prénoms."]
  ])
 ]},
 {id:2,place:"Arras",label:"Vocabulaire en images",art:"arras",digit:"9",title:"Les mots de la photo",text:[
  "Mina a pris une photo au bord de la mer. Au début, il y a eu beaucoup de brouillard : elle n’a rien vu. Puis elle a entendu une mouette. Quand le brouillard s’est levé, elle a vu la falaise et un panneau."
 ],gloss:[["le brouillard","der Nebel"],["une mouette","eine Möwe"],["un panneau","ein Schild"],["se lever (brouillard)","sich heben (Nebel)"]],tasks:[
  {type:"images",title:"Les images et les mots",items:[
   ["falaise","weiße Steilklippe am Meer","une falaise"],["brouillard","Küste im dichten Nebel","le brouillard"],["barque","kleines Ruderboot","une barque"],["photo","eine alte Fotografie aus Papier","une photo"],["mouette","eine Möwe auf einem Felsen","une mouette"],["panneau","ein Wegweiser","un panneau"]
  ]},
  form("Retrouve les mots du récit",[
   ["Au début, pourquoi Mina n’a-t-elle rien vu ?","À cause du brouillard.","À cause du panneau.","À cause de la mouette."],
   ["Qu’est-ce qu’elle a entendu ?","Une mouette.","Un bus.","Une barque."],
   ["À la fin, qu’est-ce qu’elle a vu ?","La falaise et un panneau.","Une rue et un bus.","Une clé et un sac."]
  ])
 ]},
 {id:3,place:"Lewarde",label:"Landeskunde · mine",art:"lewarde",digit:"2",title:"Du charbon au musée",text:[
  "À Lewarde, dans le Nord de la France, il y avait une mine de charbon. Les mineurs descendaient sous terre pour travailler. Le charbon remontait à la surface.",
  "Aujourd’hui, on n’extrait plus de charbon dans cette ancienne mine. Le lieu est devenu un musée. On peut découvrir le travail des mineurs et les machines qu’ils ont utilisées."
 ],gloss:[["la mine","das Bergwerk"],["le charbon","die Kohle"],["sous terre","unter der Erde"],["extraire","abbauen"],["devenu","geworden"]],source:["Centre Historique Minier de Lewarde","https://www.chm-lewarde.com/fr/le-centre-historique-minier/presentation-et-missions/"],tasks:[
  form("Avant et aujourd’hui",[
   ["Qu’est-ce qu’on a extrait dans la mine ?","Du charbon.","Du sel.","Du sable."],
   ["Où travaillaient les mineurs ?","Sous terre.","Sur des bateaux.","Dans un hôtel."],
   ["Que trouve-t-on dans l’ancienne mine aujourd’hui ?","Un musée.","Un port.","Une école."],
   ["Quel mot signifie « nicht mehr » ?","plus","jamais","rien"]
  ])
 ]},
 {id:4,place:"Amiens",label:"Landeskunde · hortillonnages",art:"amiens",digit:"4",title:"Des jardins au milieu de l’eau",text:[
  "À Amiens, les hortillonnages sont des jardins entre des canaux. On y cultive des légumes et des fleurs. On peut découvrir les jardins en barque.",
  "Samedi, j’ai fait un tour en barque avec mon frère. Il m’a demandé : « Tu as déjà fait un tour ici ? » J’ai répondu : « Non, je n’ai jamais fait de tour ici. » Au départ, j’ai regardé l’eau. Plus loin, j’ai vu des jardins et j’ai pris une photo. — Maya"
 ],gloss:[["un canal / des canaux","ein Kanal / Kanäle"],["cultiver","anbauen"],["une barque","ein kleines Boot"],["déjà","schon einmal"]],source:["Amiens Tourisme","https://www.amiens-tourisme.com/incontournables/les-hortillonnages/"],tasks:[
  form("La visite de Maya",[
   ["Où se trouvent les jardins ?","Entre des canaux.","Sous terre.","Sur une falaise."],
   ["Comment Maya a-t-elle visité les jardins ?","En barque.","En bus.","En train."],
   ["Est-ce qu’elle avait déjà fait le tour avant samedi ?","Non, jamais.","Oui, trois fois.","Oui, avec ses parents."],
   ["Qu’est-ce qu’elle a fait plus loin ?","Elle a pris une photo.","Elle a attrapé un poisson.","Elle a acheté une barque."]
  ])
 ]},
 {id:5,place:"Dunkerque",label:"Landeskunde · carnaval",art:"dunkerque",digit:"9",title:"Au carnaval, des harengs !",text:[
  "Pendant le carnaval de Dunkerque, il y a des défilés, de la musique et des costumes. Une tradition se passe devant l’hôtel de ville : on lance des harengs depuis le balcon.",
  "J’ai mis un grand chapeau et j’ai attendu avec mes amis. J’ai essayé d’attraper un hareng, mais je n’ai rien attrapé. Mon ami Tom en a attrapé un. Il a fait une photo avec son poisson. — Yanis"
 ],gloss:[["un défilé","ein Umzug"],["un hareng","ein Hering"],["l’hôtel de ville","das Rathaus"],["depuis le balcon","vom Balkon aus"],["attraper","fangen"]],source:["Dunkerque Tourisme","https://www.dunkerque-tourisme.fr/offres/beffroi-de-lhotel-de-ville-dunkerque-fr-2899298/"],tasks:[
  form("Une tradition de Dunkerque",[
   ["Qu’est-ce qu’on lance ?","Des harengs.","Des chapeaux.","Des pommes."],
   ["D’où lance-t-on les harengs ?","Du balcon de l’hôtel de ville.","Du toit d’un bus.","D’un bateau."],
   ["Qui a attrapé un poisson ?","Tom.","Yanis.","Personne."],
   ["Qu’est-ce que Yanis a attrapé ?","Rien.","Un chapeau.","Un hareng."]
  ])
 ]},
 {id:6,place:"Boulogne-sur-Mer",label:"Négation · présent",art:"boulogne",digit:"7",title:"Pas, plus, jamais ou rien ?",text:[
  "Manon cherche des mots pour parler de quatre situations : quelque chose est faux, une habitude a changé, une chose n’est jamais arrivée, ou il n’y a rien."
 ],gloss:[["une habitude","eine Gewohnheit"],["a changé","hat sich geändert"]],tables:["present"],tasks:[
  {type:"quiz",title:"Quel sens correspond à la situation ?",pool:negChoices,items:[
   ["Aujourd’hui, le musée est fermé. Aujourd’hui, je ___ visite ___ le musée.","ne… pas"],
   ["Avant, une navette passait ici. Maintenant, elle ___ passe ___ ici.","ne… plus"],
   ["Lina prend le bateau zéro fois par an. Elle ___ prend ___ le bateau.","ne… jamais"],
   ["Le sac est vide. Sami ___ trouve ___ dans son sac.","ne… rien"],
   ["Avant, Yanis portait des lunettes. Depuis deux ans, il ___ en porte ___.","ne… plus"],
   ["Il y a un brouillard très épais. Je ___ vois ___ devant moi.","ne… rien"]
  ]},
  form("Construis la phrase",[
   ["Le bateau est à gauche. Le bateau…","n’est pas à droite.","ne est pas à droite.","n’est à droite pas."],
   ["À 19 heures, il n’y a plus de visite. Le musée…","ne propose plus de visite à cette heure.","ne plus propose de visite à cette heure.","ne propose de visite plus à cette heure."],
   ["On ne voit aucune lumière.","On ne voit rien.","On ne rien voit.","On voit ne rien."]
  ])
 ]},
 {id:7,place:"Saint-Omer",label:"Dialogue à remettre en ordre",art:"saint-omer",digit:"0",title:"Tu as vu quelque chose ?",text:[
  "Pendant une sortie, Léo et Élise ont attendu près d’un canal. Ils ont voulu prendre des photos, mais il y a eu du brouillard. Remets leur dialogue dans l’ordre."
 ],gloss:[["attendre","warten"],["se lever (brouillard)","den Nebel lichten"],["un instant","einen Moment"]],tasks:[
  order("Remets le dialogue dans l’ordre",[
   "Léo : Voilà le canal ! Tu as vu quelque chose dans le brouillard ?",
   "Élise : Non, je n’ai rien vu. Et toi, tu as entendu la barque ?",
   "Léo : Non, je n’ai pas entendu la barque. Tu as déjà fait un tour ici ?",
   "Élise : Non, je n’ai jamais fait de tour ici. On peut attendre un instant ?",
   "Léo : Oui, attendons. Regarde, je ne vois plus de brouillard près du pont !",
   "Élise : Tu as raison. Maintenant, je vois la barque. Je vais prendre une photo."
  ]),
  form("Trois réponses du dialogue",[
   ["Qu’est-ce qu’Élise a vu au début ?","Elle n’a rien vu.","Elle a vu le pont.","Elle a vu la barque."],
   ["Léo a-t-il entendu la barque ?","Non, il n’a pas entendu la barque.","Oui, il l’a entendue.","Oui, il a entendu deux barques."],
   ["À la fin, qu’est-ce que Léo ne voit plus près du pont ?","Le brouillard.","L’eau.","Le canal."]
  ])
 ]},
 {id:8,place:"Lens",label:"Négation · passé composé",art:"lens",digit:"9",title:"Les mots autour de l’auxiliaire",text:[
  "Inès est arrivée au musée, mais sa classe n’est pas arrivée avec elle. Pendant la visite, elle n’a rien acheté. Son ami Noé lui a dit : « Moi, je n’ai jamais visité ce musée. »"
 ],gloss:[["l’auxiliaire","das Hilfsverb"],["pendant","während"]],tables:["passe"],tasks:[
  form("Choisis la phrase correcte",[
   ["Inès a pris une photo ? → non","Inès n’a pas pris de photo.","Inès n’a pris pas de photo.","Inès ne pas a pris de photo."],
   ["Elles sont arrivées à huit heures ? → non","Elles ne sont pas arrivées à huit heures.","Elles ne sont arrivées pas à huit heures.","Elles ne pas sont arrivées à huit heures."],
   ["Tu as déjà vu la mer ici ? → jamais","Je n’ai jamais vu la mer ici.","Je n’ai vu jamais la mer ici.","Je ne jamais ai vu la mer ici."],
   ["Vous avez entendu quelque chose ? → rien","Nous n’avons rien entendu.","Nous n’avons entendu rien.","Nous ne rien avons entendu."],
   ["Il a encore pris le bus après lundi ? → plus","Il n’a plus pris le bus après lundi.","Il n’a pris plus le bus après lundi.","Il ne plus a pris le bus après lundi."],
   ["Léa est déjà montée dans une barque ? → jamais","Elle n’est jamais montée dans une barque.","Elle n’est montée jamais dans une barque.","Elle ne jamais est montée dans une barque."]
  ])
 ]},
 {id:9,place:"Calais",label:"Mots croisés",art:"calais",digit:"9",title:"Des mots dans le brouillard",text:[
  "Léo a relu ses notes. Plusieurs mots manquent. Remplis la grille avec les mots du voyage et des négations."
 ],tasks:[{type:"crossword",title:"Mots croisés · un mot par phrase",layout:[["FALAISE", 4, 0, 0, 1], ["PAS", 3, 1, 1, 0], ["BARQUE", 1, 3, 0, 1], ["JAMAIS", 0, 4, 1, 0], ["MER", 3, 6, 1, 0], ["MOUETTE", 3, 6, 0, 1], ["RIEN", 5, 6, 0, 1], ["PHOTO", 0, 10, 1, 0], ["PLUS", 0, 10, 0, 1]],words:[
  ["FALAISE","Une grande paroi blanche au bord de la mer."],["PHOTO","J’ai pris une ___ de la mer."],
  ["RIEN","Dans le brouillard, je n’ai ___ vu."],["JAMAIS","Tu as déjà pris la barque ? Non, ___."],
  ["PLUS","Avant le bus passait ici. Il ne passe ___ ici."],["MER","Des vagues et de l’eau salée : la ___."],
  ["BARQUE","Nous avons fait un tour dans une petite ___."],["MOUETTE","J’ai entendu un oiseau au bord de la mer : une ___."],
  ["PAS","La visite n’a ___ commencé à huit heures."]
 ]}]},
 {id:10,place:"Wissant",label:"Finale · Lecture",art:"wissant",digit:"0",title:"Au bout du sentier",text:[
  "Dimanche, Malik est parti de Wissant avec sa sœur Ana. Ils ont suivi un sentier près de la mer. Au début, le brouillard a tout caché. Ana a demandé : « Tu as vu quelque chose ? » Malik a répondu : « Non, je n’ai rien vu. Mais j’ai entendu des mouettes. »",
  "Un peu plus tard, le ciel est devenu plus clair. Ils n’ont plus vu de brouillard devant eux. Ils ont vu la mer, une longue falaise blanche et une grande colonne de pierre en haut. Ana n’a jamais oublié cette vue.",
  "Malik a pris une photo de la falaise. Ana n’a pas pris de photo : elle a préféré dessiner le paysage. En rentrant à Wissant, ils ont mis la photo et le dessin dans le même carnet."
 ],gloss:[["un sentier","ein Pfad"],["cacher","verdecken"],["devenu plus clair","heller geworden"],["une colonne de pierre","eine Steinsäule"],["en rentrant","auf dem Rückweg / bei der Rückkehr"]],tasks:[
  form("Lis et vérifie les détails",[
   ["D’où sont partis Malik et Ana ?","De Wissant.","D’Amiens.","De Lille."],
   ["Au début, qu’est-ce que Malik a vu ?","Il n’a rien vu.","Il a vu la colonne.","Il a vu une barque."],
   ["Qu’est-ce que Malik a entendu ?","Des mouettes.","Un train.","De la musique."],
   ["Qu’est-ce que les deux enfants ont vu après le brouillard ?","La mer, une falaise blanche et une colonne.","Des jardins et des canaux.","Un musée et un bus."],
   ["Qui n’a pas pris de photo ?","Ana.","Malik.","Les deux."]
  ])
 ]},
 {id:11,place:"Cambrai",label:"★ Défi passé composé",art:"cambrai",title:"Une journée, quatre négations",text:[
  "Lina et Noé se rappellent leur sortie. Aide-les à raconter ce qu’ils n’ont pas fait."
 ],tasks:[form("Lis la situation et choisis",[
  ["Ils devaient prendre le bus, mais ils ont marché.","Ils n’ont pas pris le bus.","Ils n’ont rien pris du tout.","Ils n’ont jamais marché."],
  ["Avant mardi, Lina n’a vu la mer à aucun moment de sa vie.","Avant mardi, Lina n’a jamais vu la mer.","Avant mardi, Lina n’a plus vu la mer.","Avant mardi, Lina n’a pas regardé la mer mardi."],
  ["Ils ont cherché un panneau. Aucun panneau et aucun objet sur le chemin.","Ils n’ont rien trouvé.","Ils n’ont plus rien à manger.","Ils n’ont jamais marché."],
  ["Après la fin de la pluie, Noé a enlevé son manteau et l’a gardé dans son sac.","Noé n’a plus porté son manteau après la pluie.","Noé n’a jamais porté son manteau.","Noé n’a rien mis dans son sac."]
 ])]},
 {id:12,place:"Saint-Quentin",label:"★ Défi des répliques",art:"saint-quentin",title:"Quelle réponse va avec la question ?",text:[
  "Au retour d’une sortie, les amis de Léo lui posent des questions sur les photos et le trajet."
 ],tasks:[form("Choisis la réponse qui garde le sens",[
  ["Tu as entendu quelque chose ? — Aucun bruit.","Non, je n’ai rien entendu.","Non, je n’ai plus de photo.","Non, je ne suis jamais arrivé."],
  ["Tu prends encore le bus pour aller à l’école ? — Maintenant, j’y vais à pied.","Non, je ne prends plus le bus.","Non, je n’ai jamais vu de bus.","Non, je ne vois rien."],
  ["Tu as déjà visité la mine ? — Ce sera ma première visite.","Non, je n’ai jamais visité la mine.","Non, je ne suis plus à la mine.","Non, je ne visite rien."],
  ["La barque est arrivée à 8 h ? — Elle est arrivée à 9 h.","Non, elle n’est pas arrivée à 8 h.","Non, elle n’est jamais arrivée.","Non, elle n’arrive plus ici."]
 ])]},
 {id:13,place:"Le Touquet",label:"★ Logique",art:"touquet",title:"Quatre carnets au bord de la mer",text:[
  "Quatre amis sont allés en ville. Chacun a visité un lieu à une heure différente et a pris un objet différent. Les phrases négatives t’aident à éliminer des possibilités."
 ],gloss:[["chacun","jede Person / jeder"],["ni… ni…","weder… noch…"]],tasks:[{type:"logic",title:"Les indices du carnet"}]}
];

export const mapsUrl = "https://www.google.com/maps";
