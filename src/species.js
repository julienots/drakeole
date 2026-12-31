// Bestiaire original : id|nom|type(D dragon,M monstre,G dieu)|éléments|rareté|gabarit|traits|légende
const RAW=`
braisillon|Braisillon|D|br|0|drake|h:courbe,c:flamme,w:cuir,t:fleche,p:degrade|Il éternue des braises et s'en excuse toujours.
ondrelle|Ondrelle|D|ma|0|drake|o:nageoire,c:voile,w:cuir,t:nageoire,p:ecume,gl:1,s:.8|Elle dort la tête sous l'eau et ronfle en bulles.
moussaud|Moussaud|D|se|0|drake|h:bois,c:feuilles,w:feuille,t:feuille,p:taches,f:1.1|Au printemps, des oiseaux nichent dans ses bois.
crepitou|Crépitou|D|or|0|drake|h:eclair,c:pics,w:cuir,t:dard,p:rayures,f:.88|Sa mue est toujours prête avant la foudre.
frimelin|Frimelin|D|gi|0|drake|h:cristal,c:cristaux,w:cuir,t:cristal,p:ecume|Son souffle dessine des fougères sur les vitres.
caillebosse|Caillebosse|D|ro|0|drake|h:belier,c:plaques,w:cuir,t:masse,p:plaques,f:1.28,n:.75,ws:.75|Il mange du gravier, il en redemande.
ombrillon|Ombrillon|D|nu|0|drake|h:lames,c:pics,w:cuir,t:fleche,p:etoiles,f:.86,n:1.15|Il disparaît quand on prononce son nom.
aurorin|Aurorin|D|au|0|drake|h:licorne,c:plumes,w:plumes,t:plumes,p:degrade|Le coq de l'archipel, en plus ponctuel.
runelin|Runelin|D|ar|0|drake|h:couronne,c:cristaux,w:fee,t:cristal,p:spirales,f:.92|Il relit chaque nuit les signes de ses propres flancs.
zephyrin|Zéphyrin|D|ve|0|drake|o:plume,c:criniere,w:plumes,t:plumes,p:rayures,f:.82,n:1.2|Trop léger pour rester en place plus d'une minute.
tisonnard|Tisonnard|M|br|0|bete|hd:felin,o:pointe,c:flamme,t:flamme,p:taches|Un renard de forge qui garde les foyers éteints.
bullorbe|Bullorbe|M|ma|0|esprit|p:ecume,gl:1,c:voile|Une goutte de mer qui a refusé de retomber.
racinard|Racinard|M|se|0|brute|h:bois,c:feuilles,p:plaques,t:non,x:barbe|Il marche un jour par an, et choisit bien son jour.
voltaupe|Voltaupe|M|or|0|bete|hd:felin,o:longue,c:pics,t:dard,p:rayures,l:.7,f:1.15|Creuse en zigzag, comme il se doit.
givroul|Givroul|M|gi|0|brute|h:belier,c:criniere,p:uni,sk:.05,x:barbe,t:non|Ses câlins durent jusqu'au dégel.
gravelourd|Gravelourd|M|ro|0|carapace|c:cristaux,p:plaques,t:masse|On a planté trois villages sur son dos, sans le lui dire.
chuchombre|Chuchombre|M|nu|0|esprit|h:courbe,p:etoiles,lueur:1|Il répète les secrets, mais à l'envers.
lumiole|Lumiole|M|au|0|insecte|w:fee,p:degrade,c:plumes|Elle guide les perdus, puis se perd elle-même.
glyphene|Glyphène|M|ar|0|esprit|p:spirales,x:halo+orbes,tent:5|Une phrase oubliée qui a pris corps.
plumevent|Plumevent|M|ve|0|oiseau|o:plume,w:plumes,t:plumes,c:plumes,p:rayures|Il vole le vent, au sens propre.
lavandre|Lavandre|D|br,se|1|drake|h:bois,c:flamme,w:feuille,t:flamme,p:taches|Le feu l'habite sans jamais brûler ses feuilles.
laveroc|Laveroc|D|br,ro|1|drake|h:belier,c:plaques,w:cuir,t:masse,p:fissures,f:1.3,n:.8,x:volcan|Une éruption qui a appris à s'asseoir.
vaporynx|Vaporynx|D|br,ma|1|serpent|h:courbe,c:voile,t:nageoire,p:ecume,x:moustaches|Où il passe, la mer bout et la vue se brouille.
foudrelame|Foudrelame|D|br,or|1|wyverne|h:eclair,c:pics,w:cuir,t:dard,p:rayures|Il arrive avant son propre bruit.
cendrelune|Cendrelune|D|br,nu|1|wyverne|h:lames,c:flamme,w:cuir,t:fleche,p:fissures,f:.9|Ses cendres retombent en étoiles froides.
solflamme|Solflamme|D|br,au|1|drake|h:couronne,c:flamme,w:plumes,t:flamme,p:degrade,n:1.2|Il croit sincèrement que le soleil l'imite.
marecage|Mareclos|D|ma,se|1|drake|o:nageoire,c:bolets,w:feuille,t:feuille,p:taches,f:1.2,l:.8|Les grenouilles l'ont élu à l'unanimité.
abyssombre|Abyssombre|D|ma,nu|1|serpent|h:lames,c:pics,t:fleche,p:etoiles,x4:1,x:moustaches|Quatre yeux, et il ne cligne jamais du dernier.
corallys|Corallys|D|ma,ar|1|drake|h:couronne,o:nageoire,c:cristaux,w:fee,t:nageoire,p:spirales,gl:1|Un récif entier chante quand elle respire.
glacemer|Banquisard|D|ma,gi|1|drake|h:cristal,c:voile,w:cuir,t:nageoire,p:ecume,f:1.2|Il casse la glace, dans tous les sens du terme.
orageon|Tempestral|D|ma,or|1|serpent|h:eclair,c:voile,t:dard,p:rayures,x:moustaches+barbe|Les marins lui offrent des paratonnerres.
argilon|Limonard|D|ma,ro|1|drake|h:fourche,c:plaques,w:cuir,t:nageoire,p:plaques,f:1.25,l:.8|Il sèche au soleil et se fissure de plaisir.
fulgurame|Fulgurame|D|se,or|1|drake|h:bois,c:pics,w:feuille,t:dard,p:rayures,f:.9|Chaque éclair lui fait pousser une branche.
givrepin|Givrepin|D|se,gi|1|drake|h:bois,c:cristaux,w:feuille,t:cristal,p:uni|Il garde ses aiguilles tout l'hiver, par fierté.
montaruche|Montaruche|D|se,ro|1|drake|h:belier,c:bolets,w:cuir,t:masse,p:plaques,f:1.35,x:arbre,ws:.8|Une colline avec un avis sur tout.
belladrake|Belladrake|D|se,nu|1|wyverne|h:courbe,c:feuilles,w:feuille,t:dard,p:taches|Jolie, parfumée, et déconseillée.
floraurore|Floraurore|D|se,au|1|drake|h:bois,c:feuilles,w:fee,t:plumes,p:degrade,x:fleurs,doux:1|Elle fleurit à l'aube et boude au crépuscule.
electrosel|Quartzéclair|D|or,ro|1|drake|h:eclair,c:cristaux,w:cristal,t:masse,p:fissures|On l'allume en le frottant. Il déteste ça.
noctonnerre|Noctonnerre|D|or,nu|1|wyverne|h:lames,c:pics,w:cuir,t:dard,p:fissures|La nuit gronde, c'est lui qui rêve.
plasmage|Plasmage|D|or,ar|1|drake|h:couronne,c:pics,w:cristal,t:cristal,p:spirales|Il a calculé la foudre, puis il l'a corrigée.
bourraske|Bourraske|D|or,ve|1|wyverne|h:eclair,o:plume,c:criniere,w:plumes,t:plumes,p:rayures|Pas méchant, juste très mal coiffé.
glacieroc|Glacieroc|D|gi,ro|1|drake|h:fourche,c:cristaux,w:cuir,t:masse,p:plaques,f:1.35,n:.75|Il avance d'un mètre par siècle, sauf à l'heure du repas.
boreal|Boréalys|D|gi,au|1|serpent|h:couronne,c:plumes,t:plumes,p:degrade,x:moustaches,gl:1|Les nuits claires, on le prend pour le ciel.
hivernuit|Hivernuit|D|gi,nu|1|wyverne|h:cristal,c:criniere,w:cuir,t:cristal,p:etoiles|Il collectionne les silences d'après la neige.
blizzaile|Blizzaile|D|gi,ve|1|drake|h:cristal,o:plume,c:criniere,w:plumes,t:plumes,p:uni,n:1.2|Ses plumes sont des flocons très patients.
obsidrak|Obsidrak|D|ro,nu|1|drake|h:fourche,c:cristaux,w:cuir,t:masse,p:fissures,f:1.2|Taillé dans une nuit sans lune.
topazor|Topazor|D|ro,au|1|drake|h:couronne,c:plaques,w:cristal,t:cristal,p:plaques,f:1.15,gl:1|Son trésor, c'est lui.
eclipson|Éclipson|D|nu,au|1|drake|h:lames,c:plumes,w:plumes,t:fleche,p:rayures,x:halo|Moitié jour, moitié nuit, toujours en désaccord.
songeraile|Songeraile|D|nu,ar|1|drake|h:couronne,c:criniere,w:fee,t:plumes,p:etoiles,f:.88|Il traverse les rêves et emporte les chaussettes.
murmurevent|Alizéon|D|ve,au|1|serpent|h:licorne,c:plumes,t:plumes,p:degrade,x:moustaches|Quand il passe, les cloches sonnent seules.
charboar|Charboar|M|br,ro|1|bete|hd:trapu,o:pointe,c:flamme,t:flamme,p:fissures,def:1,f:1.35,l:.8|Il charge d'abord, réfléchit rarement.
crabolame|Crabolame|M|ma,ro|1|insecte|p:plaques,c:cristaux,f:1.2,hs:1.8|Il marche de côté, mais frappe tout droit.
lianthrope|Lianthrope|M|se,nu|1|brute|hd:felin,o:pointe,c:criniere,p:rayures,t:feuille,def:1,arm:1.1|La pleine lune le fait pousser.
electrigre|Électrigre|M|or,ve|1|bete|hd:felin,o:pointe,c:criniere,t:dard,p:rayures,l:1.1,x:collier|Son ronronnement alimente un phare.
mammoroc|Mammoroc|M|gi,ro|1|bete|hd:trapu,o:chauve,c:criniere,t:masse,p:uni,def:1,f:1.5,l:.95,hs:1.6,x:barbe|Il n'oublie rien, surtout pas les dettes.
hibouclair|Hiboréon|M|au,ar|1|oiseau|h:couronne,o:plume,w:plumes,t:plumes,p:etoiles,f:1.2,n:.5,e:1.35|Il connaît la réponse, il attend la question.
toxiflore|Toxiflore|M|se,ar|1|esprit|c:feuilles,p:taches,x:fleurs,tent:7|Son parfum endort les armées et les bébés.
scarabor|Scarabor|M|au,ro|1|insecte|h:fourche,p:plaques,c:plaques,f:1.3,gl:1|Il pousse le soleil quand personne ne regarde.
medusoir|Médusoir|M|ma,nu|1|esprit|p:etoiles,x:halo,tent:9,q:1.5,lueur:1|Plus elle est belle, plus il faut reculer.
rafalion|Rafalion|M|ve,br|1|bete|hd:felin,o:pointe,c:flamme,t:flamme,p:degrade,w:plumes,x:collier|Un rugissement suffit à lever la voile.
corbrume|Corbrume|M|nu,ve|1|oiseau|w:plumes,t:plumes,c:plumes,p:uni,f:.85,x3:1,o:plume|Trois yeux : hier, demain, et ton goûter.
golemousse|Golemousse|M|ro,se|1|brute|c:bolets,p:plaques,x:armure+fleurs,f:1.25,t:non,arm:1.2|Bâti pour la guerre, reconverti dans le jardinage.
phenixar|Phénicendre|M|br,au|2|oiseau|h:couronne,o:plume,w:plumes,t:plumes,c:flamme,p:degrade,n:1.35,l:1.2,q:1.7|Il meurt chaque soir avec beaucoup de théâtre.
leviathys|Léviathys|D|ma,nu|2|serpent|h:fourche,c:voile,t:nageoire,p:fissures,x:moustaches+ailettes,f:1.35,z:1.12|Les cartes s'arrêtent là où il commence.
sylvarque|Sylvarque|D|se,au|2|drake|h:bois,c:feuilles,w:feuille,t:feuille,p:spirales,x:arbre+fleurs,hs:1.4,z:1.1|Une forêt l'accompagne, par politesse.
fulmirex|Fulmirex|D|or,br|2|wyverne|h:eclair,c:pics,w:cuir,t:dard,p:fissures,x:armure,f:1.15,z:1.1|Roi des orages, élu par ses propres éclairs.
glaciarque|Glaciarque|D|gi,ar|2|drake|h:cristal,c:cristaux,w:cristal,t:cristal,p:spirales,x:orbes,n:1.15,z:1.08|Son trône fond chaque été. Il en change.
titanoroc|Titanoroc|D|ro,br|2|drake|h:fourche,c:cristaux,w:cuir,t:masse,p:fissures,x:volcan+armure,f:1.5,n:.7,ws:.9,z:1.15|Il s'est couché une fois. On a appelé ça une montagne.
necrombre|Nécrombre|D|nu,gi|2|wyverne|h:couronne,c:pics,w:cuir,t:dard,p:fissures,f:.85,x4:1,z:1.06,lueur:1|Il a oublié de mourir, puis il a pris goût.
seraphael|Clairciel|D|au,ve|2|drake|h:licorne,c:plumes,w:plumes,t:plumes,p:spirales,x:halo+collier,n:1.2,z:1.05,doux:1|Même ses ombres sont lumineuses.
chronodrake|Chronoptère|D|ar,au|2|drake|h:belier,c:plaques,w:cristal,t:cristal,p:spirales,x:orbes+halo,z:1.08|Il a déjà lu cette phrase demain.
cyclonid|Cyclonide|D|ve,or|2|serpent|h:lames,c:criniere,t:plumes,p:spirales,x:moustaches+barbe+orbes,z:1.12|L'œil du cyclone, c'est lequel des deux ?
kraquelune|Kraquelune|M|ma,ar|2|esprit|h:couronne,p:etoiles,x:orbes+halo,tent:9,q:1.7,z:1.15,x3:1|La marée monte quand il soupire.
cerbraise|Triplecroc|M|br,nu|2|bete|hd:felin,o:pointe,c:flamme,t:flamme,p:fissures,def:1,x:armure+collier,x4:1,f:1.2,z:1.12|Il garde une porte, il ne sait plus laquelle.
yggdrome|Vieuxchêne|M|se,ro|2|brute|h:bois,c:feuilles,p:plaques,x:arbre+armure+barbe,f:1.35,hs:1.5,z:1.18,t:non,arm:1.2|Il a connu l'archipel quand c'était un caillou.
tarasquor|Bastionarque|M|ro,or|2|carapace|h:eclair,c:cristaux,p:fissures,t:masse,x:armure,f:1.3,z:1.15|Forteresse à louer, caractère compris.
wendigel|Hurlegivre|M|gi,nu|2|brute|hd:felin,h:bois,c:criniere,p:rayures,def:1,f:.95,l:1.2,z:1.14,hs:1.4,lueur:1,t:non,arm:1.1|Ce n'est pas le vent que tu entends.
mantisoie|Mantesoie|M|ve,se|2|insecte|h:lames,w:feuille,p:rayures,c:feuilles,n:1.3,z:1.12|Elle s'incline avant de frapper. Toujours.
simurane|Simurane|M|ve,ar|2|oiseau|h:couronne,o:plume,w:plumes,t:plumes,c:plumes,p:spirales,x:halo+collier,n:1.4,q:1.8,z:1.1|Chaque plume est un poème qu'elle refuse de lire.
sphinxame|Énigmarque|M|au,nu|2|bete|hd:felin,h:couronne,o:pointe,c:criniere,w:plumes,t:plumes,p:rayures,x:collier+orbes,z:1.12|Bonne réponse ou mauvaise, il sourit pareil.
gorgolune|Gargolune|M|ro,nu|2|brute|h:courbe,o:chauve,w:cuir,c:pics,p:plaques,t:fleche,def:1,z:1.08,f:.95|Pierre le jour, commère la nuit.
hydrelis|Hydrelis|D|ma,se|2|serpent|h:bois,c:feuilles,t:feuille,p:taches,x:moustaches+fleurs+ailettes,z:1.1|Coupe une fleur, il en repousse deux.
ferroflamme|Forgecœur|M|br,or|2|brute|h:fourche,c:flamme,p:fissures,x:volcan+armure,f:1.2,z:1.12,t:non,arm:1.35|Son cœur bat à coups de marteau.
opalynx|Opalynx|M|gi,au|2|bete|hd:felin,h:cristal,o:pointe,c:cristaux,t:plumes,p:etoiles,x:collier,f:.88,l:1.15,z:1.05,gl:1|Neuf vies, neuf couleurs.
aeroleviath|Baleinéole|M|ve,ma|2|carapace|o:nageoire,c:voile,p:ecume,t:nageoire,x:ailettes,f:1.35,l:.6,z:1.18,doux:1|Elle broute les nuages et pleut quand elle rit.
solarion|Solarion|D|br,au,ar|3|drake|h:couronne,c:flamme,w:plumes,t:flamme,p:spirales,x:halo+orbes+collier,n:1.2,z:1.2,hs:1.3|Le premier feu, celui qui a donné l'idée aux autres.
abyssarch|Abyssarque|D|ma,nu,ar|3|serpent|h:bois,c:voile,t:nageoire,p:etoiles,x:moustaches+barbe+orbes+ailettes,f:1.35,z:1.25,x4:1|Il porte un océan entier sous les paupières.
gaiadrak|Terramère|D|se,ro,au|3|drake|h:bois,c:feuilles,w:feuille,t:masse,p:plaques,x:arbre+fleurs+armure,f:1.45,z:1.28,hs:1.4|Elle a élevé les montagnes, et ça se voit.
fulgurion|Astrofoudre|D|or,ar,ve|3|wyverne|h:eclair,c:pics,w:cristal,t:dard,p:fissures,x:orbes+halo,z:1.2,hs:1.4|Une constellation tombée du mauvais côté.
cryonarque|Hiémarque|D|gi,nu,ve|3|wyverne|h:couronne,c:cristaux,w:plumes,t:cristal,p:etoiles,x:collier+orbes,z:1.22,hs:1.5|L'hiver lui demande la permission.
nihilith|Nihilith|D|nu,ar,ro|3|drake|h:lames,c:cristaux,w:cuir,t:fleche,p:fissures,x:orbes+armure,z:1.2,x4:1,lueur:1,hs:1.4|Là où il se pose, il manque quelque chose.
aurochryse|Aurochryse|D|au,ro,or|3|drake|h:belier,c:plaques,w:plumes,t:masse,p:plaques,x:halo+armure+collier,f:1.25,z:1.22,hs:1.4,gl:1|Mille armures ont été fondues pour l'imiter.
panthalasse|Colosse des Marées|M|ma,ro,gi|3|brute|h:fourche,o:nageoire,c:cristaux,p:plaques,x:armure+barbe,f:1.4,z:1.35,t:nageoire,arm:1.25|Il a retenu la mer avec ses mains, une fois.
pyrhydre|Fournaise|M|br,ro,nu|3|brute|h:courbe,c:flamme,w:cuir,p:fissures,x:volcan+armure,def:1,f:1.3,z:1.32,t:flamme,arm:1.2|On ne l'invoque pas, on s'excuse de l'avoir fait.
cervalune|Cervalune|M|se,au,ar|3|bete|h:bois,o:pointe,c:criniere,t:plumes,p:etoiles,x:halo+fleurs+orbes,f:.88,l:1.35,n:1.6,z:1.18,hs:1.7,doux:1|Ses bois portent les étoiles qui n'ont plus de ciel.
stratoptere|Stratoroi|M|ve,or,au|3|oiseau|h:couronne,o:plume,w:plumes,t:plumes,c:criniere,p:rayures,x:halo+collier+orbes,n:1.3,q:2,z:1.25|Le plafond du monde, c'est son plancher.
ombrelune|Dévorelune|M|nu,gi,ma|3|bete|hd:felin,h:lames,o:pointe,c:criniere,t:plumes,p:etoiles,x:armure+collier,f:1.1,l:1.15,z:1.28,lueur:1,def:1|Il manque un croissant au ciel. Il nie.
mycelion|Mycélion|M|se,nu,ar|3|carapace|h:bois,c:bolets,p:taches,x:arbre+fleurs,f:1.35,z:1.25,t:feuille|Un seul être, sous toutes les forêts.
horlogyre|Horlogyre|M|ar,or,ro|3|insecte|h:couronne,w:cristal,c:cristaux,p:spirales,x:halo+orbes,f:1.25,z:1.25,gl:1|Démonté mille fois, jamais en retard.
ignar|Ignhar, le Foyer|G|br,au|4|divin|h:courbe,w:cuir,p:fissures,x:halo+orbes,z:1.35,c1:#c4502e,chev:1.3|Il tenait le feu du monde au creux des mains.
thalwen|Thalwen, la Houle|G|ma,ar|4|divin|h:couronne,o:nageoire,p:ecume,x:halo+orbes,z:1.32,c1:#6fc3cf,chev:1.7|Chaque vague est une lettre qu'elle n'envoie pas.
sylphor|Verdemer, le Racineux|G|se,ro|4|divin|h:bois,w:feuille,p:taches,x:halo+fleurs+barbe,z:1.36,c1:#86a35a,hs:1.5|Il écoute pousser les morts et les forêts.
kerauna|Kérauna, l'Éclat|G|or,ve|4|divin|h:eclair,w:plumes,p:rayures,x:halo+orbes,z:1.33,c1:#e8c274,chev:1.3|Elle n'a jamais fini une phrase sans tonnerre.
hialmir|Hjelmir, le Long Hiver|G|gi,ro|4|divin|h:cristal,w:cristal,p:etoiles,x:halo+barbe,z:1.38,c1:#a9cfe0,f:1.1|Il a gelé le temps pour garder un seul matin.
gorthane|Gorthane, le Socle|G|ro,br|4|divin|h:fourche,p:plaques,x:halo+armure+barbe+orbes,z:1.45,f:1.3,c1:#94755a,chauve:1|Les îles tiennent sur son dos et sur sa patience.
nyxara|Nyxhara, la Veilleuse|G|nu,ar|4|divin|h:lames,w:cuir,p:etoiles,x:halo+orbes,z:1.33,c1:#7a66b0,chev:1.8|Elle ferme les yeux du monde, un par un.
heliane|Hélianne, l'Aurore|G|au,se|4|divin|h:couronne,w:plumes,p:spirales,x:halo+orbes+fleurs,z:1.33,c1:#f0cfa2,chev:1.6|Elle promet demain, et tient parole.
mystrael|Mystrahel, le Scribe|G|ar,gi|4|divin|h:couronne,w:cristal,p:spirales,x:halo+orbes+barbe,z:1.33,c1:#d3a3d8,x3:1|Il a écrit l'histoire. Il regrette un chapitre.
eolune|Éolune, le Grand Souffle|G|ve,au|4|divin|h:licorne,o:plume,w:plumes,p:degrade,x:halo+orbes,z:1.4,c1:#c6e8dc,chev:2|Tout ce qui flotte lui doit un remerciement.
vhorn|Vhorn, le Dieu Creux|G|nu,ro,br|4|divin|h:fourche,w:cuir,p:fissures,x:halo+orbes+armure,z:1.6,f:1.25,x4:1,c1:#3b3048,c5:#ff4a6a,hs:1.6,chev:1.4|Il a avalé le vent. Il a encore faim.
primaeon|Primaéon, l'Œuf-Monde|G|au,ar,ve|4|drake|h:couronne,c:criniere,w:plumes,t:plumes,p:etoiles,x:halo+orbes+collier+moustaches+armure,n:1.25,z:1.45,hs:1.5,ws:1.15,c1:#fff0d8,c2:#8a6ad8|Avant lui, il n'y avait que la coquille.
tricendre|Tricendre|D|br,ve|2|drake|tt:3,h:courbe,c:epines,w:cuir,t:flamme,p:rayures,n:1.35,z:1.12,ws:1.1,c2:#4a1a22,c6:#2fa39a|Trois têtes, trois avis, et toujours le même incendie.
paonaure|Paonaure|D|se,ar|2|wyverne|h:antennes,o:plume,c:plumes,w:plumes,t:paon,p:ocelles,n:1.25,z:1.05,c1:#1f9680,c2:#12385c,c3:#f0e2b0,c6:#c8479a,c5:#ffd24a|Sa queue te regarde. Sois poli avec elle.
marbrelame|Marbrelame|D|ro,gi|2|drake|h:spirale,c:epines,w:lumiere,t:lame,p:marbre,f:.95,z:1.1,c1:#d9dde6,c2:#5a6f94,c5:#7fe4ff|Un sculpteur l'a cherché toute sa vie dans le mauvais bloc.
boralys|Boralys|D|gi,au|2|wyverne|h:croissant,c:criniere,w:lumiere,t:plumes,p:nebuleuse,f:.88,z:1.08,c1:#7cc0f0,c2:#2f4f9c,c6:#7a5fd8,c5:#9dffd9|L'aurore boréale, c'est elle qui s'étire.
phalenys|Phalènys|D|ar,ve|2|drake|h:antennes,c:criniere,w:papillon,t:plumes,p:nebuleuse,f:.82,c1:#c25ac0,c2:#5a2a8f,c6:#5fd0c0,n:1.1,doux:1,z:1.02|Elle éteint les lanternes d'un battement, par jalousie.
grandvoile|Grandvoile|D|ro,au|1|drake|h:lames,c:eventail,t:masse,p:rayures,f:1.2,n:.85,cs:1.15,c2:#6b4028,c6:#d9892f,c5:#ffd76a|Il tourne sa voile vers le soleil et prétend travailler.
corneciel|Corneciel|D|ve,au|1|drake|h:spirale,c:criniere,w:plumes,t:crin,p:degrade,f:.86,n:1.15,o:longue|Ses cornes sifflent quand le temps va changer.
ondore|Ondoré|D|ma,au|2|serpent|h:croissant,c:eventail,t:nageoire,p:marbre,o:nageoire,x:moustaches,z:1.12,c1:#1f7fae,c5:#ffd76a|Les pêcheurs suivent son or et rentrent toujours bredouilles.
quintessaure|Quintessaure|D|ma,se,ro|3|drake|tt:5,h:spirale,c:epines,t:masse,p:ocelles,o:nageoire,n:1.75,f:1.4,z:1.3,cs:1.2|Coupe une tête, il en reste quatre pour t'en vouloir.
hexalia|Hexalia|D|au,ve,gi|3|drake|h:croissant,c:plumes,w:lumiere,wn:3,t:lame,p:marbre,x:collier,n:1.25,z:1.24,gl:1,c1:#fbf3df,c2:#8fc7e6,c5:#ffd97a|Six ailes : deux pour voler, deux pour prier, deux pour couper.
nebulong|Nébulong|D|nu,ve,ar|3|serpent|h:ramure,c:criniere,t:plumes,p:nebuleuse,x:anneaux+moustaches+barbe,f:1.25,z:1.28,hs:1.2,c1:#3a4ab0,c2:#141640,c6:#c447b4,c5:#7ff0ff|Il a perdu une planète dans ses anneaux. Il la cherche encore.
cavalbraise|Cavalbraise|M|br,ve|1|equide|o:pointe,c:flamme,t:flamme,p:fissures,z:1.05,c1:#7a2a20,c2:#2a1216,c3:#e89a5a,c6:#ff8a3a,c5:#ffb04a|On ne le monte pas. On le suit, de loin, avec un seau.
hippalune|Hippalune|M|nu,au|2|equide|h:licorne,o:pointe,c:criniere,t:crin,p:nebuleuse,z:1.1,hs:1.15,doux:1,c1:#5a4fa8,c2:#2c2766,c6:#c9a2e8|Elle ne galope que sur les reflets.
ramuroy|Ramuroy|M|or,se|2|equide|h:ramure,o:longue,c:plaques,t:crin,p:plaques,x:moustaches+collier,sk:.8,z:1.14,hs:1.25,c1:#2f6b48,c2:#16382e,c6:#c98a2e|La foudre se pose sur ses bois comme un oiseau.
alizan|Alizan|M|ve,gi|2|equide|o:pointe,c:criniere,w:plumes,t:crin,p:ecume,z:1.12,ws:1.12,doux:1|Le premier cheval du ciel. Il n'a jamais trouvé les autres.
scorbrasier|Scorbrasier|M|br,ro|1|scorpion|c:pics,p:fissures,f:1.1|Son dard forge plus droit que bien des forgerons.
dardenuit|Dardenuit|M|nu,or|2|scorpion|c:cristaux,p:nebuleuse,f:1.15,z:1.12,feroce:1,c1:#4a3a8a,c2:#1c1538,c6:#e0a02a|Tu ne verras que l'étoile au bout de sa queue.
tissebrume|Tissebrume|M|nu,se|1|araignee|c:feuilles,p:ocelles,feroce:1|La brume du matin, c'est son linge qui sèche.
voilange|Voilange|M|ve,au|1|raie|p:ecume,doux:1,f:.95|Elle passe au-dessus des villages pour leur faire de l'ombre.
mantastre|Mantastre|M|ma,nu|2|raie|p:nebuleuse,c:cristaux,t:dard,f:1.15,z:1.2,c1:#1f6fc4,c2:#0f1238,c6:#35d0d8,cs:.7|On l'a prise pour la nuit. Elle a trouvé ça flatteur.
quadrapoing|Quadrapoing|M|ro,ma|1|brute|bras:1,h:belier,p:plaques,t:masse,def:1,f:1.05|Il applaudit deux fois plus fort que tout le monde.
lunapille|Lunapille|M|ar,nu|1|insecte|h:antennes,w:papillon,c:criniere,p:nebuleuse,doux:1,ws:1.1,c1:#8a4ac0,c2:#241a4a,c6:#d65cc0|Elle boit la lune, une goutte par nuit.
centaurok|Centaurok|M|ro,br|2|centaure|h:fourche,c:criniere,t:crin,p:plaques,x:hache+armure+barbe,def:1,z:1.16,c1:#7a4630,c2:#38201c,c3:#d8a878,c6:#96402c,c5:#ff9a3a|Il a raison, et sa hache aussi.
arcantaure|Arcantaure|M|or,ar,br|3|centaure|h:regne,c:epines,t:crin,p:marbre,x:lance+armure,z:1.3,feroce:1,c1:#3a2a66,c2:#1c1438,c6:#c9862a,c4:#e8c070,c5:#ffe066|Il garde le chemin qui relie le tonnerre à la terre.
gardeseuil|Gardeseuil|M|nu,br,or|3|bete|tt:3,hd:felin,h:courbe,o:pointe,c:flamme,t:lame,p:marbre,def:1,n:1.5,f:1.2,z:1.3,e:.85,feroce:1,c1:#2a2236,c2:#120c18,c6:#8a2a20,c5:#ff8a3a|Une tête dort, une veille, la troisième a déjà choisi ta jambe.
azkharon|Azkharon, le Soleil Noir|G|nu,au,br|4|titan|bras:1,h:regne,c:epines,w:lumiere,wn:2,t:lame,p:marbre,x:soleil+epee+cape,feroce:1,e:.95,z:1.72,f:1.06,hs:1.1,cs:.8,pow:1.25,c1:#1d1826,c2:#0b0810,c3:#33203c,c4:#c98d34,c5:#ffb52e,c6:#7a2a1c|Il a éteint la première étoile pour voir qui pleurerait.
`;
const num=new Set(['f','n','l','q','H','s','e','z','hs','ws','cs','arm','tent','x3','x4','def','gl','sk','lueur','doux','chev','chauve','tt','wn','bras','pow','feroce']);
export const SP=RAW.trim().split('\n').map((L,i)=>{const[id,name,kind,els,rar,plan,tr,lore]=L.split('|'),g={id,name,kind,els:els.split(','),rar:+rar,plan,lore,no:i+1};for(const kv of tr.split(',')){const k=kv.slice(0,kv.indexOf(':')),v=kv.slice(kv.indexOf(':')+1);g[k]=num.has(k)?+v:v}return g});
export const UNIQUES=['vhorn','primaeon','azkharon']; // jamais au nid d'union
export const S=Object.fromEntries(SP.map(s=>[s.id,s]));
export const RAR=['Commun','Rare','Épique','Légendaire','Divin'];
export const KIND={D:'Dragon',M:'Monstre',G:'Dieu'};
