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

  $$
  \begin{aligned}
  \binom{32}{5} &= \frac{32 \times 31 \times 30 \times 29 \times 28}{5 \times 4 \times 3 \times 2 \times 1} \\
  &= \frac{24\,165\,120}{120} \\
  &= 201\,376.
  \end{aligned}
  $$

  **Conclusion.** Il existe $201\,376$ mains.

  > **2. Démarche.** On découpe la construction d’une main en deux choix successifs indépendants : les as, puis les autres cartes. Principe multiplicatif.

  **Étape 1 : les as.** On choisit $2$ as parmi $4$ : $\dbinom{4}{2} = 6$.

  **Étape 2 : les autres cartes.** On complète avec $3$ cartes parmi les $32 - 4 = 28$ qui ne sont pas des as : $\dbinom{28}{3} = 3\,276$.

  **Étape 3 : produit.** $6 \times 3\,276 = 19\,656$.

  **Conclusion.** $19\,656$ mains contiennent exactement $2$ as.

  *Attention :* si on complétait avec $3$ cartes parmi $30$, on pourrait reprendre un as : il n’y en aurait plus « exactement $2$ ».

  > **3. Démarche.** « Au moins un as » regroupe $1$, $2$, $3$ ou $4$ as : le complémentaire « aucun as » est plus simple.

  **Étape 1 : mains sans as.** On choisit les $5$ cartes parmi les $28$ autres : $\dbinom{28}{5} = 98\,280$.

  **Étape 2 : différence.** $201\,376 - 98\,280 = 103\,096$.

  **Conclusion.** $103\,096$ mains contiennent au moins un as.

  > **4. Démarche.** On choisit la couleur, puis les $5$ cartes parmi les $8$ de cette couleur.

  **Étape 1 : la couleur.** $4$ choix.

  **Étape 2 : les cartes.** $5$ cartes parmi les $8$ de cette couleur : $\dbinom{8}{5} = \dbinom{8}{3} = 56$.

  **Conclusion.** $4 \times 56 = 224$ mains sont formées de $5$ cartes de la même couleur.

  > **5. Démarche.** Exactement $3$ cœurs : $3$ cœurs parmi $8$, et $2$ cartes parmi les $24$ autres.

  **Étape 1 : les cœurs.** $3$ cœurs parmi $8$ : $\dbinom{8}{3} = 56$.

  **Étape 2 : les autres cartes.** $2$ cartes parmi les $32 - 8 = 24$ qui ne sont pas des cœurs : $\dbinom{24}{2} = \dfrac{24 \times 23}{2} = 276$.

  **Conclusion.** $56 \times 276 = 15\,456$ mains contiennent exactement $3$ cœurs.

  > **6. Démarche.** Toutes les mains ont la même probabilité d’être distribuées : on divise le nombre de cas favorables par le nombre total de mains.

  $$
  \begin{aligned}
  p &= \frac{\text{mains avec au moins un as}}{\text{nombre total de mains}} \\
  &= \frac{103\,096}{201\,376} \approx 0{,}51.
  \end{aligned}
  $$

  **Conclusion.** Il y a un peu plus d’une chance sur deux d’avoir au moins un as.

  **À retenir.** Pour une main (un ensemble) : $\dbinom{n}{k}$. « Exactement » : on choisit séparément dans chaque catégorie et on multiplie. « Au moins un » : total moins « aucun ».
---
