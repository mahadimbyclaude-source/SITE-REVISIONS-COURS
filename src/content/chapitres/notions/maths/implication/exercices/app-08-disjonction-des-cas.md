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

  - Si $n$ est pair : $n^2$ et $3n$ sont pairs, donc $n^2 + 3n$ est pair et $n^2 + 3n + 5$ est impair.
  - Si $n$ est impair : $n^2$ et $3n$ sont impairs, leur somme est paire, et $n^2 + 3n + 5$ est impair.

  Dans les deux cas, $n^2 + 3n + 5$ est impair.

  > **2. Démarche.** On découpe $\R$ en trois intervalles sur lesquels on sait enlever les valeurs absolues.

  - Si $x \leq -1$ : $|x - 1| + |x + 1| = (1 - x) + (-x - 1) = -2x \geq 2$.
  - Si $-1 < x < 1$ : $|x - 1| + |x + 1| = (1 - x) + (x + 1) = 2 \geq 2$.
  - Si $x \geq 1$ : $|x - 1| + |x + 1| = (x - 1) + (x + 1) = 2x \geq 2$.

  Les trois cas couvrent tous les réels : l’inégalité est vraie pour tout $x$.

  > **3. Démarche.** On sépare selon le signe de $2x - 1$, on résout dans chaque cas, et on garde seulement les solutions qui sont dans le cas étudié.

  - Si $x \geq \dfrac{1}{2}$ : l’équation devient $2x - 1 = x + 1$, soit $x = 2$, qui vérifie bien $x \geq \dfrac{1}{2}$.
  - Si $x < \dfrac{1}{2}$ : elle devient $1 - 2x = x + 1$, soit $x = 0$, qui vérifie bien $x < \dfrac{1}{2}$.

  Vérification : $|{-1}| = 1 = 0 + 1$ et $|3| = 3 = 2 + 1$. L’ensemble des solutions est $\{0\,;\,2\}$.

  **À retenir.** Les cas doivent couvrir toutes les situations possibles. Une solution trouvée dans un cas n’est valable que si elle appartient à ce cas.
---
