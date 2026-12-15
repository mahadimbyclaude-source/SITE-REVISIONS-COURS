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

  Personnes = sommets, poignées de main = arêtes. Les $7$ sommets seraient de degré $3$, de somme $21$. Or la somme des degrés est le double du nombre d’arêtes, donc paire : c’est impossible.

  > **2. Démarche.** C’est un graphe complet d’ordre $8$.

  Chaque sommet est de degré $7$ ; la somme des degrés vaut $56$, donc il y a $28$ arêtes : $28$ poignées de main.

  > **3. Démarche.** On décompose la somme des degrés selon leur parité.

  La somme des degrés $S$ est paire. Elle s’écrit $S = S_p + S_i$, où $S_p$ est la somme des degrés pairs (paire) et $S_i$ la somme des degrés impairs. Donc $S_i = S - S_p$ est paire. Une somme de nombres impairs est paire si et seulement s’il y a un nombre pair de termes : le nombre de sommets de degré impair est pair.

  > **4. Démarche.** On teste la condition de parité, puis on construit un exemple.

  Pour $1, 2, 2, 3, 3$ : il y a trois degrés impairs ($1$, $3$, $3$), nombre impair : impossible (la somme $11$ est impaire).

  Pour $1, 1, 2, 3, 3$ : la somme vaut $10$, il faudrait $5$ arêtes. Avec les sommets $a, b, c, d, e$ de degrés respectifs $1, 1, 2, 3, 3$, on peut prendre les arêtes $\{d, e\}$, $\{d, c\}$, $\{e, c\}$, $\{d, a\}$, $\{e, b\}$. On vérifie : $a$ et $b$ ont degré $1$, $c$ degré $2$, $d$ et $e$ degré $3$.

  Conclusion : la situation à $7$ personnes est impossible, il y a $28$ poignées de main à $8$, les sommets de degré impair sont en nombre pair, et seule la liste $1, 1, 2, 3, 3$ est réalisable.

  **À retenir.** La somme des degrés est paire : un graphe a toujours un nombre pair de sommets de degré impair. C’est souvent la clé pour prouver qu’une situation est impossible.
---
