---
titre: Racine évidente, somme et produit
type: application
notion: Somme et produit des racines
difficulte: Moyen
ordre: 7
enonce: |
  1. Vérifier que $1$ est solution de l’équation $5x^2 - 3x - 2 = 0$, puis en déduire l’autre solution sans calculer le discriminant.
  2. Trouver deux nombres réels dont la somme vaut $7$ et le produit vaut $10$.
indices:
  - |
    Si $x_1$ et $x_2$ sont les racines de $ax^2 + bx + c$, on connaît leur somme et leur produit en fonction de $a$, $b$ et $c$.
  - |
    $x_1 x_2 = \dfrac{c}{a}$ et $x_1 + x_2 = -\dfrac{b}{a}$. Pour la 2, deux nombres de somme $S$ et de produit $P$ sont les solutions de $x^2 - Sx + P = 0$.
correction: |
  **1.** $5 \times 1^2 - 3 \times 1 - 2 = 5 - 3 - 2 = 0$ : $1$ est bien solution.

  Le produit des solutions vaut $\dfrac{c}{a} = -\dfrac{2}{5}$. Avec $x_1 = 1$, on obtient $x_2 = -\dfrac{2}{5}$.

  Vérification avec la somme : $1 - \dfrac{2}{5} = \dfrac{3}{5}$, et on a bien $-\dfrac{b}{a} = \dfrac{3}{5}$.

  **2.** On cherche deux réels $x$ et $y$ qui vérifient le système ci-dessous. On le résout par substitution, en remplaçant $y$ par $7 - x$ dans la seconde équation :

  $$
  \begin{cases} x + y = 7 \\ xy = 10 \end{cases}
  \iff
  \begin{cases} y = 7 - x \\ x(7 - x) = 10 \end{cases}
  \iff
  \begin{cases} y = 7 - x \\ x^2 - 7x + 10 = 0 \end{cases}
  $$

  On reconnaît l’équation dont les solutions ont pour somme $7$ et pour produit $10$. $\Delta = 49 - 40 = 9$ et $\sqrt{9} = 3$, d’où $x = \dfrac{7 - 3}{2} = 2$ ou $x = \dfrac{7 + 3}{2} = 5$, puis $y = 5$ ou $y = 2$.

  Les deux nombres sont $2$ et $5$ : en effet $2 + 5 = 7$ et $2 \times 5 = 10$.
---
