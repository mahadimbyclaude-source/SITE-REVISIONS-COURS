---
titre: Vrai ou faux ?
type: controle
difficulte: Moyen
duree_estimee: 40
chapitres_mobilises:
  - quantificateurs
  - Second degré (Première)
ordre: 2

enonce: |
  Pour chaque proposition, dire si elle est vraie ou fausse, puis le démontrer.

  1. $\forall x \in \R,\ x^2 + 4x + 5 > 0$
  2. $\exists x \in \R,\ x^2 + 3x + 3 = 0$
  3. $\forall n \in \N,\ n^3 - n$ est divisible par $3$
  4. $\forall n \in \N,\ 2^n \geq n^2$
  5. $\forall x \in \R,\ \exists y \in \R,\ y^2 > x$
  6. $\exists y \in \R,\ \forall x \in \R,\ y^2 > x$
  7. $\exists x \in \interoo{0}{1},\ x^2 > x$
  8. $\forall a \in \R,\ \exists x \in \R,\ x^2 - ax - 1 = 0$
  9. Pour chaque proposition fausse, écrire sa négation (qui est donc vraie).

indices:
  - |
    Un « pour tout » vrai se démontre sur un élément quelconque, un « pour tout » faux se réfute par un contre-exemple. Un « il existe » vrai se démontre par un exemple, un « il existe » faux en traitant tous les éléments.
  - |
    Question 3 : factorise $n^3 - n = (n - 1)n(n + 1)$. Question 5 : essaie $y = |x| + 1$. Question 6 : pour un $y$ donné, choisis $x = y^2$. Question 8 : calcule le discriminant.

correction: |
  > **1. Démarche.** On écrit la forme canonique.

  Vraie. Soit $x \in \R$ : $x^2 + 4x + 5 = (x + 2)^2 + 1 \geq 1 > 0$.

  > **2. Démarche.** On calcule le discriminant.

  Fausse : $\Delta = 9 - 12 = -3 < 0$, donc l’équation n’a aucune solution réelle.

  > **3. Démarche.** On factorise et on utilise trois entiers consécutifs.

  Vraie. Soit $n \in \N$ : $n^3 - n = n(n^2 - 1) = (n - 1)n(n + 1)$. Parmi trois entiers consécutifs, l’un est un multiple de $3$, donc leur produit est divisible par $3$. (Pour $n = 0$, le produit vaut $0$, qui est bien divisible par $3$.)

  > **4. Démarche.** On teste les petites valeurs de $n$.

  Fausse : pour $n = 3$, $2^3 = 8 < 9 = 3^2$.

  > **5. Démarche.** On choisit $y$ en fonction de $x$.

  Vraie. Soit $x \in \R$ et $y = |x| + 1$. Comme $y \geq 1$, on a $y^2 \geq y = |x| + 1 > |x| \geq x$.

  > **6. Démarche.** On montre qu’aucun $y$ ne convient pour tous les $x$.

  Fausse. Soit $y \in \R$ ; pour $x = y^2$, on n’a pas $y^2 > x$. Aucun $y$ ne convient pour tous les $x$.

  > **7. Démarche.** On étudie le signe de $x^2 - x$ sur l’intervalle.

  Fausse. Soit $x \in \interoo{0}{1}$ : $x^2 - x = x(x - 1)$ avec $x > 0$ et $x - 1 < 0$, donc $x^2 - x < 0$, soit $x^2 < x$.

  > **8. Démarche.** Pour un $a$ quelconque, le discriminant garantit l’existence de $x$.

  Vraie. Soit $a \in \R$ : le discriminant de $x^2 - ax - 1$ vaut $a^2 + 4 > 0$, donc l’équation a deux solutions réelles.

  > **9. Démarche.** On échange les quantificateurs et on nie la propriété finale.

  - Négation de 2 : $\forall x \in \R,\ x^2 + 3x + 3 \neq 0$.
  - Négation de 4 : $\exists n \in \N,\ 2^n < n^2$.
  - Négation de 6 : $\forall y \in \R,\ \exists x \in \R,\ y^2 \leq x$.
  - Négation de 7 : $\forall x \in \interoo{0}{1},\ x^2 \leq x$.

  **À retenir.** Les propositions 5 et 6 ne diffèrent que par l’ordre des quantificateurs, et elles n’ont pas la même valeur de vérité.
---
