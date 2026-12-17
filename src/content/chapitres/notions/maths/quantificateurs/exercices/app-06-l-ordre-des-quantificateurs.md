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

  **a** est vraie : soit $x \in \R$, alors $y = -x$ convient.

  **b** est fausse : soit $y \in \R$ ; pour $x = 1 - y$, on a $x + y = 1 \neq 0$. Aucun $y$ ne convient pour tous les $x$.

  > **2. Démarche.** Même raisonnement avec des entiers.

  **a** est vraie : soit $n \in \N$, alors $m = n + 1$ convient. **b** est fausse : soit $m \in \N$ ; pour $n = m$, on n’a pas $m > n$. Il n’y a pas de plus grand entier.

  > **3. Démarche.** Pour **a**, on cherche un $x$ qui marche pour tous les $y$.

  **a** est vraie : $x = 0$ convient, car $0 \times y = 0$ pour tout $y$. Donc **b** est vraie aussi : pour chaque $y$, le même $x = 0$ convient.

  > **4. Démarche.** On regarde quels réels sont des carrés.

  **a** est fausse : pour $x = -1$, aucun réel $y$ ne vérifie $y^2 = -1$. **b** est vraie : soit $x \geq 0$, alors $y = \sqrt{x}$ convient.

  **À retenir.** $\exists y\ \forall x$ entraîne $\forall x\ \exists y$ (question 3), mais la réciproque est fausse (questions 1 et 2). L’ensemble compte aussi (question 4).
---
