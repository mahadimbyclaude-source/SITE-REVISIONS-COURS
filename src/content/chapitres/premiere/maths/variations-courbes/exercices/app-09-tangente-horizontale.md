---
titre: Tangentes horizontales
type: application
notion: Tangente horizontale
difficulte: Moyen
ordre: 9

enonce: |
  Soit $f(x) = x^3 - 6x^2 + 9x$ définie sur $\R$ et $\mathcal{C}$ sa courbe représentative.

  1. Calculer $f'(x)$ et le factoriser.
  2. Déterminer les points de $\mathcal{C}$ où la tangente est horizontale.
  3. Donner l’équation de chacune de ces tangentes.

indices:
  - |
    Piste générale : une tangente horizontale a un coefficient directeur nul, donc on résout $f'(x) = 0$.
  - |
    Plus précis : $f'(x) = 3x^2 - 12x + 9 = 3(x^2 - 4x + 3)$. Cherche les racines de $x^2 - 4x + 3$.

correction: |
  > **1. Démarche.** On dérive, on met $3$ en facteur, puis on factorise le trinôme avec la somme et le produit des racines.

  $f$ est dérivable sur $\R$ et

  $$
  \begin{aligned}
  f'(x) &= 3x^2 - 12x + 9 \\
  &= 3(x^2 - 4x + 3).
  \end{aligned}
  $$

  On cherche deux nombres de somme $4$ et de produit $3$ : ce sont $1$ et $3$. Donc

  $$
  f'(x) = 3(x - 1)(x - 3).
  $$

  > **2. Démarche.** Le coefficient directeur de la tangente au point d’abscisse $x$ est $f'(x)$. La tangente est horizontale si et seulement si ce nombre est nul.

  **Étape 1 : abscisses.** $f'(x) = 0 \iff x = 1$ ou $x = 3$.

  **Étape 2 : ordonnées.** On les calcule avec $f$, et non avec $f'$ :

  $$
  \begin{aligned}
  f(1) &= 1 - 6 + 9 = 4 \\
  f(3) &= 27 - 54 + 27 = 0
  \end{aligned}
  $$

  **Conclusion.** La tangente est horizontale aux points $A(1\,;\,4)$ et $B(3\,;\,0)$.

  > **3. Démarche.** Dans la formule $y = f'(a)(x - a) + f(a)$, on remplace $f'(a)$ par $0$ : il reste $y = f(a)$.

  - Au point $A$ : $y = 0 \times (x - 1) + 4$, soit $y = 4$.
  - Au point $B$ : $y = 0 \times (x - 3) + 0$, soit $y = 0$. Cette tangente est l’axe des abscisses.

  **À retenir.** Tangente horizontale, dérivée nulle : ces deux expressions disent la même chose. Une droite horizontale a une équation de la forme $y = k$, sans $x$.
---
