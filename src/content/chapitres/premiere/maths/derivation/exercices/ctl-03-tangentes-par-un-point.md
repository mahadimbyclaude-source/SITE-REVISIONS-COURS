---
titre: Tangentes passant par un point donné
type: controle
difficulte: Très difficile
duree_estimee: 50
chapitres_mobilises:
  - derivation
  - second-degre
ordre: 3
enonce: |
  Soit $f$ la fonction définie sur $\R$ par $f(x) = x^2 - 2x + 3$, et $\mathcal{P}$ sa courbe (une parabole). Pour tout réel $a$, on note $T_a$ la tangente à $\mathcal{P}$ au point d’abscisse $a$.

  **Partie A**

  1. Montrer que $T_a$ a pour équation $y = (2a - 2)x - a^2 + 3$.
  2. On considère le point $A(1\,;\,-2)$. Montrer que $T_a$ passe par $A$ si et seulement si $a^2 - 2a - 3 = 0$.
  3. En déduire les équations des tangentes à $\mathcal{P}$ qui passent par $A$.

  **Partie B**

  Soit $m$ un réel et $A_m(1\,;\,m)$.

  1. Montrer que $T_a$ passe par $A_m$ si et seulement si $a^2 - 2a + m - 1 = 0$.
  2. Déterminer, selon les valeurs de $m$, le nombre de tangentes à $\mathcal{P}$ passant par $A_m$.
  3. Calculer $f(1)$ et interpréter graphiquement le résultat de la question précédente.
indices:
  - |
    Partie A : utilise $y = f'(a)(x - a) + f(a)$, puis écris que les coordonnées de $A$ vérifient l’équation de $T_a$. Partie B : même idée, l’inconnue est $a$ et $m$ est un paramètre.
  - |
    $f'(a) = 2a - 2$. En remplaçant $x$ par $1$ dans l’équation de $T_a$, on obtient $y = -a^2 + 2a + 1$. Partie B : le nombre de tangentes est le nombre de solutions $a$ de $a^2 - 2a + m - 1 = 0$, donc il dépend du signe de son discriminant $\Delta = 8 - 4m$.
