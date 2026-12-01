---
titre: Vérifier qu’une fonction est solution
type: application
notion: Vérifier une solution
difficulte: Facile
ordre: 5

enonce: |
  Dans chaque cas, dire si la fonction proposée est solution de l’équation différentielle sur l’intervalle indiqué.

  1. $f(x) = 3\mathrm{e}^{2x}$ et $(E_1) : y' = 2y$, sur $\R$.
  2. $g(x) = \mathrm{e}^{-x} + x - 1$ et $(E_2) : y' + y = x$, sur $\R$.
  3. $h(x) = x^2$ et $(E_3) : xy' = 2y$, sur $\interoo{0}{+\infty}$.
  4. $k(x) = \mathrm{e}^{x} + 1$ et $(E_4) : y' = y$, sur $\R$.
  5. $m(x) = \cos(2x)$ et $(E_5) : y'' + 4y = 0$, sur $\R$, où $y''$ désigne la dérivée seconde.

indices:
  - |
    Calcule la dérivée de la fonction, puis remplace $y$ et $y'$ dans chaque membre de l’équation. Les deux membres doivent être égaux **pour tout** $x$.
  - |
    Pour montrer qu’une fonction n’est **pas** solution, il suffit de trouver une valeur de $x$ pour laquelle l’égalité est fausse.

correction: |
  > **Démarche générale.** On calcule la dérivée (ou la dérivée seconde), on remplace dans l’équation, puis on compare les deux membres. Un calcul général prouve qu’une fonction est solution ; un seul contre-exemple prouve qu’elle ne l’est pas.

  **1.** $f'(x) = 6\mathrm{e}^{2x}$ et $2f(x) = 6\mathrm{e}^{2x}$ : les deux membres sont égaux pour tout $x$. $f$ est solution de $(E_1)$.

  **2.** $g'(x) = -\mathrm{e}^{-x} + 1$, donc $g'(x) + g(x) = -\mathrm{e}^{-x} + 1 + \mathrm{e}^{-x} + x - 1 = x$. $g$ est solution de $(E_2)$.

  **3.** $h'(x) = 2x$, donc $x\,h'(x) = 2x^2 = 2h(x)$. $h$ est solution de $(E_3)$.

  **4.** $k'(x) = \mathrm{e}^x$ alors que $k(x) = \mathrm{e}^x + 1$. Par exemple en $0$ : $k'(0) = 1$ et $k(0) = 2$. Les deux membres diffèrent : $k$ n’est **pas** solution de $(E_4)$.

  **5.** $m'(x) = -2\sin(2x)$ et $m''(x) = -4\cos(2x)$, donc $m''(x) + 4m(x) = -4\cos(2x) + 4\cos(2x) = 0$. $m$ est solution de $(E_5)$.

  **À retenir.** Vérifier qu’une fonction est solution d’une équation différentielle se fait toujours de la même façon : dériver, remplacer, comparer. Ajouter une constante à une solution de $y' = y$ ne donne pas une solution : les solutions sont les $C\mathrm{e}^x$, pas les $\mathrm{e}^x + C$.
---
