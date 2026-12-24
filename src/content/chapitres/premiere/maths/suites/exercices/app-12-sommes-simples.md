---
titre: Calculer des sommes de termes
type: application
notion: Sommes de termes
difficulte: Facile
ordre: 12

enonce: |
  Calculer les sommes suivantes.

  1. $S_1 = 1 + 2 + 3 + \cdots + 50$
  2. $S_2 = u_0 + u_1 + \cdots + u_{20}$ où $(u_n)$ est arithmétique de premier terme $u_0 = 3$ et de raison $r = 2$.
  3. $S_3 = 1 + 3 + 9 + \cdots + 3^6$

indices:
  - |
    Reconnais le type de somme (entiers consécutifs, suite arithmétique, suite géométrique) puis applique la formule correspondante.
  - |
    Pour $S_2$, calcule d’abord $u_{20}$ et compte les termes de $u_0$ à $u_{20}$. Pour $S_3$, la raison est $q = 3$.

correction: |
  > **1. Démarche.** C’est la somme des entiers de $1$ à $n$, avec $n = 50$. On applique la formule $1 + 2 + \cdots + n = \dfrac{n(n + 1)}{2}$.

  $$
  S_1 = \frac{50 \times 51}{2} = 25 \times 51 = 1\,275.
  $$

  **Conclusion.** $S_1 = 1\,275$.

  > **2. Démarche.** Pour une suite arithmétique, la somme de termes consécutifs vaut : $\text{nombre de termes} \times \dfrac{\text{premier terme} + \text{dernier terme}}{2}$. Il faut donc le nombre de termes et le dernier terme.

  **Étape 1 : nombre de termes.** De $u_0$ à $u_{20}$, il y a $20 - 0 + 1 = 21$ termes, et non $20$ : on compte aussi $u_0$.

  **Étape 2 : dernier terme.**

  $$
  u_{20} = u_0 + 20r = 3 + 20 \times 2 = 43.
  $$

  **Étape 3 : somme.**

  $$
  \begin{aligned}
  S_2 &= 21 \times \frac{u_0 + u_{20}}{2} \\
  &= 21 \times \frac{3 + 43}{2} \\
  &= 21 \times 23 \\
  &= 483.
  \end{aligned}
  $$

  **Conclusion.** $S_2 = 483$.

  > **3. Démarche.** Chaque terme est le précédent multiplié par $3$ : c’est une somme de termes d’une suite géométrique. On utilise $1 + q + q^2 + \cdots + q^n = \dfrac{1 - q^{n+1}}{1 - q}$, valable pour $q \neq 1$.

  Ici, $1 = 3^0$, $3 = 3^1$, $9 = 3^2$, …, et le dernier terme est $3^6$. Donc $q = 3$ et $n = 6$ : l’exposant du numérateur est $n + 1 = 7$. Avec $3^7 = 2\,187$ :

  $$
  \begin{aligned}
  S_3 &= \frac{1 - 3^7}{1 - 3} \\
  &= \frac{1 - 2\,187}{-2} \\
  &= \frac{-2\,186}{-2} \\
  &= 1\,093.
  \end{aligned}
  $$

  **Conclusion.** $S_3 = 1\,093$.

  *Vérification directe :* $1 + 3 + 9 + 27 + 81 + 243 + 729 = 1\,093$.

  **À retenir.** L’erreur classique porte sur le **nombre de termes** : de $u_p$ à $u_n$, il y en a $n - p + 1$. Dans la formule géométrique, l’exposant est justement ce nombre de termes.
---
