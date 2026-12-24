---
titre: Sommes de termes d’une suite
type: application
notion: Sommes à connaître
difficulte: Moyen
ordre: 7

enonce: |
  Soit $(u_n)$ la suite arithmétique de premier terme $u_0 = 7$ et de raison $3$, et $(v_n)$ la suite géométrique de premier terme $v_0 = 5$ et de raison $2$.

  1. Calculer $S = u_0 + u_1 + \cdots + u_{20}$.
  2. Calculer $W = u_{10} + u_{11} + \cdots + u_{20}$.
  3. Calculer $T = v_3 + v_4 + \cdots + v_{10}$.

indices:
  - |
    Pour une suite arithmétique : nombre de termes $\times \dfrac{\text{premier} + \text{dernier}}{2}$. Pour une suite géométrique de raison $q \neq 1$ : premier terme $\times \dfrac{1 - q^{\text{nombre de termes}}}{1 - q}$.
  - |
    $u_n = 7 + 3n$ et $v_n = 5 \times 2^n$. De $u_{10}$ à $u_{20}$ il y a $11$ termes ; de $v_3$ à $v_{10}$, il y en a $8$.

correction: |
  > **1. Démarche.** On calcule le premier et le dernier terme, on compte les termes, puis on applique la formule des suites arithmétiques.

  **Étape 1 : premier et dernier terme.** $u_n = 7 + 3n$, donc $u_0 = 7$ et $u_{20} = 7 + 60 = 67$.

  **Étape 2 : nombre de termes.** De $0$ à $20$, il y a $21$ termes.

  **Étape 3 : somme.** C’est le nombre de termes, multiplié par la moyenne du premier et du dernier terme :

  $$
  \begin{aligned}
  S &= 21 \times \frac{7 + 67}{2} \\
  &= 21 \times 37 \\
  &= 777.
  \end{aligned}
  $$

  > **2. Démarche.** Même formule ; seuls le premier terme et le nombre de termes changent.

  **Étape 1 : premier et dernier terme.** $u_{10} = 7 + 30 = 37$ et $u_{20} = 67$.

  **Étape 2 : nombre de termes.** $20 - 10 + 1 = 11$.

  **Étape 3 : somme.**

  $$
  \begin{aligned}
  W &= 11 \times \frac{37 + 67}{2} \\
  &= 11 \times 52 \\
  &= 572.
  \end{aligned}
  $$

  > **3. Démarche.** On applique la formule des suites géométriques, en partant du premier terme de la somme, $v_3$, et non de $v_0$.

  **Étape 1 : premier terme de la somme.** $v_3 = 5 \times 2^3 = 40$.

  **Étape 2 : nombre de termes.** $10 - 3 + 1 = 8$.

  **Étape 3 : somme.** La raison est $2$ :

  $$
  \begin{aligned}
  T &= 40 \times \frac{1 - 2^8}{1 - 2} \\
  &= 40 \times (2^8 - 1) \\
  &= 40 \times 255 \\
  &= 10\,200.
  \end{aligned}
  $$

  *Autre méthode :* $T = 5\displaystyle\sum_{k=3}^{10} 2^k = 5\,(2^{11} - 2^3) = 5 \times 2\,040 = 10\,200$.

  **À retenir.** Dans les deux formules, « premier terme » désigne le premier terme **de la somme**, et le nombre de termes se compte avec $n - p + 1$.
---
