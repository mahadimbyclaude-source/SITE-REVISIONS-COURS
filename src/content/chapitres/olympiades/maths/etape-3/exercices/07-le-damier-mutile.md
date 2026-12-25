---
titre: Le damier mutilé
type: olympiade
theme: Logique
difficulte: Difficile
duree_estimee: 30
ordre: 7
enonce: |
  Un damier a $8$ lignes et $8$ colonnes, avec des cases blanches et noires qui alternent. Un domino recouvre exactement deux cases qui se touchent par un côté. **Paver** une figure, c’est la recouvrir entièrement avec des dominos qui ne se chevauchent pas et ne dépassent pas.

  1. Peut-on paver le damier entier ? Combien faut-il de dominos ?
  2. On retire une case dans un coin. Peut-on paver ce qui reste ?
  3. On retire deux cases, situées dans deux coins **opposés**. Il reste $62$ cases. Peut-on paver ce qui reste avec $31$ dominos ?
  4. On prend maintenant un carré de $6$ cases sur $6$, et des barres droites de $4$ cases. Le carré a $36$ cases : peut-on le paver avec $9$ barres ? On pourra découper le carré en neuf blocs de $2$ cases sur $2$ et colorier ces blocs en alternant deux couleurs.
indices:
  - |
    Piste générale : regarde les couleurs. Quelles sont les couleurs des deux cases recouvertes par un domino, quelle que soit sa position ?
  - |
    Plus précis : pour la question 3, de quelle couleur sont deux coins opposés ? Pour la question 4, combien de cases de chaque couleur recouvre une barre de $4$ cases ? Et combien y a-t-il de cases de chaque couleur en tout ?
correction: |
  > **1. Démarche.** On donne un pavage simple.

  On remplit chaque ligne de $8$ cases avec $4$ dominos horizontaux. Il y a $8$ lignes, donc $8 \times 4 = 32$ dominos.

  **Conclusion.** Oui, avec $32$ dominos.

  > **2. Démarche.** On compte les cases qui restent.

  Il reste $63$ cases. Or $n$ dominos recouvrent $2n$ cases : un nombre pair.

  **Conclusion.** C’est impossible, car $63$ est impair.

  > **3. Démarche.** Cette fois, le nombre de cases est pair : la parité ne suffit plus. On utilise les couleurs.

  **Étape 1 : ce que recouvre un domino.** Deux cases qui se touchent par un côté ont des couleurs différentes. Un domino recouvre donc toujours une case blanche et une case noire.

  **Étape 2 : la conséquence.** Avec $31$ dominos, on recouvre exactement $31$ cases blanches et $31$ cases noires.

  **Étape 3 : ce qui reste vraiment.** Le damier entier a $32$ cases de chaque couleur. Deux coins opposés sont sur une même diagonale, et toutes les cases de cette diagonale ont la même couleur. On a donc retiré deux cases de la **même** couleur : il reste $32$ cases d’une couleur et $30$ de l’autre.

  **Conclusion.** $30 \neq 31$ : c’est impossible, même si le nombre de cases est pair.

  > **4. Démarche.** On suit l’aide de l’énoncé : on colorie des blocs de $2$ sur $2$, puis on compte ce que recouvre une barre.

  **Étape 1 : le coloriage.** On découpe le carré en $3 \times 3 = 9$ blocs de $4$ cases, et on colorie les blocs en alternance, comme un damier. Avec du noir dans les coins, il y a $5$ blocs noirs et $4$ blocs blancs, donc $20$ cases noires et $16$ cases blanches.

  **Étape 2 : ce que recouvre une barre.** Une barre occupe $4$ cases consécutives d’une ligne ou d’une colonne. Le long d’une ligne, les couleurs changent toutes les deux cases. Quatre cases consécutives contiennent donc toujours $2$ cases noires et $2$ cases blanches, quel que soit le point de départ.

  **Étape 3 : la conséquence.** Neuf barres recouvriraient $18$ cases noires et $18$ cases blanches.

  **Conclusion.** Il y a $20$ cases noires, et $20 \neq 18$ : c’est impossible.

  **À retenir.** Pour prouver qu’un pavage est impossible, on compte d’abord les cases. Si cela ne suffit pas, on invente un **coloriage** tel que chaque pièce recouvre toujours la même quantité de chaque couleur.
---
