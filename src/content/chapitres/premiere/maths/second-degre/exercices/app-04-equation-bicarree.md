---
titre: Une équation de degré 4 qui se ramène au second degré
type: application
notion: Discriminant et racines
difficulte: Moyen
ordre: 4
enonce: |
  On veut résoudre dans $\R$ l’équation $(E) : x^4 - 5x^2 + 4 = 0$.

  1. En posant $X = x^2$, montrer que $(E)$ s’écrit $X^2 - 5X + 4 = 0$.
  2. Résoudre cette équation d’inconnue $X$.
  3. En déduire les solutions de $(E)$.
indices:
  - |
    $x^4 = (x^2)^2$. Une fois l’équation en $X$ résolue, il faut revenir à $x$ en se souvenant que $X = x^2$.
  - |
    Pour l’équation en $X$ : $\Delta = 25 - 16 = 9$. Ensuite, chaque solution $X$ positive donne deux valeurs de $x$ (car $x^2 = k$ avec $k > 0$ donne $x = -\sqrt{k}$ ou $x = \sqrt{k}$).
correction: |
  > **1. Démarche.** On exprime chaque terme de l’équation en fonction de $X = x^2$. Il suffit de remarquer que $x^4$ est le carré de $x^2$.

  Si $X = x^2$, alors $X^2 = (x^2)^2 = x^4$. En remplaçant $x^4$ par $X^2$ et $x^2$ par $X$ dans $(E)$ :

  $$
  \begin{aligned}
  & x^4 - 5x^2 + 4 = 0 \\
  \iff\ & X^2 - 5X + 4 = 0.
  \end{aligned}
  $$

  On obtient bien une équation du second degré, d’inconnue $X$.

  > **2. Démarche.** On résout cette équation avec le discriminant.

  Ici $a = 1$, $b = -5$ et $c = 4$ :

  $$
  \begin{aligned}
  \Delta &= (-5)^2 - 4 \times 1 \times 4 \\
  &= 25 - 16 \\
  &= 9 > 0
  \end{aligned}
  $$

  et $\sqrt{\Delta} = 3$. L’équation a deux solutions :

  $$
  \begin{aligned}
  X_1 &= \frac{5 - 3}{2} = 1 \\
  X_2 &= \frac{5 + 3}{2} = 4
  \end{aligned}
  $$

  **Conclusion.** L’équation $X^2 - 5X + 4 = 0$ a pour solutions $1$ et $4$.

  > **3. Démarche.** On n’a pas fini : on a trouvé $X$, mais l’inconnue de $(E)$ est $x$. On revient à $x$ en résolvant $x^2 = X_1$ puis $x^2 = X_2$. Pour $k > 0$, l’équation $x^2 = k$ a **deux** solutions, $-\sqrt{k}$ et $\sqrt{k}$.

  Un réel $x$ est solution de $(E)$ si et seulement si $x^2 = 1$ ou $x^2 = 4$.

  - $x^2 = 1 \iff x = -1$ ou $x = 1$ ;
  - $x^2 = 4 \iff x = -2$ ou $x = 2$.

  **Conclusion.** L’équation $(E)$ a quatre solutions : $S = \{-2\,;\,-1\,;\,1\,;\,2\}$.

  *Vérification pour $x = -2$ :* $(-2)^4 - 5 \times (-2)^2 + 4 = 16 - 20 + 4 = 0$.

  **À retenir.** Une équation de la forme $ax^4 + bx^2 + c = 0$ se résout en posant $X = x^2$. Ne pas oublier de revenir à $x$ à la fin. Si l’on trouvait une valeur de $X$ strictement négative, elle ne donnerait aucune solution, car un carré n’est jamais négatif.
---
