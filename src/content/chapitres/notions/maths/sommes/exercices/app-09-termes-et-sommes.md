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

  **Calcul de $u_1$.** Pour $n = 1$, la somme n’a qu’un terme :

  $$
  \begin{aligned}
  u_1 &= S_1 \\
  &= 1^2 + 3 \times 1 \\
  &= 4.
  \end{aligned}
  $$

  **Calcul de $u_2$.** $S_2 = 2^2 + 3 \times 2 = 10$. Or $S_2 = u_1 + u_2$, donc :

  $$
  \begin{aligned}
  u_2 &= S_2 - S_1 \\
  &= 10 - 4 \\
  &= 6.
  \end{aligned}
  $$

  > **2. Démarche.** Deux sommes consécutives ne diffèrent que d’un terme : $u_n = S_n - S_{n-1}$.

  **Étape 1 : relation.** Pour $n \geq 2$, $S_n = S_{n-1} + u_n$, donc $u_n = S_n - S_{n-1}$.

  **Étape 2 : calcul de $S_{n-1}$.** On remplace $n$ par $n - 1$ :

  $$
  \begin{aligned}
  S_{n-1} &= (n - 1)^2 + 3(n - 1) \\
  &= n^2 - 2n + 1 + 3n - 3 \\
  &= n^2 + n - 2.
  \end{aligned}
  $$

  **Étape 3 : différence.**

  $$
  \begin{aligned}
  u_n &= n^2 + 3n - (n^2 + n - 2) \\
  &= 2n + 2.
  \end{aligned}
  $$

  **Conclusion.** $u_n = 2n + 2$ pour tout $n \geq 2$. Pour $n = 1$, on obtient $2 + 2 = 4 = u_1$ : la formule est encore vraie.

  > **3. Démarche.** On calcule $u_{n+1} - u_n$.

  Pour tout $n \geq 1$ :

  $$
  \begin{aligned}
  u_{n+1} - u_n &= \big(2(n + 1) + 2\big) - (2n + 2) \\
  &= 2n + 4 - 2n - 2 \\
  &= 2.
  \end{aligned}
  $$

  **Conclusion.** Cette différence est constante : $(u_n)$ est arithmétique, de raison $2$ et de premier terme $u_1 = 4$.

  > **4. Démarche.** On recalcule la somme par linéarité.

  On utilise la linéarité :

  $$
  \begin{aligned}
  \sum_{k=1}^{n} (2k + 2) &= 2\sum_{k=1}^{n} k + \sum_{k=1}^{n} 2 \\
  &= 2 \times \frac{n(n + 1)}{2} + 2n \\
  &= n^2 + n + 2n \\
  &= n^2 + 3n.
  \end{aligned}
  $$

  **Conclusion.** On retrouve bien $S_n$.

  **À retenir.** Les sommes partielles $S_n$ déterminent la suite : $u_n = S_n - S_{n-1}$ pour $n \geq 2$, et le premier terme se lit directement sur la première somme.
---
