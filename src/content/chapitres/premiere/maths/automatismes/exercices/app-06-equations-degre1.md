---
titre: Équations, inéquations et système
type: application
notion: Équations de degré 1
difficulte: Facile
ordre: 6

enonce: |
  1. Résoudre $3x - 7 = 11$.
  2. Résoudre $5 - 2x > 9$.
  3. Résoudre $\dfrac{x - 1}{3} = \dfrac{2x + 1}{4}$.
  4. Résoudre le système $\begin{cases} 2x + y = 7 \\ x - y = -1 \end{cases}$.

indices:
  - |
    Piste générale : isole $x$ en faisant les mêmes opérations des deux côtés. Attention au sens de l’inégalité quand tu divises par un nombre négatif.
  - |
    Plus précis : pour la 3, utilise le produit en croix. Pour le système, additionne les deux équations pour éliminer $y$.

correction: |
  > **1. Démarche.** C’est une équation du premier degré : on isole $x$ en faisant la même opération dans les deux membres.

  $$
  \begin{aligned}
  3x - 7 = 11 &\iff 3x = 11 + 7 \\
  &\iff 3x = 18 \\
  &\iff x = \frac{18}{3} = 6.
  \end{aligned}
  $$

  **Conclusion.** $S = \{6\}$. *Vérification :* $3 \times 6 - 7 = 18 - 7 = 11$.

  > **2. Démarche.** On isole $x$ de la même façon. Attention : quand on divise une inégalité par un nombre **négatif**, on change son sens.

  $$
  \begin{aligned}
  5 - 2x > 9 &\iff -2x > 9 - 5 \\
  &\iff -2x > 4 \\
  &\iff x < \frac{4}{-2} \\
  &\iff x < -2.
  \end{aligned}
  $$

  **Conclusion.** $S = \interoo{-\infty}{-2}$. *Vérification :* pour $x = -3$, on a $5 + 6 = 11 > 9$.

  > **3. Démarche.** Deux fractions sont égales si et seulement si leurs produits en croix sont égaux. On se ramène ainsi à une équation du premier degré sans fraction.

  $$
  \begin{aligned}
  & \frac{x - 1}{3} = \frac{2x + 1}{4} \\
  \iff\ & 4(x - 1) = 3(2x + 1) \\
  \iff\ & 4x - 4 = 6x + 3 \\
  \iff\ & 4x - 6x = 3 + 4 \\
  \iff\ & -2x = 7 \\
  \iff\ & x = -\frac{7}{2}.
  \end{aligned}
  $$

  **Conclusion.** $S = \left\{-\dfrac{7}{2}\right\}$.

  > **4. Démarche.** Les coefficients de $y$ sont opposés ($+1$ et $-1$) : en **ajoutant** les deux équations, $y$ disparaît. On trouve $x$, puis on remplace pour trouver $y$.

  On remplace la seconde ligne par la somme des deux ($L_2 \leftarrow L_1 + L_2$) :

  $$
  \begin{aligned}
  & \begin{cases} 2x + y = 7 \\ x - y = -1 \end{cases} \\[6pt]
  \iff\ & \begin{cases} 2x + y = 7 \\ 3x = 6 \end{cases} \\[6pt]
  \iff\ & \begin{cases} 2 \times 2 + y = 7 \\ x = 2 \end{cases} \\[6pt]
  \iff\ & \begin{cases} x = 2 \\ y = 3 \end{cases}
  \end{aligned}
  $$

  **Conclusion.** $S = \{(2\,;\,3)\}$. *Vérification :* $2 \times 2 + 3 = 7$ et $2 - 3 = -1$.

  **À retenir.** Une seule différence entre une équation et une inéquation du premier degré : le sens de l’inégalité change quand on multiplie ou divise par un nombre négatif.
---
