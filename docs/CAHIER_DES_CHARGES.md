# DRAKÉOLE — L'archipel suspendu
Cahier des charges et prompt maître (à suivre de A à Z)

## 1. Prompt maître
Construire un jeu mobile Android complet, hors ligne, en français, au format paysage : gestion d'un archipel
volant, élevage de créatures et combats tactiques 3 contre 3. Univers, noms, créatures, dieux, visuels, sons et
textes 100 % originaux. Tout est généré par le code. Aucun achat, aucune pub, aucun compte. Formes organiques :
jamais de grille carrée visible ni de blocs. Chaque écran doit être jouable au doigt, chaque bouton doit agir,
chaque système doit être relié aux autres. Rien n'est livré sans avoir été joué et regardé.

## 2. Histoire
Le Grand Souffle portait les îles. Vhorn, le Dieu Creux, l'a avalé et les terres tombent une à une dans la Mer
de Brume. Le joueur est le dernier Éoleur : il éveille des œufs, relie les îles, traverse huit régions, affronte
les dieux qui ont cédé à Vhorn et finit par rendre son souffle au monde.

## 3. Piliers
1. Archipel : 9 très grandes îles reliées par des ponts, placement libre (pas de cases), jour et nuit.
2. Créatures : dragons, monstres et dieux, 10 éléments, 5 raretés, 5 stades visuels.
3. Élevage : croisement, incubation, éclosion, hybrides, table de probabilités lisible.
4. Combat : 3 contre 3, ordre selon la vitesse, énergie, faiblesses, altérations, ultimes, boss.
5. Progression : aventure (8 régions), tour, arène contre l'IA, quêtes, succès, runes, bestiaire.

## 4. Exigences de rendu
- Corps en surface implicite (fusion douce) avec squelette, peau à écailles, liseré lumineux.
- Marche, vol, attente, attaque, sort, coup reçu, chute et victoire : poids, anticipation, inertie de la queue.
- Îles : falaises, cascades, herbe au vent, arbres, nuages, océan de brume, ciel changeant.
- Effets propres à chaque élément. Caméra de combat dynamique.
- Audio synthétisé : musiques par contexte, cris dérivés du gabarit, sons d'interface et d'impact.

## 5. Exigences techniques
- WebGL embarqué dans un APK signé, Android 7 et plus, sans aucune permission réseau.
- Sauvegarde automatique et progression hors ligne. Reprise après mise en veille.
- Qualité automatique (résolution, ombres, halo) selon les images par seconde.

## 6. Recette
- [x] Tutoriel terminé de bout en bout en automatique
- [x] Construire, déplacer, récolter, nourrir, élever, éclore, évoluer, équiper
- [x] Toutes les espèces générées sans erreur et contrôlées sur planche
- [x] Les 80 étapes d'aventure simulées, courbe de difficulté vérifiée
- [x] Sauvegarde relue à l'identique, gains hors ligne exacts
- [x] Aucun texte coupé en 16:9, 20:9 et tablette
- [x] APK signé, vérifié, contenu contrôlé

## 7. Version 1.1 : « Le Soleil Noir »
### Prompt
Ajouter des créatures qu'on reconnaît à leur seule ombre. Interdit : reprendre un corps existant et changer la
couleur. Chaque nouvelle fiche doit avoir au moins un élément de silhouette qui n'existait pas en 1.0. Finir par un
dieu qui domine tout le bestiaire, par l'image, par les chiffres et par la mise en scène.

### Silhouettes nouvelles
- Corps : cheval, centaure, scorpion, araignée, raie volante, titan debout.
- Têtes multiples animées séparément (3 ou 5). Second couple de bras. Deux ou trois paires d'ailes.
- Ailes de papillon à ocelles, ailes en lames de lumière. Voile dorsale. Queue de paon. Crins.
- Cornes : ramure palmée, spirale, croissant, antennes, couronne du règne.
- Armes tenues en main : épée, lance, hache. Cape, anneaux, soleil noir.
- Peaux : ocelles, nébuleuse, marbre veiné.

### Azkharon, le Soleil Noir
- Titan de marbre noir veiné d'or, quatre bras, lame géante, disque d'éclipse dans le dos, quatre ailes de lames.
- Statistiques 25 % au-dessus des autres dieux. Aucun croisement ne le donne.
- Région 9, étapes 81 à 90, après Vhorn. Arène d'éclipse. À la moitié de sa vie, l'éclipse commence : il se relève,
  devient plus fort et le ciel s'éteint.

### Recette 1.1
- Planches regardées : chaque espèce adulte, plus bébé, juvénile et ancien.
- Attaque, sort et chute regardés pour chaque nouveau corps.
- Sauvegarde 1.0 rechargée en 1.1 sans perte. Mise à jour par-dessus l'ancienne (même signature).
- Croisements : toutes les nouvelles espèces accessibles, sauf Azkharon.
- 90 étapes simulées. Aucun texte ou compteur resté à 80 étapes ou 111 espèces.
