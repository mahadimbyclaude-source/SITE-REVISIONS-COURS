---
titre: Des mains de cinq cartes
type: application
notion: Combinaisons
difficulte: Moyen
ordre: 9

enonce: |
  Un jeu de $32$ cartes comporte $4$ couleurs (pique, cœur, carreau, trèfle) et, dans chaque couleur, $8$ cartes : $7$, $8$, $9$, $10$, valet, dame, roi, as. Une **main** est un ensemble de $5$ cartes de ce jeu.

  1. Combien existe-t-il de mains ?
  2. Combien de mains contiennent exactement $2$ as ?
  3. Combien de mains contiennent au moins un as ?
  4. Combien de mains sont formées de $5$ cartes de la même couleur ?
  5. Combien de mains contiennent exactement $3$ cœurs ?
  6. On distribue une main au hasard. Quelle est la probabilité qu’elle contienne au moins un as ? Arrondir au centième.

indices:
  - |
    Une main est une combinaison de $5$ cartes parmi $32$. Pour « exactement $2$ as », choisis les $2$ as parmi les $4$, **puis** les $3$ autres cartes parmi les $28$ cartes qui ne sont pas des as, et multiplie.
  - |
    « Au moins un as » : total moins les mains sans as. Pour la question 4, choisis d’abord la couleur.

correction: |
  > **1. Démarche.** Une main est un ensemble de $5$ cartes : on compte des combinaisons.

  $\dbinom{32}{5} = \dfrac{32 \times 31 \times 30 \times 29 \times 28}{120} = 201\,376$ mains.

  > **2. Démarche.** On découpe la construction d’une main en deux choix successifs indépendants : les as, puis les autres cartes. Principe multiplicatif.

  $\dbinom{4}{2} \times \dbinom{28}{3} = 6 \times 3\,276 = 19\,656$ mains.

  > **3. Démarche.** « Au moins un as » regroupe $1$, $2$, $3$ ou $4$ as : le complémentaire « aucun as » est plus simple.

  Mains sans as : $\dbinom{28}{5} = 98\,280$. Donc $201\,376 - 98\,280 = 103\,096$ mains contiennent au moins un as.

  > **4. Démarche.** On choisit la couleur, puis les $5$ cartes parmi les $8$ de cette couleur.

  $4 \times \dbinom{8}{5} = 4 \times 56 = 224$ mains.

  > **5. Démarche.** Exactement $3$ cœurs : $3$ cœurs parmi $8$, et $2$ cartes parmi les $24$ autres.

  $\dbinom{8}{3} \times \dbinom{24}{2} = 56 \times 276 = 15\,456$ mains.

  > **6. Démarche.** Toutes les mains ont la même probabilité d’être distribuées : on divise le nombre de cas favorables par le nombre total de mains.

  $P = \dfrac{103\,096}{201\,376} \approx 0,51$ : un peu plus d’une chance sur deux.

  **À retenir.** Pour une main (un ensemble) : $\dbinom{n}{k}$. « Exactement » : on choisit séparément dans chaque catégorie et on multiplie. « Au moins un » : total moins « aucun ».
---
