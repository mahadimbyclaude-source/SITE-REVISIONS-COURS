---
titre: Probabilités simples et dénombrement
type: application
notion: Probabilités
difficulte: Facile
ordre: 10

enonce: |
  1. On lance un dé équilibré à $6$ faces. Quelle est la probabilité d’obtenir un multiple de $3$ ?
  2. On lance deux dés équilibrés. Quelle est la probabilité que la somme soit $7$ ?
  3. Un menu propose $3$ entrées, $4$ plats et $2$ desserts. Combien de menus complets différents existe-t-il ?
  4. On lance une pièce équilibrée $3$ fois. Quelle est la probabilité d’obtenir au moins une fois « face » ?

indices:
  - |
    Piste générale : en situation d’équiprobabilité, $P(A) = \dfrac{\text{cas favorables}}{\text{cas possibles}}$.
  - |
    Plus précis : pour « au moins une fois », passe par l’événement contraire « aucune fois ».

correction: |
  > **1. Démarche.** Le dé est équilibré : toutes les faces ont la même chance de sortir. La probabilité est donc $\dfrac{\text{nombre de cas favorables}}{\text{nombre de cas possibles}}$.

  Il y a $6$ faces, et les multiples de $3$ sont $3$ et $6$, soit $2$ cas favorables. Donc

  $$
  P = \frac{2}{6} = \frac{1}{3}.
  $$

  > **2. Démarche.** On compte les **couples** de résultats (premier dé, second dé). Ils sont tous équiprobables, alors que les sommes, elles, ne le sont pas.

  Il y a $6 \times 6 = 36$ couples possibles. Ceux dont la somme vaut $7$ sont

  $$
  (1\,;\,6),\ (2\,;\,5),\ (3\,;\,4),\ (4\,;\,3),\ (5\,;\,2),\ (6\,;\,1).
  $$

  Il y en a $6$, donc $P = \dfrac{6}{36} = \dfrac{1}{6}$.

  > **3. Démarche.** On fait plusieurs choix à la suite, indépendants les uns des autres : on **multiplie** les nombres de possibilités.

  Pour chacune des $3$ entrées, il y a $4$ plats possibles, et pour chaque plat, $2$ desserts possibles. Le nombre de menus est

  $$
  3 \times 4 \times 2 = 24.
  $$

  > **4. Démarche.** « Au moins une fois » : on passe par l’**événement contraire**, bien plus simple à calculer.

  Le contraire de « obtenir au moins une fois face » est « n’obtenir que des piles ». Les trois lancers sont indépendants et la pièce est équilibrée, donc la probabilité d’obtenir trois piles est

  $$
  \frac{1}{2} \times \frac{1}{2} \times \frac{1}{2} = \frac{1}{8}.
  $$

  La probabilité cherchée est donc

  $$
  P = 1 - \frac{1}{8} = \frac{7}{8}.
  $$

  **Conclusion.** Les réponses sont $\dfrac{1}{3}$ ; $\dfrac{1}{6}$ ; $24$ menus ; $\dfrac{7}{8}$.

  **À retenir.** Choix successifs : on multiplie. « Au moins un » : on calcule $1 - P(\text{aucun})$.
---
