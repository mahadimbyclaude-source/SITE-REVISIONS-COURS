---
titre: Poignées de main et somme des degrés
type: application
notion: Somme des degrés
difficulte: Moyen
ordre: 2

enonce: |
  1. Lors d’une réunion de $7$ personnes, chacune affirme avoir serré la main d’exactement $3$ autres personnes. Est-ce possible ?
  2. Lors d’une réunion de $8$ personnes, chacune serre la main de toutes les autres. Combien de poignées de main sont échangées ?
  3. Montrer que, dans tout graphe non orienté, le nombre de sommets de degré impair est pair.
  4. Peut-on construire un graphe à $5$ sommets dont les degrés sont $1, 2, 2, 3, 3$ ? Et $1, 1, 2, 3, 3$ ? Si oui, en donner un.

indices:
  - |
    Modélise par un graphe : les personnes sont les sommets, les poignées de main les arêtes. La somme des degrés est paire.
  - |
    Pour la question 3, écris la somme des degrés comme somme des degrés pairs plus somme des degrés impairs.

correction: |
  > **1. Démarche.** On modélise par un graphe et on calcule la somme des degrés.

  **Étape 1 : modélisation.** Les personnes sont les sommets, et les poignées de main sont les arêtes. Il y aurait $7$ sommets de degré $3$.

  **Étape 2 : somme des degrés.** Elle serait égale à $7 \times 3 = 21$. Or la somme des degrés est le double du nombre d’arêtes : elle est paire.

  **Conclusion.** $21$ est impair : ce n’est pas possible.

  > **2. Démarche.** C’est un graphe complet d’ordre $8$.

  **Étape 1 : modélisation.** Chaque personne serre la main des $7$ autres : c’est un graphe complet à $8$ sommets, tous de degré $7$.

  **Étape 2 : nombre d’arêtes.** La somme des degrés est $8 \times 7 = 56$, et c’est le double du nombre d’arêtes : $\dfrac{56}{2} = 28$.

  **Conclusion.** $28$ poignées de main sont échangées.

  > **3. Démarche.** On décompose la somme des degrés selon leur parité.

  On note $S$ la somme de tous les degrés, $S_p$ la somme des degrés pairs et $S_i$ la somme des degrés impairs.

  **Étape 1 : parité de $S_i$.** $S = S_p + S_i$. $S$ est paire (c’est le double du nombre d’arêtes), et $S_p$ est paire (c’est une somme de nombres pairs). Donc $S_i = S - S_p$ est paire.

  **Étape 2 : nombre de termes.** Une somme de nombres impairs est paire si et seulement si elle a un nombre pair de termes.

  **Conclusion.** Le nombre de sommets de degré impair est pair.

  > **4. Démarche.** On teste la condition de parité, puis on construit un exemple.

  **Liste $1$, $2$, $2$, $3$, $3$.** La somme est $11$, qui est impaire : ce graphe n’existe pas.

  **Liste $1$, $1$, $2$, $3$, $3$.** La somme est $10$ : il faut $5$ arêtes. On note $a$, $b$, $c$, $d$, $e$ les sommets, de degrés $1$, $1$, $2$, $3$, $3$. On choisit les arêtes :

  $$
  \{d, e\},\ \{d, c\},\ \{e, c\},\ \{d, a\},\ \{e, b\}.
  $$

  | Sommet | $a$ | $b$ | $c$ | $d$ | $e$ |
  | --- | --- | --- | --- | --- | --- |
  | Voisins | $d$ | $e$ | $d$, $e$ | $e$, $c$, $a$ | $d$, $c$, $b$ |
  | Degré | $1$ | $1$ | $2$ | $3$ | $3$ |

  **Conclusion.** Seule la seconde liste est réalisable, par exemple avec ce graphe.

  **À retenir.** La somme des degrés est paire : un graphe a toujours un nombre pair de sommets de degré impair. C’est souvent la clé pour prouver qu’une situation est impossible.
---
