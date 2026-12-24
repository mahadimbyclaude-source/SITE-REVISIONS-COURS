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

  **Étape 1 : ordre.** $G$ a $6$ sommets : il est d’ordre $6$.

  **Étape 2 : degrés.** Pour chaque sommet, on compte les arêtes qui le contiennent. Par exemple, $2$ appartient à $\{1, 2\}$, $\{2, 3\}$ et $\{2, 4\}$ : son degré est $3$.

  | Sommet | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ |
  | --- | --- | --- | --- | --- | --- | --- |
  | Degré | $2$ | $3$ | $3$ | $3$ | $2$ | $1$ |

  **Étape 3 : somme des degrés.** $2 + 3 + 3 + 3 + 2 + 1 = 14 = 2 \times 7$.

  **Conclusion.** La somme des degrés est bien le double du nombre d’arêtes.

  > **2. Démarche.** On cherche deux sommets non adjacents, puis on vérifie que tous les sommets sont reliés.

  **Étape 1 : complet ?** Dans un graphe complet, deux sommets distincts sont toujours adjacents. Or $1$ et $6$ ne le sont pas : $G$ n’est pas complet.

  **Étape 2 : connexe ?** La chaîne $1 - 2 - 4 - 5 - 6$ passe par cinq sommets, et le sixième, $3$, est adjacent à $1$. Deux sommets quelconques sont donc reliés par une chaîne.

  **Conclusion.** $G$ est connexe, mais il n’est pas complet.

  > **3. Démarche.** On suit les arêtes.

  **Chaîne.** $1 - 3 - 4 - 5 - 6$ utilise les arêtes $\{1, 3\}$, $\{3, 4\}$, $\{4, 5\}$ et $\{5, 6\}$ : c’est une chaîne de longueur $4$ de $1$ à $6$.

  **Cycle.** $1 - 2 - 4 - 3 - 1$ utilise les arêtes $\{1, 2\}$, $\{2, 4\}$, $\{4, 3\}$ et $\{3, 1\}$. Elles sont distinctes, et le départ est aussi l’arrivée : c’est un cycle de longueur $4$.

  > **4. Démarche.** On compare au nombre d’arêtes d’un graphe complet d’ordre $6$.

  **Étape 1 : graphe complet d’ordre $6$.** Il a $\dfrac{6 \times 5}{2} = 15$ arêtes.

  **Étape 2 : différence.** $G$ a $7$ arêtes, et $15 - 7 = 8$.

  **Conclusion.** Il faudrait ajouter $8$ arêtes.

  **À retenir.** La somme des degrés vaut le double du nombre d’arêtes ; c’est un contrôle rapide quand on compte des degrés.
---
