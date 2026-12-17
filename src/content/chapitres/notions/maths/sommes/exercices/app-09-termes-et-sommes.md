---
titre: Retrouver les termes à partir des sommes
type: application
notion: Sommes et suites
difficulte: Moyen
ordre: 9

enonce: |
  Une suite $(u_n)$, définie pour $n \geq 1$, vérifie pour tout $n \geq 1$ :

  $$
  \sum_{k=1}^{n} u_k = n^2 + 3n.
  $$

  On note $S_n = \displaystyle\sum_{k=1}^{n} u_k$.

  1. Calculer $u_1$ et $u_2$.
  2. Exprimer $u_n$ en fonction de $n$ pour tout $n \geq 2$. La formule est-elle encore vraie pour $n = 1$ ?
  3. Quelle est la nature de la suite $(u_n)$ ?
  4. Vérifier le résultat en calculant $\displaystyle\sum_{k=1}^{n} u_k$ avec l’expression trouvée.

indices:
  - |
    $S_1 = u_1$ et $S_2 = u_1 + u_2$. Plus généralement, $S_n = S_{n-1} + u_n$.
  - |
    Donc $u_n = S_n - S_{n-1}$ pour $n \geq 2$ : remplace $n$ par $n - 1$ dans $n^2 + 3n$ et développe.

correction: |
  > **1. Démarche.** Une somme d’un seul terme est ce terme ; la somme de deux termes donne le deuxième par différence.

  $u_1 = S_1 = 1 + 3 = 4$. Puis $S_2 = 4 + 6 = 10$, donc $u_2 = S_2 - S_1 = 10 - 4 = 6$.

  > **2. Démarche.** Deux sommes consécutives ne diffèrent que d’un terme : $u_n = S_n - S_{n-1}$.

  Pour $n \geq 2$ :

  $$
  u_n = n^2 + 3n - \big((n - 1)^2 + 3(n - 1)\big) = n^2 + 3n - n^2 + 2n - 1 - 3n + 3 = 2n + 2.
  $$

  Pour $n = 1$, la formule donne $2 + 2 = 4 = u_1$ : elle est vraie pour tout $n \geq 1$.

  > **3. Démarche.** On calcule $u_{n+1} - u_n$.

  $u_{n+1} - u_n = 2(n + 1) + 2 - (2n + 2) = 2$ : la suite est arithmétique de raison $2$ et de premier terme $u_1 = 4$.

  > **4. Démarche.** On recalcule la somme par linéarité.

  $\displaystyle\sum_{k=1}^{n} (2k + 2) = 2 \times \frac{n(n + 1)}{2} + 2n = n^2 + n + 2n = n^2 + 3n$ : on retrouve bien $S_n$.

  **À retenir.** Les sommes partielles $S_n$ déterminent la suite : $u_n = S_n - S_{n-1}$ pour $n \geq 2$, et le premier terme se lit directement sur la première somme.
---
