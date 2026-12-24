---
titre: Calculer le discriminant et résoudre
type: application
notion: Discriminant et racines
difficulte: Facile
ordre: 3
enonce: |
  Résoudre dans $\R$ les équations suivantes.

  1. $3x^2 - 5x - 2 = 0$
  2. $x^2 - 6x + 9 = 0$
  3. $-2x^2 + x - 3 = 0$
indices:
  - |
    Chaque équation est de la forme $ax^2 + bx + c = 0$. Commence par identifier $a$, $b$ et $c$ (attention aux signes), puis calcule le discriminant.
  - |
    $\Delta = b^2 - 4ac$. Si $\Delta > 0$, les solutions sont $\dfrac{-b - \sqrt{\Delta}}{2a}$ et $\dfrac{-b + \sqrt{\Delta}}{2a}$ ; si $\Delta = 0$, l’unique solution est $-\dfrac{b}{2a}$ ; si $\Delta < 0$, il n’y en a pas.
correction: |
  > **1. Démarche.** L’équation est de la forme $ax^2 + bx + c = 0$. On identifie $a$, $b$ et $c$ **avec leurs signes**, on calcule le discriminant $\Delta = b^2 - 4ac$, puis son signe indique le nombre de solutions.

  **Étape 1 : discriminant.** Ici $a = 3$, $b = -5$ et $c = -2$ :

  $$
  \begin{aligned}
  \Delta &= b^2 - 4ac \\
  &= (-5)^2 - 4 \times 3 \times (-2) \\
  &= 25 + 24 \\
  &= 49.
  \end{aligned}
  $$

  **Étape 2 : nombre de solutions.** $\Delta = 49 > 0$, donc l’équation a deux solutions distinctes. On a $\sqrt{\Delta} = \sqrt{49} = 7$ et $-b = 5$.

  **Étape 3 : calcul des solutions.**

  $$
  \begin{aligned}
  x_1 &= \frac{-b - \sqrt{\Delta}}{2a} \\
  &= \frac{5 - 7}{2 \times 3} \\
  &= \frac{-2}{6} \\
  &= -\frac{1}{3},
  \end{aligned}
  $$

  $$
  x_2 = \frac{-b + \sqrt{\Delta}}{2a} = \frac{5 + 7}{2 \times 3} = \frac{12}{6} = 2.
  $$

  **Conclusion.** L’ensemble des solutions est $S = \left\{-\dfrac{1}{3}\,;\,2\right\}$.

  *Vérification pour $x = 2$ :* $3 \times 4 - 5 \times 2 - 2 = 12 - 10 - 2 = 0$.

  > **2. Démarche.** Même méthode. Si $\Delta = 0$, l’équation a une seule solution, $x_0 = -\dfrac{b}{2a}$.

  Ici $a = 1$, $b = -6$ et $c = 9$ :

  $$
  \begin{aligned}
  \Delta &= (-6)^2 - 4 \times 1 \times 9 \\
  &= 36 - 36 \\
  &= 0.
  \end{aligned}
  $$

  Comme $\Delta = 0$, il y a une seule solution :

  $$
  x_0 = -\frac{b}{2a} = -\frac{-6}{2 \times 1} = 3.
  $$

  **Conclusion.** $S = \{3\}$.

  *Méthode plus rapide :* on reconnaît l’identité remarquable $x^2 - 6x + 9 = (x - 3)^2$. Un carré est nul si et seulement si le nombre élevé au carré est nul, donc $x - 3 = 0$, soit $x = 3$.

  > **3. Démarche.** Même méthode. Il faut être attentif aux signes : $a$ et $c$ sont négatifs tous les deux.

  Ici $a = -2$, $b = 1$ et $c = -3$ :

  $$
  \begin{aligned}
  \Delta &= 1^2 - 4 \times (-2) \times (-3) \\
  &= 1 - 24 \\
  &= -23.
  \end{aligned}
  $$

  Comme $\Delta < 0$, l’équation n’a pas de solution réelle.

  **Conclusion.** $S = \varnothing$ (l’ensemble vide).

  **À retenir.** Le signe de $\Delta$ donne le nombre de solutions réelles : deux si $\Delta > 0$, une seule si $\Delta = 0$, aucune si $\Delta < 0$. Le produit $-4ac$ est positif quand $a$ et $c$ sont de signes contraires : dans ce cas, il y a toujours deux solutions.
---
