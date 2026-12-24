---
titre: Fonctions affines
type: application
notion: Fonction affine
difficulte: Facile
ordre: 7

enonce: |
  Soit $A(1\,;\,3)$ et $B(3\,;\,7)$.

  1. Déterminer l’expression de la fonction affine $f$ dont la droite passe par $A$ et $B$.
  2. Calculer $f(5)$.
  3. Déterminer l’antécédent de $15$ par $f$.
  4. Déterminer le point d’intersection de la droite avec celle d’équation $y = -x + 7$.

indices:
  - |
    Piste générale : coefficient directeur $m = \dfrac{y_B - y_A}{x_B - x_A}$ puis ordonnée à l’origine avec un point.
  - |
    Plus précis : l’intersection se trouve en résolvant $f(x) = -x + 7$.

correction: |
  > **1. Démarche.** Une fonction affine s’écrit $f(x) = mx + p$. Le coefficient directeur $m$ se calcule avec les deux points, puis l’ordonnée à l’origine $p$ se trouve en écrivant que la droite passe par l’un d’eux.

  **Étape 1 : calcul de $m$.**

  $$
  m = \frac{y_B - y_A}{x_B - x_A} = \frac{7 - 3}{3 - 1} = \frac{4}{2} = 2.
  $$

  Donc $f(x) = 2x + p$.

  **Étape 2 : calcul de $p$.** La droite passe par $A(1\,;\,3)$, donc $f(1) = 3$ :

  $$
  2 \times 1 + p = 3 \iff p = 3 - 2 = 1.
  $$

  **Conclusion.** $f(x) = 2x + 1$. *Vérification avec $B$ :* $f(3) = 2 \times 3 + 1 = 7$.

  > **2. Démarche.** Calculer $f(5)$, c’est calculer l’**image** de $5$ : on remplace $x$ par $5$.

  $$
  f(5) = 2 \times 5 + 1 = 11.
  $$

  > **3. Démarche.** L’**antécédent** de $15$ est le nombre $x$ dont l’image est $15$ : on résout l’équation $f(x) = 15$.

  $$
  \begin{aligned}
  & 2x + 1 = 15 \\
  \iff\ & 2x = 14 \\
  \iff\ & x = 7.
  \end{aligned}
  $$

  **Conclusion.** L’antécédent de $15$ par $f$ est $7$.

  > **4. Démarche.** Le point d’intersection appartient aux deux droites : ses coordonnées vérifient les deux équations à la fois. On résout donc un système.

  On remplace $y$ par $2x + 1$ dans la seconde équation. On obtient $2x + 1 = -x + 7$, soit $3x = 6$, donc $x = 2$ :

  $$
  \begin{aligned}
  & \begin{cases} y = 2x + 1 \\ y = -x + 7 \end{cases} \\[6pt]
  \iff\ & \begin{cases} y = 2x + 1 \\ 2x + 1 = -x + 7 \end{cases} \\[6pt]
  \iff\ & \begin{cases} y = 2 \times 2 + 1 \\ x = 2 \end{cases} \\[6pt]
  \iff\ & \begin{cases} x = 2 \\ y = 5 \end{cases}
  \end{aligned}
  $$

  **Conclusion.** Les deux droites se coupent au point de coordonnées $(2\,;\,5)$. *Vérification avec la seconde droite :* $-2 + 7 = 5$.

  **À retenir.** Image : on remplace $x$ et on calcule. Antécédent : on résout une équation. Intersection de deux droites : on résout un système.
---
