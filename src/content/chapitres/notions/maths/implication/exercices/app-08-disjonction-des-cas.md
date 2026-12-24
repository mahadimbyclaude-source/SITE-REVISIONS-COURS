---
titre: Raisonner par disjonction des cas
type: application
notion: Raisonnements
difficulte: Moyen
ordre: 8

enonce: |
  1. Montrer que pour tout entier naturel $n$, le nombre $n^2 + 3n + 5$ est impair.
  2. Montrer que pour tout réel $x$, $|x - 1| + |x + 1| \geq 2$.
  3. Résoudre l’équation $|2x - 1| = x + 1$.

indices:
  - |
    Question 1 : distingue $n$ pair et $n$ impair. Question 2 : les valeurs absolues changent d’expression en $-1$ et en $1$ : sépare les cas $x \leq -1$, $-1 < x < 1$ et $x \geq 1$.
  - |
    Question 3 : $|2x - 1| = 2x - 1$ si $x \geq \dfrac{1}{2}$, et $1 - 2x$ sinon. Dans chaque cas, vérifie que la solution trouvée est bien dans le cas étudié.

correction: |
  > **1. Démarche.** Tout entier est pair ou impair : on traite les deux cas.

  Soit $n$ un entier naturel. Il est pair ou impair.

  **Cas 1 : $n$ est pair.** $n^2$ et $3n$ sont pairs, donc $n^2 + 3n$ est pair. En ajoutant $5$, qui est impair, on obtient un nombre impair.

  **Cas 2 : $n$ est impair.** $n^2$ et $3n$ sont impairs. La somme de deux nombres impairs est paire, donc $n^2 + 3n$ est pair. En ajoutant $5$, on obtient un nombre impair.

  **Conclusion.** Dans tous les cas, $n^2 + 3n + 5$ est impair.

  > **2. Démarche.** On découpe $\R$ en trois intervalles sur lesquels on sait enlever les valeurs absolues.

  **Étape 1 : choix des cas.** $x - 1$ change de signe en $1$, et $x + 1$ change de signe en $-1$ : il y a trois cas.

  **Étape 2 : étude de chaque cas.**

  - Si $x \leq -1$ : $|x - 1| + |x + 1| = (1 - x) + (-x - 1) = -2x$. Or $x \leq -1$, donc $-2x \geq 2$.
  - Si $-1 < x < 1$ : $|x - 1| + |x + 1| = (1 - x) + (x + 1) = 2$.
  - Si $x \geq 1$ : $|x - 1| + |x + 1| = (x - 1) + (x + 1) = 2x$. Or $x \geq 1$, donc $2x \geq 2$.

  **Conclusion.** Les trois cas couvrent tous les réels : $|x - 1| + |x + 1| \geq 2$ pour tout réel $x$.

  > **3. Démarche.** On sépare selon le signe de $2x - 1$, on résout dans chaque cas, et on garde seulement les solutions qui sont dans le cas étudié.

  **Étape 1 : choix des cas.** $2x - 1$ change de signe en $\dfrac{1}{2}$.

  **Cas 1 : $x \geq \dfrac{1}{2}$.** Alors $|2x - 1| = 2x - 1$ :

  $$
  2x - 1 = x + 1 \iff x = 2.
  $$

  $2 \geq \dfrac{1}{2}$ : cette valeur convient.

  **Cas 2 : $x < \dfrac{1}{2}$.** Alors $|2x - 1| = 1 - 2x$ :

  $$
  \begin{aligned}
  1 - 2x = x + 1 &\iff -3x = 0 \\
  &\iff x = 0.
  \end{aligned}
  $$

  $0 < \dfrac{1}{2}$ : cette valeur convient.

  **Conclusion.** L’ensemble des solutions est $\{0\,;\,2\}$.

  *Vérification :* $|2 \times 0 - 1| = 1 = 0 + 1$ et $|2 \times 2 - 1| = 3 = 2 + 1$.

  **À retenir.** Les cas doivent couvrir toutes les situations possibles. Une solution trouvée dans un cas n’est valable que si elle appartient à ce cas.
---
