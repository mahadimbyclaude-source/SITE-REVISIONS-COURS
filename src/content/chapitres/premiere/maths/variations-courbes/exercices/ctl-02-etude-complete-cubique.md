---
titre: Étude complète d’une fonction de degré 3
type: controle
difficulte: Difficile
duree_estimee: 40
chapitres_mobilises:
  - variations-courbes
  - derivation
ordre: 2

enonce: |
  Soit $f(x) = x^3 - 3x^2 - 9x + 5$ définie sur $\R$ et $\mathcal{C}$ sa courbe.

  1. Montrer que $f'(x) = 3(x + 1)(x - 3)$.
  2. Dresser le tableau de variations de $f$.
  3. Déterminer l’équation de la tangente $T$ à $\mathcal{C}$ au point d’abscisse $0$.
  4. Montrer que l’équation $f(x) = 0$ admet exactement trois solutions. Encadrer chacune par deux entiers consécutifs.
  5. Existe-t-il des tangentes à $\mathcal{C}$ parallèles à la droite d’équation $y = -9x$ ? Si oui, donner les points de contact.

indices:
  - |
    Piste générale : $f'(x) = 3x^2 - 6x - 9 = 3(x^2 - 2x - 3)$ et $x^2 - 2x - 3 = (x + 1)(x - 3)$.
  - |
    Pour la question 4 : calcule $f(-1) = 10$ et $f(3) = -22$, puis cherche les changements de signe de $f$ en testant des entiers : $f(-3)$, $f(-2)$, $f(0)$, $f(1)$, $f(4)$, $f(5)$.
  - |
    Pour la question 5, deux droites sont parallèles si elles ont le même coefficient directeur : résous $f'(x) = -9$.

correction: |
  > **1. Démarche.** On dérive terme à terme, on met $3$ en facteur, puis on factorise le trinôme.

  $f$ est dérivable sur $\R$ et

  $$
  \begin{aligned}
  f'(x) &= 3x^2 - 6x - 9 \\
  &= 3(x^2 - 2x - 3).
  \end{aligned}
  $$

  On cherche deux nombres de somme $2$ et de produit $-3$ : ce sont $-1$ et $3$. Donc

  $$
  f'(x) = 3(x + 1)(x - 3).
  $$

  > **2. Démarche.** On étudie le signe du trinôme $f'(x)$, puis on calcule $f(-1)$ et $f(3)$.

  **Étape 1 : signe.** Le coefficient $3$ est positif : $f'(x)$ est positif à l’extérieur de $-1$ et $3$, négatif entre eux.

  **Étape 2 : valeurs.**

  $$
  \begin{aligned}
  f(-1) &= -1 - 3 + 9 + 5 = 10 \\
  f(3) &= 27 - 27 - 27 + 5 = -22
  \end{aligned}
  $$

  **Étape 3 : tableau.**

  $$
  \begin{array}{|c|ccccccc|}
  \hline
  x & -\infty & & -1 & & 3 & & +\infty \\
  \hline
  f'(x) & & + & 0 & - & 0 & + & \\
  \hline
   & & & 10 & & & & \\
  f & & \nearrow & & \searrow & & \nearrow & \\
   & & & & & -22 & & \\
  \hline
  \end{array}
  $$

  > **3. Démarche.** On applique $y = f'(0)(x - 0) + f(0)$.

  $f(0) = 5$ et $f'(0) = 3 \times 1 \times (-3) = -9$.

  **Conclusion.** La tangente $T$ a pour équation $y = -9x + 5$.

  > **4. Démarche.** On compte les solutions sur chaque intervalle où $f$ est monotone. Pour trouver les encadrements, on calcule $f$ en des nombres entiers et on repère les changements de signe.

  **Étape 1 : quelques valeurs.**

  $$
  \begin{array}{|c|cccccc|}
  \hline
  x & -3 & -2 & 0 & 1 & 4 & 5 \\
  \hline
  f(x) & -22 & 3 & 5 & -6 & -15 & 10 \\
  \hline
  \end{array}
  $$

  **Étape 2 : une solution par intervalle.** La courbe de $f$ est d’un seul tenant, et $f$ est strictement monotone sur chaque intervalle : elle s’y annule donc une fois au plus.

  - Sur $\interof{-\infty}{-1}$, $f$ est croissante, avec $f(-3) < 0$ et $f(-2) > 0$ : une solution, entre $-3$ et $-2$.
  - Sur $\interff{-1}{3}$, $f$ est décroissante, avec $f(0) > 0$ et $f(1) < 0$ : une solution, entre $0$ et $1$.
  - Sur $\interfo{3}{+\infty}$, $f$ est croissante, avec $f(4) < 0$ et $f(5) > 0$ : une solution, entre $4$ et $5$.

  **Conclusion.** L’équation $f(x) = 0$ admet exactement trois solutions, situées dans $\interoo{-3}{-2}$, $\interoo{0}{1}$ et $\interoo{4}{5}$.

  > **5. Démarche.** Deux droites non verticales sont parallèles si et seulement si elles ont le même coefficient directeur. Celui de la tangente au point d’abscisse $x$ est $f'(x)$ : on résout $f'(x) = -9$.

  **Étape 1 : équation.**

  $$
  \begin{aligned}
  & f'(x) = -9 \\
  \iff\ & 3x^2 - 6x - 9 = -9 \\
  \iff\ & 3x^2 - 6x = 0 \\
  \iff\ & 3x(x - 2) = 0 \\
  \iff\ & x = 0 \ \text{ ou } \ x = 2.
  \end{aligned}
  $$

  **Étape 2 : points de contact.** $f(0) = 5$ et $f(2) = 8 - 12 - 18 + 5 = -17$.

  **Conclusion.** Oui, il y en a deux, aux points $(0\,;\,5)$ et $(2\,;\,-17)$. La première est la tangente $T$ de la question 3.

  **À retenir.** Un changement de signe entre deux entiers permet de localiser une solution. Pour les tangentes parallèles à une droite donnée, on résout $f'(x) = m$, où $m$ est le coefficient directeur de cette droite.
---
