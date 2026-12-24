---
titre: Indépendance avec deux dés
type: application
notion: Indépendance (dénombrement)
difficulte: Moyen
ordre: 9

enonce: |
  On lance deux dés équilibrés à $6$ faces, l’un après l’autre, et on considère les événements :

  - $A$ : « le premier dé donne un nombre pair » ;
  - $B$ : « la somme des deux dés est paire » ;
  - $D$ : « la somme des deux dés est supérieure ou égale à $10$ ».

  1. Justifier que $P(A) = \dfrac{1}{2}$, puis que $P(B) = \dfrac{1}{2}$.
  2. Calculer $P(A \cap B)$. Les événements $A$ et $B$ sont-ils indépendants ?
  3. Calculer $P(D)$ et $P(A \cap D)$. Les événements $A$ et $D$ sont-ils indépendants ?

indices:
  - |
    Piste générale : l’univers contient $36$ issues équiprobables (couples de résultats).
  - |
    Plus précis : $A \cap B$ signifie « premier pair et somme paire », donc « les deux dés sont pairs ». Pour $D$, les sommes $10$, $11$, $12$ correspondent à $3 + 2 + 1 = 6$ couples.

correction: |
  > **1. Démarche.** L’univers est formé des $6 \times 6 = 36$ couples (premier dé, second dé), tous équiprobables. On compte les couples favorables.

  **Pour $A$.** Le premier dé est pair s’il donne $2$, $4$ ou $6$, soit $3$ résultats sur $6$ : $P(A) = \dfrac{3}{6} = \dfrac{1}{2}$.

  **Pour $B$.** Une somme est paire quand les deux nombres sont de même parité :

  - deux nombres pairs : $3 \times 3 = 9$ couples ;
  - deux nombres impairs : $3 \times 3 = 9$ couples.

  Au total, il y a $18$ couples favorables, donc $P(B) = \dfrac{18}{36} = \dfrac{1}{2}$.

  > **2. Démarche.** On décrit $A \cap B$ par une phrase, on compte les couples, puis on compare $P(A \cap B)$ et $P(A) \times P(B)$.

  **Étape 1 : $A \cap B$.** Le premier dé est pair et la somme est paire : le second dé est donc pair aussi. Il y a $3 \times 3 = 9$ couples :

  $$
  P(A \cap B) = \frac{9}{36} = \frac{1}{4}.
  $$

  **Étape 2 : comparaison.**

  $$
  \begin{aligned}
  P(A) \times P(B) &= \frac{1}{2} \times \frac{1}{2} \\
  &= \frac{1}{4} \\
  &= P(A \cap B).
  \end{aligned}
  $$

  **Conclusion.** $A$ et $B$ sont **indépendants**, même si l’événement $B$ dépend du résultat du premier dé.

  > **3. Démarche.** On dresse la liste des couples qui réalisent $D$, puis on garde ceux dont le premier nombre est pair.

  **Étape 1 : $D$.** Les couples de somme $10$, $11$ ou $12$ sont $(4\,;\,6)$, $(5\,;\,5)$, $(6\,;\,4)$, $(5\,;\,6)$, $(6\,;\,5)$ et $(6\,;\,6)$. Il y en a $6$ :

  $$
  P(D) = \frac{6}{36} = \frac{1}{6}.
  $$

  **Étape 2 : $A \cap D$.** Parmi eux, le premier dé est pair pour $(4\,;\,6)$, $(6\,;\,4)$, $(6\,;\,5)$ et $(6\,;\,6)$. Il y en a $4$ :

  $$
  P(A \cap D) = \frac{4}{36} = \frac{1}{9}.
  $$

  **Étape 3 : comparaison.**

  $$
  P(A) \times P(D) = \frac{1}{2} \times \frac{1}{6} = \frac{1}{12} \neq \frac{1}{9}.
  $$

  **Conclusion.** $A$ et $D$ ne sont **pas** indépendants. En effet, un premier dé pair favorise les grandes sommes : $4$ et $6$ sont de grands nombres.

  **À retenir.** L’indépendance se vérifie toujours par le calcul : l’intuition peut tromper, comme pour $A$ et $B$ ici. Avec deux dés, on compte des couples **ordonnés** : $(4\,;\,6)$ et $(6\,;\,4)$ sont deux résultats différents.
---
