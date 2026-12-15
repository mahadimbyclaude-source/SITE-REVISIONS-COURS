---
titre: Vocabulaire des graphes
type: application
notion: Graphes
difficulte: Facile
ordre: 1

enonce: |
  Un graphe non orienté $G$ a pour sommets $1, 2, 3, 4, 5, 6$ et pour arêtes
  $$
  \{1, 2\}, \ \{1, 3\}, \ \{2, 3\}, \ \{2, 4\}, \ \{3, 4\}, \ \{4, 5\}, \ \{5, 6\}.
  $$

  1. Donner l’ordre de $G$ et le degré de chaque sommet. Vérifier la propriété de la somme des degrés.
  2. Le graphe $G$ est-il complet ? Est-il connexe ?
  3. Donner une chaîne de longueur $4$ reliant $1$ à $6$, puis un cycle de longueur $4$.
  4. Combien d’arêtes faudrait-il ajouter pour rendre $G$ complet ?

indices:
  - |
    Le degré d’un sommet est le nombre d’arêtes qui le contiennent. La somme des degrés doit valoir le double du nombre d’arêtes.
  - |
    Un graphe complet d’ordre $6$ a $\dfrac{6 \times 5}{2}$ arêtes.

correction: |
  > **1. Démarche.** On compte les sommets, puis, pour chaque sommet, les arêtes qui le contiennent.

  $G$ est d’ordre $6$. Les degrés sont :

  | Sommet | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ |
  | --- | --- | --- | --- | --- | --- | --- |
  | Degré | $2$ | $3$ | $3$ | $3$ | $2$ | $1$ |

  La somme des degrés vaut $14 = 2 \times 7$, le double du nombre d’arêtes.

  > **2. Démarche.** On cherche deux sommets non adjacents, puis on vérifie que tous les sommets sont reliés.

  $G$ n’est pas complet : par exemple, $1$ et $6$ ne sont pas adjacents.

  Il est connexe : la chaîne $1 - 2 - 4 - 5 - 6$ passe par $1$, $2$, $4$, $5$, $6$, et $3$ est adjacent à $1$. Deux sommets quelconques sont donc reliés par une chaîne (en passant par cette chaîne).

  > **3. Démarche.** On suit les arêtes.

  $1 - 3 - 4 - 5 - 6$ est une chaîne de longueur $4$ (quatre arêtes) de $1$ à $6$. Et $1 - 2 - 4 - 3 - 1$ est un cycle de longueur $4$ : ses arêtes $\{1, 2\}$, $\{2, 4\}$, $\{4, 3\}$, $\{3, 1\}$ sont distinctes.

  > **4. Démarche.** On compare au nombre d’arêtes d’un graphe complet d’ordre $6$.

  Un graphe complet d’ordre $6$ a $\dfrac{6 \times 5}{2} = 15$ arêtes. Il faudrait en ajouter $15 - 7 = 8$.

  Conclusion : $G$ est d’ordre $6$, de degrés $2, 3, 3, 3, 2, 1$, connexe mais pas complet ; il lui manque $8$ arêtes pour l’être.

  **À retenir.** La somme des degrés vaut le double du nombre d’arêtes ; c’est un contrôle rapide quand on compte des degrés.
---