correction: |
  **Partie A**

  > **1. Démarche.** On applique la formule $y = f'(a)(x - a) + f(a)$ sans remplacer $a$ par un nombre, puis on développe pour obtenir la forme demandée.

  **Étape 1 : $f'(a)$ et $f(a)$.** $f$ est une fonction polynôme, donc elle est dérivable sur $\R$ et $f'(x) = 2x - 2$. Donc

  $$
  \begin{aligned}
  f'(a) &= 2a - 2 \\
  f(a) &= a^2 - 2a + 3.
  \end{aligned}
  $$

  **Étape 2 : équation de $T_a$.** On remplace, puis on développe $(2a - 2) \times (-a) = -2a^2 + 2a$ :

  $$
  \begin{aligned}
  y &= (2a - 2)(x - a) + a^2 - 2a + 3 \\
  &= (2a - 2)x - 2a^2 + 2a + a^2 - 2a + 3 \\
  &= (2a - 2)x - a^2 + 3.
  \end{aligned}
  $$

  **Conclusion.** $T_a$ a pour équation $y = (2a - 2)x - a^2 + 3$.

  > **2. Démarche.** Un point appartient à une droite si et seulement si ses coordonnées vérifient l’équation de cette droite. On remplace donc $x$ par $1$ et $y$ par $-2$.

  $$
  \begin{aligned}
  & A \in T_a \\
  \iff\ & -2 = (2a - 2) \times 1 - a^2 + 3 \\
  \iff\ & -2 = 2a - 2 - a^2 + 3 \\
  \iff\ & -2 = -a^2 + 2a + 1 \\
  \iff\ & a^2 - 2a - 3 = 0.
  \end{aligned}
  $$

  **Conclusion.** $T_a$ passe par $A$ si et seulement si $a^2 - 2a - 3 = 0$.

  > **3. Démarche.** On résout l’équation de la question 2, d’inconnue $a$. Chaque solution donne une tangente : on remplace $a$ par sa valeur dans l’équation de $T_a$.

  **Étape 1 : résolution.** Le discriminant est $\Delta = (-2)^2 - 4 \times 1 \times (-3) = 4 + 12 = 16 > 0$. Il y a deux solutions :

  $$
  \begin{aligned}
  a &= \frac{2 - \sqrt{16}}{2} = -1 \\
  a &= \frac{2 + \sqrt{16}}{2} = 3.
  \end{aligned}
  $$

  **Étape 2 : équations des tangentes.**

  - Pour $a = -1$ : $y = (2 \times (-1) - 2)x - (-1)^2 + 3 = -4x + 2$.
  - Pour $a = 3$ : $y = (2 \times 3 - 2)x - 3^2 + 3 = 4x - 6$.

  **Conclusion.** Deux tangentes à $\mathcal{P}$ passent par $A$ : $T_{-1}$, d’équation $y = -4x + 2$, et $T_3$, d’équation $y = 4x - 6$.

  *Vérification :* pour $x = 1$, on obtient $-4 + 2 = -2$ et $4 - 6 = -2$. Les deux droites passent bien par $A(1\,;\,-2)$.

  **Partie B**

  > **1. Démarche.** C’est le même raisonnement que dans la partie A, avec $m$ à la place de $-2$.

  $$
  \begin{aligned}
  & A_m \in T_a \\
  \iff\ & m = (2a - 2) \times 1 - a^2 + 3 \\
  \iff\ & m = -a^2 + 2a + 1 \\
  \iff\ & a^2 - 2a + m - 1 = 0.
  \end{aligned}
  $$

  > **2. Démarche.** À chaque solution $a$ de cette équation correspond une tangente passant par $A_m$, et deux valeurs différentes de $a$ donnent deux tangentes différentes, car leurs coefficients directeurs $2a - 2$ sont différents. Le nombre de tangentes est donc le nombre de solutions : il dépend du signe du discriminant.

  **Étape 1 : discriminant.** L’équation est du second degré, d’inconnue $a$, de coefficients $1$, $-2$ et $m - 1$ :

  $$
  \begin{aligned}
  \Delta &= (-2)^2 - 4 \times 1 \times (m - 1) \\
  &= 4 - 4m + 4 \\
  &= 8 - 4m \\
  &= 4(2 - m).
  \end{aligned}
  $$

  **Étape 2 : discussion.** Comme $4 > 0$, $\Delta$ a le signe de $2 - m$.

  - Si $m < 2$ : $\Delta > 0$, l’équation a deux solutions, donc **deux** tangentes passent par $A_m$.
  - Si $m = 2$ : $\Delta = 0$, l’équation a une seule solution, $a = \dfrac{2}{2} = 1$, donc **une seule** tangente passe par $A_2$.
  - Si $m > 2$ : $\Delta < 0$, l’équation n’a pas de solution réelle, donc **aucune** tangente ne passe par $A_m$.

  > **3. Démarche.** Les points $A_m$ sont tous sur la droite verticale $x = 1$. On compare leur ordonnée $m$ à celle du point de la parabole situé sur cette droite, qui vaut $f(1)$.

  On calcule $f(1) = 1^2 - 2 \times 1 + 3 = 2$. Le point de $\mathcal{P}$ d’abscisse $1$ est donc $A_2(1\,;\,2)$. C’est le sommet de la parabole, car $f'(1) = 0$.

  - Pour $m = 2$, le point est **sur** la parabole : la seule tangente qui passe par lui est la tangente en ce point, d’équation $y = 2$.
  - Pour $m < 2$, le point est **en dessous** de la parabole, donc à l’extérieur : on peut tracer deux tangentes, comme pour le point $A$ de la partie A, où $m = -2$.
  - Pour $m > 2$, le point est **au-dessus** du sommet, à l’intérieur de la parabole : aucune tangente ne l’atteint.

  **Conclusion.** Le nombre de tangentes issues de $A_m$ est $2$, $1$ ou $0$, selon que $A_m$ est à l’extérieur de la parabole, sur la parabole ou à l’intérieur.

  **À retenir.** Pour trouver les tangentes qui passent par un point extérieur à la courbe, on écrit l’équation de $T_a$ avec $a$ inconnu, on y remplace $x$ et $y$ par les coordonnées du point, puis on résout l’équation obtenue, d’inconnue $a$. Ne pas confondre l’abscisse $a$ du point de contact et l’abscisse du point donné.
---
