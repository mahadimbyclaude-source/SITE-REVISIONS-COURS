---
titre: L’ordre des quantificateurs
type: application
notion: Plusieurs quantificateurs
difficulte: Moyen
ordre: 6

enonce: |
  Pour chaque paire, dire laquelle des deux propositions est vraie (elles peuvent l’être toutes les deux), en justifiant.

  1. **a.** $\forall x \in \R,\ \exists y \in \R,\ x + y = 0$ ; **b.** $\exists y \in \R,\ \forall x \in \R,\ x + y = 0$
  2. **a.** $\forall n \in \N,\ \exists m \in \N,\ m > n$ ; **b.** $\exists m \in \N,\ \forall n \in \N,\ m > n$
  3. **a.** $\exists x \in \R,\ \forall y \in \R,\ xy = 0$ ; **b.** $\forall y \in \R,\ \exists x \in \R,\ xy = 0$
  4. **a.** $\forall x \in \R,\ \exists y \in \R,\ y^2 = x$ ; **b.** $\forall x \in \interfo{0}{+\infty},\ \exists y \in \R,\ y^2 = x$

indices:
  - |
    Dans $\forall x\ \exists y$, on peut choisir $y$ en fonction de $x$. Dans $\exists y\ \forall x$, il faut un même $y$ pour tous les $x$.
  - |
    Pour réfuter $\exists y\ \forall x$, on montre que pour tout $y$, il y a un $x$ qui ne convient pas : c’est la négation $\forall y\ \exists x$.

correction: |
  > **1. Démarche.** Pour **a**, on choisit $y$ en fonction de $x$. Pour **b**, on montre qu’aucun $y$ ne convient pour tous les $x$.

  **1.a.** Soit $x$ un réel quelconque. On choisit $y = -x$ : alors $x + y = x - x = 0$. La proposition est vraie.

  **1.b.** Un même réel $y$ devrait convenir pour tous les $x$. Soit $y$ un réel quelconque. Pour $x = 1 - y$, on obtient $x + y = 1 \neq 0$. Aucun $y$ ne convient : la proposition est fausse.

  **Conclusion.** **a** est vraie et **b** est fausse.

  > **2. Démarche.** Même raisonnement avec des entiers.

  **2.a.** Soit $n$ un entier naturel quelconque. On choisit $m = n + 1$ : c’est un entier naturel, et $m > n$. La proposition est vraie.

  **2.b.** Un même entier $m$ devrait être plus grand que tous les entiers. Soit $m$ un entier naturel quelconque. Pour $n = m$, on n’a pas $m > n$. Aucun $m$ ne convient : la proposition est fausse.

  **Conclusion.** **a** est vraie et **b** est fausse : il n’y a pas de plus grand entier.

  > **3. Démarche.** Pour **a**, on cherche un $x$ qui marche pour tous les $y$.

  **3.a.** On choisit $x = 0$. Pour tout réel $y$, $xy = 0 \times y = 0$. La proposition est vraie.

  **3.b.** Soit $y$ un réel quelconque. On choisit $x = 0$, comme à la question précédente : $xy = 0$. La proposition est vraie.

  **Conclusion.** Les deux propositions sont vraies.

  > **4. Démarche.** On regarde quels réels sont des carrés.

  **4.a.** Pour $x = -1$, il faudrait un réel $y$ tel que $y^2 = -1$. C’est impossible, car un carré est positif. La proposition est fausse.

  **4.b.** Soit $x$ un réel positif quelconque. On choisit $y = \sqrt{x}$, qui existe car $x \geq 0$ : alors $y^2 = x$. La proposition est vraie.

  **Conclusion.** **a** est fausse et **b** est vraie : seul l’ensemble a changé.

  **À retenir.** $\exists y\ \forall x$ entraîne $\forall x\ \exists y$ (question 3), mais la réciproque est fausse (questions 1 et 2). L’ensemble compte aussi (question 4).
---
